import React, { useEffect, useState } from 'react';
import type { SplineCanvasDiagnostics } from '../three/splineUtils';
import type { OrientationDiagnosticsSnapshot } from '../../hooks/useDeviceOrientationRobot';

interface CapturedError {
  type: 'error' | 'unhandledrejection';
  message: string;
  time: string;
}

interface RobotDebugPanelProps {
  introPhase: string;
  shouldLoad3D: boolean;
  isRobotLoaded: boolean;
  hasLoadFailed: boolean;
  isTouchDevice: boolean;
  isDesktopViewport: boolean;
  isHeroVisible: boolean;
  prefersReducedMotion: boolean;
  getCanvasDiagnostics: () => SplineCanvasDiagnostics | null;
  getOrientationDiagnostics: () => OrientationDiagnosticsSnapshot;
  onRequestPermission?: () => void;
  onRecalibrate?: () => void;
}

interface DeviceCapabilitiesSnapshot {
  deviceType: string;
  browserInfo: string;
  screenSize: string;
  viewportSize: string;
  devicePixelRatio: number;
  maxTouchPoints: number;
  hasOnTouchStart: boolean;
  hoverNone: boolean;
  pointerCoarse: boolean;
  pointerFine: boolean;
}

const getDeviceCapabilities = (): DeviceCapabilitiesSnapshot => {
  if (typeof window === 'undefined') {
    return {
      deviceType: 'SSR',
      browserInfo: 'N/A',
      screenSize: '0x0',
      viewportSize: '0x0',
      devicePixelRatio: 1,
      maxTouchPoints: 0,
      hasOnTouchStart: false,
      hoverNone: false,
      pointerCoarse: false,
      pointerFine: false,
    };
  }

  const ua = navigator.userAgent || 'unknown';
  const isIOS = /iPhone|iPad|iPod/i.test(ua);
  const isAndroid = /Android/i.test(ua);
  const isMobile = /Mobi|Android|iPhone|iPad|iPod/i.test(ua);
  const deviceType = isIOS
    ? 'iOS Mobile/Tablet'
    : isAndroid
      ? 'Android Mobile/Tablet'
      : isMobile
        ? 'Mobile'
        : 'Desktop / Other';

  return {
    deviceType,
    browserInfo: ua,
    screenSize: `${window.screen?.width ?? 0}x${window.screen?.height ?? 0}`,
    viewportSize: `${Math.round(window.visualViewport?.width ?? window.innerWidth)}x${Math.round(
      window.visualViewport?.height ?? window.innerHeight
    )}`,
    devicePixelRatio: window.devicePixelRatio || 1,
    maxTouchPoints: navigator.maxTouchPoints ?? 0,
    hasOnTouchStart: 'ontouchstart' in window,
    hoverNone: window.matchMedia?.('(hover: none)').matches ?? false,
    pointerCoarse: window.matchMedia?.('(pointer: coarse)').matches ?? false,
    pointerFine: window.matchMedia?.('(pointer: fine)').matches ?? false,
  };
};

const formatNum = (value: number | null): string =>
  value === null ? 'null' : Number.isFinite(value) ? value.toFixed(2) : String(value);

export const RobotDebugPanel: React.FC<RobotDebugPanelProps> = ({
  introPhase,
  shouldLoad3D,
  isRobotLoaded,
  hasLoadFailed,
  isTouchDevice,
  isDesktopViewport,
  isHeroVisible,
  prefersReducedMotion,
  getCanvasDiagnostics,
  getOrientationDiagnostics,
  onRequestPermission,
  onRecalibrate,
}) => {
  const [isOpen, setIsOpen] = useState(true);
  const [copied, setCopied] = useState(false);
  const [errors, setErrors] = useState<CapturedError[]>([]);
  const [, setTick] = useState(0);

  useEffect(() => {
    const handleWindowError = (event: ErrorEvent) => {
      setErrors((prev) => [
        ...prev.slice(-9),
        {
          type: 'error',
          message: event.message || String(event.error || 'Unknown JS error'),
          time: new Date().toLocaleTimeString(),
        },
      ]);
    };

    const handleRejection = (event: PromiseRejectionEvent) => {
      const reason =
        event.reason instanceof Error ? event.reason.message : String(event.reason ?? 'Rejected');
      setErrors((prev) => [
        ...prev.slice(-9),
        {
          type: 'unhandledrejection',
          message: reason,
          time: new Date().toLocaleTimeString(),
        },
      ]);
    };

    window.addEventListener('error', handleWindowError);
    window.addEventListener('unhandledrejection', handleRejection);
    return () => {
      window.removeEventListener('error', handleWindowError);
      window.removeEventListener('unhandledrejection', handleRejection);
    };
  }, []);

  // Poll ref-backed diagnostics cleanly at 4Hz only while debug panel is open
  useEffect(() => {
    if (!isOpen) return;
    const id = window.setInterval(() => {
      setTick((t) => (t + 1) % 10000);
    }, 250);
    return () => window.clearInterval(id);
  }, [isOpen]);

  const device = getDeviceCapabilities();
  const canvas = getCanvasDiagnostics();
  const orientation = getOrientationDiagnostics();

  const handleCopyReport = async () => {
    const payload = {
      timestamp: new Date().toISOString(),
      device,
      hero: {
        introPhase,
        shouldLoad3D,
        isRobotLoaded,
        hasLoadFailed,
        isTouchDevice,
        isDesktopViewport,
        isHeroVisible,
        prefersReducedMotion,
      },
      canvas,
      orientation,
      errors,
    };
    try {
      await navigator.clipboard.writeText(JSON.stringify(payload, null, 2));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  return (
    <aside
      aria-label="Robot Debug Diagnostics"
      className="pointer-events-auto fixed bottom-[max(0.75rem,env(safe-area-inset-bottom,0px))] left-3 right-3 z-[80] font-mono text-[11px] sm:left-auto sm:right-4 sm:w-[420px]"
    >
      {!isOpen ? (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="ml-auto flex min-h-[44px] items-center gap-2 rounded-full border border-accent bg-surface-elevated/95 px-4 py-2 font-semibold text-ink shadow-glass backdrop-blur-md"
        >
          <span
            className={`h-2 w-2 rounded-full ${
              hasLoadFailed
                ? 'bg-red-500'
                : isRobotLoaded
                  ? 'bg-emerald-500'
                  : 'bg-amber-500'
            }`}
          />
          <span>Debug ({orientation.interactionMode})</span>
        </button>
      ) : (
        <div className="flex max-h-[72dvh] flex-col overflow-hidden rounded-2xl border border-line-strong bg-surface-elevated/95 text-ink shadow-glass backdrop-blur-md">
          <div className="flex items-center justify-between gap-2 border-b border-line px-3 py-2">
            <div className="flex items-center gap-2">
              <span
                className={`h-2.5 w-2.5 rounded-full ${
                  hasLoadFailed
                    ? 'bg-red-500'
                    : isRobotLoaded
                      ? 'bg-emerald-500'
                      : 'bg-amber-500'
                }`}
              />
              <span className="font-semibold">3D Robot Diagnostics</span>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => void handleCopyReport()}
                className="min-h-[36px] rounded-lg border border-line-strong px-2.5 py-1 text-[10px] hover:bg-surface-secondary"
              >
                {copied ? 'Copied' : 'Copy JSON'}
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="min-h-[36px] rounded-lg border border-line-strong px-2.5 py-1 text-[10px] hover:bg-surface-secondary"
              >
                Hide
              </button>
            </div>
          </div>

          <div className="space-y-2.5 overflow-y-auto p-3 text-[11px] leading-snug">
            <section className="space-y-1">
              <p className="font-semibold text-accent">Device & Viewport</p>
              <p>Type: {device.deviceType}</p>
              <p>
                Screen: {device.screenSize} · Viewport: {device.viewportSize} · DPR:{' '}
                {device.devicePixelRatio} · Angle: {orientation.screenAngle}°
              </p>
              <p>
                Touch: points={device.maxTouchPoints}, ontouchstart=
                {String(device.hasOnTouchStart)}, hoverNone={String(device.hoverNone)}, coarse=
                {String(device.pointerCoarse)}, fine={String(device.pointerFine)}
              </p>
              <p className="break-all text-[10px] text-ink-muted">UA: {device.browserInfo}</p>
            </section>

            <section className="space-y-1 border-t border-line pt-2">
              <p className="font-semibold text-accent">Spline & WebGL Status</p>
              <p>
                Load: <strong>{canvas?.loadStatus ?? 'n/a'}</strong> · Render:{' '}
                <strong>{canvas?.renderStatus ?? 'n/a'}</strong> · Loaded:{' '}
                {String(isRobotLoaded)} · Failed: {String(hasLoadFailed)}
              </p>
              <p>
                Intro: {introPhase} · shouldLoad3D: {String(shouldLoad3D)} · HeroVisible:{' '}
                {String(isHeroVisible)} · ReducedMotion: {String(prefersReducedMotion)}
              </p>
              <p>
                Canvas CSS: {canvas?.canvasCssWidth ?? 0}x{canvas?.canvasCssHeight ?? 0} · Buffer:{' '}
                {canvas?.canvasBufferWidth ?? 0}x{canvas?.canvasBufferHeight ?? 0} · Renderer DPR:{' '}
                {canvas?.rendererPixelRatio ?? 'n/a'}
              </p>
              <p>
                WebGL: {canvas?.webglVersion ?? 'unknown'} · WebGPU:{' '}
                {String(canvas?.webgpuAvailable ?? false)} · ContextLoss:{' '}
                {canvas?.contextLossCount ?? 0} (restored {canvas?.contextRestoredCount ?? 0})
              </p>
              {canvas?.webglRenderer && (
                <p className="break-words text-[10px] text-ink-muted">
                  GPU: {canvas.webglRenderer}
                </p>
              )}
              <p>
                Objects: Head={String(orientation.headObjectFound)}, Body=
                {String(orientation.bodyObjectFound)}, Nested=
                {String(orientation.isHeadChildOfBody)}
              </p>
              {canvas?.lastError && <p className="text-red-500">Spline Error: {canvas.lastError}</p>}
            </section>

            <section className="space-y-1 border-t border-line pt-2">
              <p className="font-semibold text-accent">Orientation & Interaction</p>
              <p>
                Mode: <strong>{orientation.interactionMode}</strong> · Motion:{' '}
                {orientation.motionStatus}
              </p>
              <p>
                API: {String(orientation.deviceOrientationApiAvailable)} · RequiresPerm:{' '}
                {String(orientation.requiresExplicitPermission)} · Availability:{' '}
                {orientation.sensorAvailability}
              </p>
              <p>
                Permission: {orientation.permissionStatus} · Calibration:{' '}
                {orientation.calibrationStatus} ({orientation.calibrationSamples} samples)
              </p>
              <p>
                Events: {orientation.sensorEventCount} (invalid: {orientation.invalidEventCount}) ·
                Listener: {String(orientation.isListenerAttached)}
              </p>
              <p>
                Raw (α/β/γ): {formatNum(orientation.rawAlpha)} / {formatNum(orientation.rawBeta)} /{' '}
                {formatNum(orientation.rawGamma)}
              </p>
              <p>
                Neutral (β/γ): {formatNum(orientation.neutralBeta)} /{' '}
                {formatNum(orientation.neutralGamma)} · Norm (x/y): {orientation.normalizedX} /{' '}
                {orientation.normalizedY}
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {onRequestPermission && orientation.permissionStatus === 'needs-permission' && (
                  <button
                    type="button"
                    onClick={onRequestPermission}
                    className="min-h-[36px] rounded-lg border border-accent bg-accent/15 px-2.5 py-1 text-[10px] font-semibold text-accent"
                  >
                    Request Permission
                  </button>
                )}
                {onRecalibrate && (
                  <button
                    type="button"
                    onClick={onRecalibrate}
                    className="min-h-[36px] rounded-lg border border-line-strong px-2.5 py-1 text-[10px]"
                  >
                    Recalibrate
                  </button>
                )}
              </div>
            </section>

            <section className="space-y-1 border-t border-line pt-2">
              <p className="font-semibold text-accent">Runtime Errors ({errors.length})</p>
              {errors.length === 0 ? (
                <p className="text-ink-muted">No JS errors or unhandled rejections captured.</p>
              ) : (
                <ul className="space-y-1">
                  {errors.map((err, i) => (
                    <li key={`${err.time}-${i}`} className="break-words text-red-500">
                      [{err.time}] {err.type}: {err.message}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>
        </div>
      )}
    </aside>
  );
};

