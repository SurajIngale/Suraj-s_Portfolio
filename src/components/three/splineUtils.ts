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

type SplineRuntimeModule = typeof import('@splinetool/runtime');

let runtimeModulePromise: Promise<SplineRuntimeModule> | null = null;
const sceneBufferPromises = new Map<string, Promise<ArrayBuffer>>();
const wasmWarmPromises = new Map<string, Promise<void>>();

/**
 * Starts loading the Spline runtime module, scene binary, and WASM decoder
 * concurrently so initialization doesn't wait on a sequential network waterfall.
 */
export const preloadSplineAssets = (
  sceneUrl: string,
  wasmBasePath?: string
): {
  runtimePromise: Promise<SplineRuntimeModule>;
  sceneBufferPromise: Promise<ArrayBuffer>;
} => {
  if (!runtimeModulePromise) {
    runtimeModulePromise = import('@splinetool/runtime').catch((err) => {
      runtimeModulePromise = null;
      throw err;
    });
  }

  let sceneBufferPromise = sceneBufferPromises.get(sceneUrl);
  if (!sceneBufferPromise) {
    sceneBufferPromise = fetch(sceneUrl)
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Failed to fetch Spline scene (${res.status})`);
        }
        return res.arrayBuffer();
      })
      .catch((err) => {
        sceneBufferPromises.delete(sceneUrl);
        throw err;
      });
    sceneBufferPromises.set(sceneUrl, sceneBufferPromise);
  }

  if (wasmBasePath && !wasmWarmPromises.has(wasmBasePath)) {
    const wasmUrl = `${wasmBasePath.replace(/\/$/, '')}/process.wasm`;
    const warmPromise = fetch(wasmUrl)
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Failed to fetch WASM (${res.status})`);
        }
        return res.arrayBuffer();
      })
      .then(() => undefined)
      .catch(() => {
        wasmWarmPromises.delete(wasmBasePath);
      });
    wasmWarmPromises.set(wasmBasePath, warmPromise);
  }

  return {
    runtimePromise: runtimeModulePromise,
    sceneBufferPromise,
  };
};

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
