import { useCallback, useEffect, useRef, useState } from 'react';
import { useMotionValue, type MotionValue } from 'framer-motion';
import type { Application as SplineApplication, SPEObject } from '@splinetool/runtime';

export type MotionSensorStatus =
  | 'inactive'
  | 'needs-permission'
  | 'calibrating'
  | 'active'
  | 'fallback';

export interface OrientationRobotConfig {
  /** Tilt dead zone around neutral posture (degrees) to suppress sensor noise */
  deadZoneDeg: number;
  /** Tilt angle beyond dead zone that maps to maximum rotation (degrees) */
  maxTiltDeg: number;
  /** Horizontal and vertical tilt sensitivity multipliers */
  sensitivityX: number;
  sensitivityY: number;
  /** Frame-rate independent exponential smoothing rates (higher = snappier) */
  headDamping: number;
  bodyDamping: number;
  /** Maximum head Euler rotation offsets (radians) */
  headMaxYaw: number;
  headMaxPitch: number;
  headMaxRoll: number;
  /** Maximum upper-body Euler rotation offsets (radians) */
  bodyMaxYaw: number;
  bodyMaxPitch: number;
  bodyMaxRoll: number;
  /** Depth-based parallax pixel range */
  parallaxRangeX: number;
  parallaxRangeY: number;
}

export const DEFAULT_ORIENTATION_CONFIG: OrientationRobotConfig = {
  deadZoneDeg: 2.0,
  maxTiltDeg: 26,
  sensitivityX: 1.05,
  sensitivityY: 0.95,
  headDamping: 9.5,
  bodyDamping: 5.2,
  headMaxYaw: 0.42,
  headMaxPitch: 0.28,
  headMaxRoll: 0.09,
  bodyMaxYaw: 0.14,
  bodyMaxPitch: 0.08,
  bodyMaxRoll: 0.05,
  parallaxRangeX: 9,
  parallaxRangeY: 7,
};

interface EulerSnapshot {
  x: number;
  y: number;
  z: number;
}

interface DeviceOrientationEventConstructorWithPermission {
  requestPermission?: () => Promise<'granted' | 'denied'>;
}

interface LookAtEventItem {
  paused?: boolean;
  isReset?: boolean;
  data?: {
    disabled?: boolean;
  };
}

interface LookAtHandlerInternal {
  events?: LookAtEventItem[];
  connect?: () => void;
  disconnect?: () => void;
}

interface UseDeviceOrientationRobotOptions {
  enabled: boolean;
  isHeroVisible: boolean;
  prefersReducedMotion: boolean;
  splineAppRef: React.MutableRefObject<SplineApplication | null>;
  isRobotLoaded: boolean;
  config?: Partial<OrientationRobotConfig>;
}

const clamp = (value: number, min: number, max: number): number =>
  Math.max(min, Math.min(max, value));

const shortestAngleDelta = (current: number, neutral: number): number => {
  let delta = current - neutral;
  while (delta > 180) delta -= 360;
  while (delta < -180) delta += 360;
  return delta;
};

const applyDeadZone = (deg: number, deadZoneDeg: number): number => {
  const abs = Math.abs(deg);
  if (abs <= deadZoneDeg) return 0;
  return Math.sign(deg) * (abs - deadZoneDeg);
};

const getScreenOrientationAngle = (): 0 | 90 | 180 | 270 => {
  if (typeof window === 'undefined') return 0;
  const rawAngle =
    window.screen?.orientation?.angle ??
    (typeof (window as Window & { orientation?: number }).orientation === 'number'
      ? (window as Window & { orientation?: number }).orientation ?? 0
      : 0);
  const normalized = ((Math.round(rawAngle / 90) * 90) % 360 + 360) % 360;
  if (normalized === 90 || normalized === 180 || normalized === 270) {
    return normalized;
  }
  return 0;
};

const mapSensorDeltaToScreenTilt = (
  dBeta: number,
  dGamma: number,
  screenAngle: 0 | 90 | 180 | 270
): { tiltX: number; tiltY: number } => {
  switch (screenAngle) {
    case 90:
      return { tiltX: -dBeta, tiltY: dGamma };
    case 180:
      return { tiltX: -dGamma, tiltY: -dBeta };
    case 270:
      return { tiltX: dBeta, tiltY: -dGamma };
    case 0:
    default:
      return { tiltX: dGamma, tiltY: dBeta };
  }
};

const requiresExplicitPermission = (): boolean => {
  if (typeof window === 'undefined' || typeof DeviceOrientationEvent === 'undefined') {
    return false;
  }
  const ctor = DeviceOrientationEvent as unknown as DeviceOrientationEventConstructorWithPermission;
  return typeof ctor.requestPermission === 'function';
};

export const setSplineLookAtEnabled = (app: SplineApplication | null, enabled: boolean): void => {
  if (!app) return;
  const lookAt = (app.eventManager as { handlers?: { LookAt?: LookAtHandlerInternal } } | undefined)
    ?.handlers?.LookAt;
  if (!lookAt) return;

  if (!enabled) {
    lookAt.disconnect?.();
    if (Array.isArray(lookAt.events)) {
      for (const evt of lookAt.events) {
        evt.paused = true;
        evt.isReset = false;
        if (evt.data) evt.data.disabled = true;
      }
    }
    return;
  }

  lookAt.disconnect?.();
  if (Array.isArray(lookAt.events)) {
    lookAt.events.length = 0;
  }
  const sceneObjects = (
    app as unknown as {
      _scene?: {
        traverseEntity?: (
          cb: (entity: { data?: { events?: Array<{ data?: { type?: string; disabled?: boolean } }> } }) => void
        ) => void;
      };
    }
  )._scene;
  sceneObjects?.traverseEntity?.((entity) => {
    for (const evt of entity.data?.events ?? []) {
      if (evt.data?.type === 'LookAt') {
        evt.data.disabled = false;
      }
    }
  });
  lookAt.connect?.();
};

export const useDeviceOrientationRobot = ({
  enabled,
  isHeroVisible,
  prefersReducedMotion,
  splineAppRef,
  isRobotLoaded,
  config: customConfig,
}: UseDeviceOrientationRobotOptions) => {
  const settings: OrientationRobotConfig = {
    ...DEFAULT_ORIENTATION_CONFIG,
    ...customConfig,
  };

  const [motionStatus, setMotionStatus] = useState<MotionSensorStatus>('inactive');
  const [isTabVisible, setIsTabVisible] = useState<boolean>(() =>
    typeof document === 'undefined' ? true : !document.hidden
  );

  // Real-time sensor, interpolation, and scene node refs (zero React re-renders per frame)
  const statusRef = useRef<MotionSensorStatus>('inactive');
  const sensorListenerAttachedRef = useRef(false);
  const headObjRef = useRef<SPEObject | null>(null);
  const bodyObjRef = useRef<SPEObject | null>(null);
  const baseHeadRotRef = useRef<EulerSnapshot | null>(null);
  const baseBodyRotRef = useRef<EulerSnapshot | null>(null);
  const isHeadChildOfBodyRef = useRef(false);

  const screenAngleRef = useRef<0 | 90 | 180 | 270>(getScreenOrientationAngle());
  const calibrationRef = useRef<{
    samples: number;
    sumBeta: number;
    sumGamma: number;
    neutralBeta: number;
    neutralGamma: number;
    ready: boolean;
  }>({
    samples: 0,
    sumBeta: 0,
    sumGamma: 0,
    neutralBeta: 45,
    neutralGamma: 0,
    ready: false,
  });

  const targetTiltRef = useRef({ x: 0, y: 0 });
  const touchTargetRef = useRef({ x: 0, y: 0, activeUntil: 0 });
  const headSmoothRef = useRef({ x: 0, y: 0 });
  const bodySmoothRef = useRef({ x: 0, y: 0 });
  const rafIdRef = useRef<number | null>(null);
  const lastFrameTimeRef = useRef<number>(0);

  // Depth-based parallax MotionValues (GPU-composited without React renders)
  const tiltParallaxX: MotionValue<number> = useMotionValue(0);
  const tiltParallaxY: MotionValue<number> = useMotionValue(0);

  const updateStatus = useCallback((next: MotionSensorStatus) => {
    if (statusRef.current !== next) {
      statusRef.current = next;
      setMotionStatus(next);
    }
  }, []);

  const resetCalibration = useCallback(() => {
    calibrationRef.current = {
      samples: 0,
      sumBeta: 0,
      sumGamma: 0,
      neutralBeta: 45,
      neutralGamma: 0,
      ready: false,
    };
  }, []);

  const restoreRestingPose = useCallback(() => {
    if (headObjRef.current && baseHeadRotRef.current) {
      headObjRef.current.rotation.x = baseHeadRotRef.current.x;
      headObjRef.current.rotation.y = baseHeadRotRef.current.y;
      headObjRef.current.rotation.z = baseHeadRotRef.current.z;
    }
    if (bodyObjRef.current && baseBodyRotRef.current) {
      bodyObjRef.current.rotation.x = baseBodyRotRef.current.x;
      bodyObjRef.current.rotation.y = baseBodyRotRef.current.y;
      bodyObjRef.current.rotation.z = baseBodyRotRef.current.z;
    }
    tiltParallaxX.set(0);
    tiltParallaxY.set(0);
  }, [tiltParallaxX, tiltParallaxY]);

  // Cache robot hierarchy objects when the Spline scene finishes loading
  useEffect(() => {
    const app = splineAppRef.current;
    if (!isRobotLoaded || !app) {
      headObjRef.current = null;
      bodyObjRef.current = null;
      baseHeadRotRef.current = null;
      baseBodyRotRef.current = null;
      return;
    }

    const head = app.findObjectByName('Head') ?? app.findObjectByName('Head 2') ?? null;
    const topPart = app.findObjectByName('Top part') ?? app.findObjectByName('Bot') ?? null;

    headObjRef.current = head;
    bodyObjRef.current = topPart && head && topPart.uuid !== head.uuid ? topPart : null;

    if (head) {
      baseHeadRotRef.current = {
        x: head.rotation.x,
        y: head.rotation.y,
        z: head.rotation.z,
      };
    }
    if (bodyObjRef.current) {
      baseBodyRotRef.current = {
        x: bodyObjRef.current.rotation.x,
        y: bodyObjRef.current.rotation.y,
        z: bodyObjRef.current.rotation.z,
      };
    }

    // Check hierarchy nesting using parentUuid exposed on SPEObject
    const headWithParent = head as (SPEObject & { parentUuid?: string }) | null;
    isHeadChildOfBodyRef.current = !!(
      headWithParent?.parentUuid &&
      bodyObjRef.current &&
      headWithParent.parentUuid === bodyObjRef.current.uuid
    );

    // Prevent conflicts between Spline's cursor LookAt and mobile sensor-based rotation
    setSplineLookAtEnabled(app, !enabled);
  }, [isRobotLoaded, enabled, splineAppRef]);

  // Keep LookAt synced if viewport crosses between desktop and mobile
  useEffect(() => {
    const app = splineAppRef.current;
    if (!isRobotLoaded || !app) return;
    setSplineLookAtEnabled(app, !enabled);
    if (!enabled) {
      restoreRestingPose();
    }
  }, [enabled, isRobotLoaded, splineAppRef, restoreRestingPose]);

  // Pause Spline WebGL loop when scrolled out of viewport or when tab is inactive
  useEffect(() => {
    const handleVisibility = () => {
      setIsTabVisible(!document.hidden);
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  useEffect(() => {
    const app = splineAppRef.current;
    if (!isRobotLoaded || !app) return;

    const shouldRunWebGL = isHeroVisible && isTabVisible && !prefersReducedMotion;
    if (shouldRunWebGL) {
      if (app.isStopped) {
        app.play();
      }
    } else if (!app.isStopped) {
      app.stop();
    }
  }, [isRobotLoaded, isHeroVisible, isTabVisible, prefersReducedMotion, splineAppRef]);

  const handleDeviceOrientation = useCallback(
    (event: DeviceOrientationEvent) => {
      const { beta, gamma } = event;
      if (beta === null || gamma === null || Number.isNaN(beta) || Number.isNaN(gamma)) {
        return;
      }

      const cal = calibrationRef.current;
      if (!cal.ready) {
        cal.samples += 1;
        cal.sumBeta += beta;
        cal.sumGamma += gamma;
        if (cal.samples >= 3) {
          cal.neutralBeta = cal.sumBeta / cal.samples;
          cal.neutralGamma = cal.sumGamma / cal.samples;
          cal.ready = true;
          updateStatus('active');
        }
        return;
      }

      if (statusRef.current !== 'active') {
        updateStatus('active');
      }

      const dBeta = shortestAngleDelta(beta, cal.neutralBeta);
      const dGamma = clamp(gamma - cal.neutralGamma, -90, 90);
      const { tiltX, tiltY } = mapSensorDeltaToScreenTilt(dBeta, dGamma, screenAngleRef.current);

      const cleanX = applyDeadZone(tiltX, settings.deadZoneDeg);
      const cleanY = applyDeadZone(tiltY, settings.deadZoneDeg);

      const range = Math.max(1, settings.maxTiltDeg - settings.deadZoneDeg);
      const normX = clamp((cleanX / range) * settings.sensitivityX, -1, 1);
      const normY = clamp((cleanY / range) * settings.sensitivityY, -1, 1);

      targetTiltRef.current.x = normX;
      targetTiltRef.current.y = normY;
    },
    [settings.deadZoneDeg, settings.maxTiltDeg, settings.sensitivityX, settings.sensitivityY, updateStatus]
  );

  const attachSensorListener = useCallback(() => {
    if (sensorListenerAttachedRef.current || typeof window === 'undefined') return;
    resetCalibration();
    window.addEventListener('deviceorientation', handleDeviceOrientation, { passive: true });
    sensorListenerAttachedRef.current = true;
  }, [handleDeviceOrientation, resetCalibration]);

  const detachSensorListener = useCallback(() => {
    if (!sensorListenerAttachedRef.current || typeof window === 'undefined') return;
    window.removeEventListener('deviceorientation', handleDeviceOrientation);
    sensorListenerAttachedRef.current = false;
  }, [handleDeviceOrientation]);

  // Screen portrait / landscape orientation change handling + seamless recalibration
  useEffect(() => {
    if (!enabled || prefersReducedMotion) return;

    const handleScreenChange = () => {
      screenAngleRef.current = getScreenOrientationAngle();
      resetCalibration();
      targetTiltRef.current = { x: 0, y: 0 };
    };

    window.addEventListener('orientationchange', handleScreenChange, { passive: true });
    window.screen?.orientation?.addEventListener?.('change', handleScreenChange);

    return () => {
      window.removeEventListener('orientationchange', handleScreenChange);
      window.screen?.orientation?.removeEventListener?.('change', handleScreenChange);
    };
  }, [enabled, prefersReducedMotion, resetCalibration]);

  // Initialize mobile sensor capability & attach automatically when no iOS prompt is required
  useEffect(() => {
    if (!enabled || prefersReducedMotion) {
      detachSensorListener();
      updateStatus('inactive');
      return;
    }

    if (typeof window === 'undefined' || typeof DeviceOrientationEvent === 'undefined') {
      updateStatus('fallback');
      return;
    }

    if (requiresExplicitPermission()) {
      let cancelled = false;
      const ctor = DeviceOrientationEvent as unknown as DeviceOrientationEventConstructorWithPermission;

      // Probe silently: Chromium / already-authorized origins resolve 'granted' without a gesture,
      // while iOS Safari throws NotAllowedError and cleanly reveals the minimal Enable Motion button.
      Promise.resolve()
        .then(() => ctor.requestPermission?.())
        .then((perm) => {
          if (cancelled) return;
          if (perm === 'granted') {
            updateStatus('calibrating');
            attachSensorListener();
            window.setTimeout(() => {
              if (!cancelled && statusRef.current === 'calibrating') {
                updateStatus('fallback');
              }
            }, 1500);
          } else {
            updateStatus('fallback');
          }
        })
        .catch(() => {
          if (!cancelled) {
            updateStatus('needs-permission');
          }
        });

      return () => {
        cancelled = true;
        detachSensorListener();
      };
    }

    updateStatus('calibrating');
    attachSensorListener();

    // If no valid non-null sensor reading arrives (e.g., sensorless tablet or blocked permission),
    // smoothly activate touch/idle fallback while keeping listener ready if sensors wake up later.
    const fallbackTimer = window.setTimeout(() => {
      if (statusRef.current === 'calibrating') {
        updateStatus('fallback');
      }
    }, 1500);

    return () => {
      window.clearTimeout(fallbackTimer);
      detachSensorListener();
    };
  }, [enabled, prefersReducedMotion, attachSensorListener, detachSensorListener, updateStatus]);

  // Explicit iOS permission flow triggered directly by the "Enable Motion" button
  const requestMotionPermission = useCallback(async () => {
    if (typeof DeviceOrientationEvent === 'undefined') {
      updateStatus('fallback');
      return;
    }

    const ctor = DeviceOrientationEvent as unknown as DeviceOrientationEventConstructorWithPermission;
    if (typeof ctor.requestPermission !== 'function') {
      updateStatus('calibrating');
      attachSensorListener();
      return;
    }

    try {
      const result = await ctor.requestPermission();
      if (result === 'granted') {
        updateStatus('calibrating');
        attachSensorListener();
        window.setTimeout(() => {
          if (statusRef.current === 'calibrating') {
            updateStatus('fallback');
          }
        }, 1500);
      } else {
        updateStatus('fallback');
      }
    } catch {
      updateStatus('fallback');
    }
  }, [attachSensorListener, updateStatus]);

  // Gentle touch-drag fallback handler (preserves native vertical scrolling)
  const handleFallbackPointerMove = useCallback(
    (clientX: number, clientY: number, rect: DOMRect) => {
      if (!enabled || prefersReducedMotion || statusRef.current === 'active') return;
      if (rect.width <= 0 || rect.height <= 0) return;

      const nx = clamp((clientX - (rect.left + rect.width / 2)) / (rect.width / 2), -1, 1);
      const ny = clamp((clientY - (rect.top + rect.height / 2)) / (rect.height / 2), -1, 1);
      touchTargetRef.current = {
        x: nx * 0.85,
        y: ny * 0.7,
        activeUntil: performance.now() + 1400,
      };
    },
    [enabled, prefersReducedMotion]
  );

  // Dedicated requestAnimationFrame interpolation loop for Head, Body, and Parallax
  useEffect(() => {
    const shouldAnimate =
      enabled &&
      !prefersReducedMotion &&
      isRobotLoaded &&
      isHeroVisible &&
      isTabVisible;

    if (!shouldAnimate) {
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
      return;
    }

    lastFrameTimeRef.current = performance.now();

    const step = (now: number) => {
      const rawDt = (now - lastFrameTimeRef.current) / 1000;
      const dt = Math.min(Math.max(rawDt, 0.001), 0.05);
      lastFrameTimeRef.current = now;

      let goalX = 0;
      let goalY = 0;

      if (statusRef.current === 'active') {
        goalX = targetTiltRef.current.x;
        goalY = targetTiltRef.current.y;
      } else {
        // Fallback: subtle idle scan blended with recent touch gesture if present
        const t = now * 0.001;
        const idleX = Math.sin(t * 0.75) * 0.28 + Math.sin(t * 0.31) * 0.08;
        const idleY = Math.cos(t * 0.55) * 0.14;
        const touch = touchTargetRef.current;

        if (now < touch.activeUntil) {
          const blend = clamp((touch.activeUntil - now) / 1400, 0, 1);
          goalX = touch.x * blend + idleX * (1 - blend);
          goalY = touch.y * blend + idleY * (1 - blend);
        } else {
          goalX = idleX;
          goalY = idleY;
        }
      }

      const headAlpha = 1 - Math.exp(-settings.headDamping * dt);
      const bodyAlpha = 1 - Math.exp(-settings.bodyDamping * dt);

      headSmoothRef.current.x += (goalX - headSmoothRef.current.x) * headAlpha;
      headSmoothRef.current.y += (goalY - headSmoothRef.current.y) * headAlpha;
      bodySmoothRef.current.x += (goalX - bodySmoothRef.current.x) * bodyAlpha;
      bodySmoothRef.current.y += (goalY - bodySmoothRef.current.y) * bodyAlpha;

      const hx = headSmoothRef.current.x;
      const hy = headSmoothRef.current.y;
      const bx = bodySmoothRef.current.x;
      const by = bodySmoothRef.current.y;

      const head = headObjRef.current;
      const baseHead = baseHeadRotRef.current;
      if (head && baseHead) {
        // Prevent excessive combined rotation when Head is nested inside Top part
        const headShare = isHeadChildOfBodyRef.current ? 0.72 : 1.0;
        head.rotation.y = baseHead.y + hx * settings.headMaxYaw * headShare;
        head.rotation.x = baseHead.x + hy * settings.headMaxPitch * headShare;
        head.rotation.z = baseHead.z - hx * settings.headMaxRoll * headShare;
      }

      const body = bodyObjRef.current;
      const baseBody = baseBodyRotRef.current;
      if (body && baseBody) {
        body.rotation.y = baseBody.y + bx * settings.bodyMaxYaw;
        body.rotation.x = baseBody.x + by * settings.bodyMaxPitch;
        body.rotation.z = baseBody.z - bx * settings.bodyMaxRoll;
      }

      // Depth-based background parallax (no React re-render)
      tiltParallaxX.set(bx * settings.parallaxRangeX);
      tiltParallaxY.set(by * settings.parallaxRangeY);

      rafIdRef.current = requestAnimationFrame(step);
    };

    rafIdRef.current = requestAnimationFrame(step);

    return () => {
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
    };
  }, [
    enabled,
    prefersReducedMotion,
    isRobotLoaded,
    isHeroVisible,
    isTabVisible,
    settings.bodyDamping,
    settings.bodyMaxPitch,
    settings.bodyMaxRoll,
    settings.bodyMaxYaw,
    settings.headDamping,
    settings.headMaxPitch,
    settings.headMaxRoll,
    settings.headMaxYaw,
    settings.parallaxRangeX,
    settings.parallaxRangeY,
    tiltParallaxX,
    tiltParallaxY,
  ]);

  return {
    motionStatus,
    requestMotionPermission,
    recalibrate: resetCalibration,
    handleFallbackPointerMove,
    tiltParallaxX,
    tiltParallaxY,
  };
};

