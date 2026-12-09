import React, { useEffect, useRef } from 'react';
import type { Application as SplineApplication } from '@splinetool/runtime';
import {
  preloadSplineAssets,
  requestSplineRenderFrame,
  type SceneLoadStatus,
  type SceneRenderStatus,
  type SplineCanvasDiagnostics,
} from './splineUtils';

interface SplineRobotCanvasProps {
  sceneUrl: string;
  recoveryKey?: number;
  className?: string;
  interactive?: boolean;
  onLoad: (app: SplineApplication) => void;
  onError: (errorMessage?: string) => void;
  onLoadStatusChange?: (status: SceneLoadStatus) => void;
  onRenderStatusChange?: (status: SceneRenderStatus) => void;
  onContextLost?: () => void;
  onContextRestored?: () => void;
  diagnosticsRef?: React.MutableRefObject<(() => SplineCanvasDiagnostics) | null>;
}

const detectWebGLCapabilities = (
  canvas: HTMLCanvasElement
): { version: string; renderer: string | null } => {
  try {
    const gl2 = canvas.getContext('webgl2');
    const gl = gl2 || canvas.getContext('webgl');
    if (!gl) return { version: 'unavailable', renderer: null };
    const version = gl2 ? 'WebGL2' : 'WebGL1';
    let renderer: string | null = null;
    try {
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      if (ext) {
        renderer = String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) ?? '');
      }
      if (!renderer) {
        renderer = String(gl.getParameter(gl.RENDERER) ?? '');
      }
    } catch {
      renderer = null;
    }
    return { version, renderer };
  } catch {
    return { version: 'error', renderer: null };
  }
};

export const SplineRobotCanvas: React.FC<SplineRobotCanvasProps> = ({
  sceneUrl,
  recoveryKey = 0,
  className = '',
  interactive = false,
  onLoad,
  onError,
  onLoadStatusChange,
  onRenderStatusChange,
  onContextLost,
  onContextRestored,
  diagnosticsRef,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const splineAppRef = useRef<SplineApplication | null>(null);
  const onLoadRef = useRef(onLoad);
  const onErrorRef = useRef(onError);
  const onLoadStatusChangeRef = useRef(onLoadStatusChange);
  const onRenderStatusChangeRef = useRef(onRenderStatusChange);
  const onContextLostRef = useRef(onContextLost);
  const onContextRestoredRef = useRef(onContextRestored);

  onLoadRef.current = onLoad;
  onErrorRef.current = onError;
  onLoadStatusChangeRef.current = onLoadStatusChange;
  onRenderStatusChangeRef.current = onRenderStatusChange;
  onContextLostRef.current = onContextLost;
  onContextRestoredRef.current = onContextRestored;

  const diagStateRef = useRef<{
    loadStatus: SceneLoadStatus;
    renderStatus: SceneRenderStatus;
    loadDurationMs: number | null;
    lastError: string | null;
    webglVersion: string;
    webglRenderer: string | null;
    contextLossCount: number;
    contextRestoredCount: number;
  }>({
    loadStatus: 'idle',
    renderStatus: 'idle',
    loadDurationMs: null,
    lastError: null,
    webglVersion: 'unknown',
    webglRenderer: null,
    contextLossCount: 0,
    contextRestoredCount: 0,
  });

  useEffect(() => {
    if (!diagnosticsRef) return;
    diagnosticsRef.current = () => {
      const canvas = canvasRef.current;
      const app = splineAppRef.current as
        | (SplineApplication & { _renderer?: { getPixelRatio?: () => number } })
        | null;
      const rect = canvas?.getBoundingClientRect();
      return {
        loadStatus: diagStateRef.current.loadStatus,
        renderStatus: diagStateRef.current.renderStatus,
        loadDurationMs: diagStateRef.current.loadDurationMs,
        lastError: diagStateRef.current.lastError,
        canvasCssWidth: Math.round(rect?.width ?? canvas?.clientWidth ?? 0),
        canvasCssHeight: Math.round(rect?.height ?? canvas?.clientHeight ?? 0),
        canvasBufferWidth: canvas?.width ?? 0,
        canvasBufferHeight: canvas?.height ?? 0,
        devicePixelRatio: typeof window !== 'undefined' ? window.devicePixelRatio || 1 : 1,
        rendererPixelRatio: app?._renderer?.getPixelRatio?.() ?? null,
        webglVersion: diagStateRef.current.webglVersion,
        webglRenderer: diagStateRef.current.webglRenderer,
        webgpuAvailable: typeof navigator !== 'undefined' && 'gpu' in navigator,
        contextLossCount: diagStateRef.current.contextLossCount,
        contextRestoredCount: diagStateRef.current.contextRestoredCount,
        recoveryAttempts: recoveryKey,
      };
    };
    return () => {
      diagnosticsRef.current = null;
    };
  }, [diagnosticsRef, recoveryKey]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let cancelled = false;
    let splineApp: SplineApplication | null = null;
    let firstFrameListenerAttached = false;

    const setLoadStatus = (status: SceneLoadStatus) => {
      diagStateRef.current.loadStatus = status;
      onLoadStatusChangeRef.current?.(status);
    };

    const setRenderStatus = (status: SceneRenderStatus) => {
      diagStateRef.current.renderStatus = status;
      onRenderStatusChangeRef.current?.(status);
    };

    const handleRendered = () => {
      if (cancelled) return;
      if (diagStateRef.current.renderStatus !== 'rendering') {
        setRenderStatus('rendering');
      }
    };

    const handleWebGLContextLost = (event: Event) => {
      event.preventDefault();
      if (cancelled) return;
      diagStateRef.current.contextLossCount += 1;
      diagStateRef.current.lastError = 'WebGL context lost';
      setRenderStatus('context-lost');
      onContextLostRef.current?.();
    };

    const handleWebGLContextRestored = () => {
      if (cancelled) return;
      diagStateRef.current.contextRestoredCount += 1;
      setRenderStatus('recovered');
      if (splineApp) {
        try {
          if (splineApp.isStopped) {
            splineApp.play();
          }
          requestSplineRenderFrame(splineApp);
        } catch {
          // Ignore restore errors; parent can trigger recoveryKey if needed
        }
      }
      onContextRestoredRef.current?.();
    };

    canvas.addEventListener('webglcontextlost', handleWebGLContextLost);
    canvas.addEventListener('webglcontextrestored', handleWebGLContextRestored);

    const initScene = async () => {
      const startTime = performance.now();
      diagStateRef.current.lastError = null;
      setLoadStatus('loading');
      setRenderStatus('idle');

      try {
        const wasmPath = `${import.meta.env.BASE_URL}wasm`;
        const { runtimePromise, sceneBufferPromise } = preloadSplineAssets(sceneUrl, wasmPath);
        const [{ Application }, sceneBuffer] = await Promise.all([
          runtimePromise,
          sceneBufferPromise,
        ]);
        if (cancelled) return;

        const app = new Application(canvas, {
          wasmPath,
          renderMode: 'auto',
        });
        splineApp = app;
        splineAppRef.current = app;

        canvas.addEventListener('rendered', handleRendered);
        firstFrameListenerAttached = true;

        await app.start(sceneBuffer.slice(0));

        if (cancelled) {
          try {
            app.dispose();
          } catch {
            // Ignore disposal errors on cancelled load
          }
          return;
        }

        // Cap adaptive mobile WebGL pixel ratio to keep fillrate fast on 3x/4x displays
        const isMobileDevice =
          typeof navigator !== 'undefined' &&
          /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
        const internalApp = app as unknown as {
          _renderer?: { setPixelRatio?: (dpr: number) => void; getPixelRatio?: () => number };
          _resize?: () => void;
        };
        if (isMobileDevice && internalApp._renderer?.setPixelRatio) {
          const cappedDpr = Math.min(window.devicePixelRatio || 1, 1.75);
          const currentDpr = internalApp._renderer.getPixelRatio?.() ?? cappedDpr;
          if (currentDpr > cappedDpr) {
            internalApp._renderer.setPixelRatio(cappedDpr);
            internalApp._resize?.();
          }
        }

        const caps = detectWebGLCapabilities(canvas);
        diagStateRef.current.webglVersion = caps.version;
        diagStateRef.current.webglRenderer = caps.renderer;
        diagStateRef.current.loadDurationMs = Math.round(performance.now() - startTime);

        // Ensure canvas dimensions match its parent container if initial layout was zero
        const parent = canvas.parentElement;
        if (parent && (canvas.clientWidth === 0 || canvas.clientHeight === 0)) {
          const pw = parent.clientWidth;
          const ph = parent.clientHeight;
          if (pw > 0 && ph > 0) {
            app.setSize(pw, ph);
          }
        }

        setLoadStatus('loaded');
        setRenderStatus('rendering');
        requestSplineRenderFrame(app);

        // Wait one animation frame so the first WebGL composite frame is painted
        // before crossfading out the static robot preview.
        requestAnimationFrame(() => {
          if (!cancelled) {
            onLoadRef.current(app);
          }
        });
      } catch (err) {
        if (!cancelled) {
          const message = err instanceof Error ? err.message : 'Failed to load Spline scene';
          diagStateRef.current.lastError = message;
          setLoadStatus('error');
          setRenderStatus('failed');
          onErrorRef.current(message);
        }
      }
    };

    void initScene();

    return () => {
      cancelled = true;
      canvas.removeEventListener('webglcontextlost', handleWebGLContextLost);
      canvas.removeEventListener('webglcontextrestored', handleWebGLContextRestored);
      if (firstFrameListenerAttached) {
        canvas.removeEventListener('rendered', handleRendered);
      }
      if (splineApp) {
        try {
          splineApp.dispose();
        } catch {
          // Ignore disposal errors during unmount
        }
        splineApp = null;
      }
      splineAppRef.current = null;
    };
  }, [sceneUrl, recoveryKey]);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Interactive 3D Robot"
      tabIndex={interactive ? 0 : -1}
      className={className}
    />
  );
};
