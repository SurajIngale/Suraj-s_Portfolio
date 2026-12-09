import React, { useEffect, useRef } from 'react';
import type { Application as SplineApplication } from '@splinetool/runtime';

interface SplineRobotCanvasProps {
  sceneUrl: string;
  className?: string;
  interactive?: boolean;
  onLoad: (app: SplineApplication) => void;
  onError: () => void;
}

export const SplineRobotCanvas: React.FC<SplineRobotCanvasProps> = ({
  sceneUrl,
  className = '',
  interactive = false,
  onLoad,
  onError,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const onLoadRef = useRef(onLoad);
  const onErrorRef = useRef(onError);
  onLoadRef.current = onLoad;
  onErrorRef.current = onError;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let cancelled = false;
    let splineApp: SplineApplication | null = null;

    const initScene = async () => {
      try {
        const { Application } = await import('@splinetool/runtime');
        if (cancelled) return;

        const wasmPath = `${import.meta.env.BASE_URL}wasm`;
        const app = new Application(canvas, { wasmPath });
        splineApp = app;
        await app.load(sceneUrl);

        if (cancelled) {
          app.dispose();
          return;
        }
        onLoadRef.current(app);
      } catch {
        if (!cancelled) {
          onErrorRef.current();
        }
      }
    };

    initScene();

    return () => {
      cancelled = true;
      if (splineApp) {
        splineApp.dispose();
        splineApp = null;
      }
    };
  }, [sceneUrl]);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Interactive 3D Robot"
      tabIndex={interactive ? 0 : -1}
      className={className}
    />
  );
};

