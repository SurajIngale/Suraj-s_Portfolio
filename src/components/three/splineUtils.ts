import type { Application as SplineApplication } from '@splinetool/runtime';

export type SceneLoadStatus = 'idle' | 'loading' | 'loaded' | 'error';
export type SceneRenderStatus =
  | 'idle'
  | 'rendering'
  | 'context-lost'
  | 'recovered'
  | 'failed';

export interface SplineCanvasDiagnostics {
  loadStatus: SceneLoadStatus;
  renderStatus: SceneRenderStatus;
  loadDurationMs: number | null;
  lastError: string | null;
  canvasCssWidth: number;
  canvasCssHeight: number;
  canvasBufferWidth: number;
  canvasBufferHeight: number;
  devicePixelRatio: number;
  rendererPixelRatio: number | null;
  webglVersion: string;
  webglRenderer: string | null;
  webgpuAvailable: boolean;
  contextLossCount: number;
  contextRestoredCount: number;
  recoveryAttempts: number;
}

/**
 * Triggers a render frame in Spline's default 'auto' render mode after direct
 * object transform mutations or play() calls.
 */
export const requestSplineRenderFrame = (app: SplineApplication | null): void => {
  if (!app) return;
  try {
    const internal = app as unknown as {
      _requestRenderAutoMode?: () => void;
      requestRender?: () => void;
    };
    internal._requestRenderAutoMode?.();
    internal.requestRender?.();
  } catch {
    // Ignore internal runtime errors
  }
};

