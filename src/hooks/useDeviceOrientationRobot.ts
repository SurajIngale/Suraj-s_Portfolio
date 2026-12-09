import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useMotionValue, type MotionValue } from 'framer-motion';
import type { Application as SplineApplication, SPEObject } from '@splinetool/runtime';
import { requestSplineRenderFrame } from '../components/three/splineUtils';

export type MotionSensorStatus =
  | 'inactive'
  | 'needs-permission'
  | 'calibrating'
  | 'active'
  | 'fallback';

export type SensorAvailability = 'unknown' | 'available' | 'unavailable';

export type SensorPermissionStatus =
  | 'unknown'
  | 'not-required'
  | 'needs-permission'
  | 'granted'
  | 'denied'
  | 'error';

export type CalibrationStatus = 'uncalibrated' | 'calibrating' | 'calibrated';

export type InteractionMode =
  | 'mouse'
  | 'gyroscope'
  | 'touch'
  | 'idle'
  | 'reduced-motion';

export interface OrientationDiagnosticsSnapshot {
  deviceOrientationApiAvailable: boolean;
  requiresExplicitPermission: boolean;
  sensorAvailability: SensorAvailability;
  permissionStatus: SensorPermissionStatus;
  calibrationStatus: CalibrationStatus;
  motionStatus: MotionSensorStatus;
  interactionMode: InteractionMode;
  sensorEventCount: number;
  invalidEventCount: number;
  lastEventAgeMs: number | null;
  rawAlpha: number | null;
  rawBeta: number | null;
  rawGamma: number | null;
  normalizedX: number;
  normalizedY: number;
  neutralBeta: number | null;
  neutralGamma: number | null;
  calibrationSamples: number;
  screenAngle: 0 | 90 | 180 | 270;
  headObjectFound: boolean;
  bodyObjectFound: boolean;
  isHeadChildOfBody: boolean;
  isListenerAttached: boolean;
}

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
  parallaxDamping: number;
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
  deadZoneDeg: 1.0,
  maxTiltDeg: 15,
  sensitivityX: 1.15,
  sensitivityY: 1.1,
  headDamping: 10.5,
  bodyDamping: 5.8,
  parallaxDamping: 7.2,
  headMaxYaw: 0.33,
  headMaxPitch: 0.25,
  headMaxRoll: 0.08,
  bodyMaxYaw: 0.07,
  bodyMaxPitch: 0.05,
  bodyMaxRoll: 0.03,
  parallaxRangeX: 12,
  parallaxRangeY: 10,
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

const isFiniteNumber = (value: unknown): value is number =>
  typeof value === 'number' && Number.isFinite(value);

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
  if (!isFiniteNumber(rawAngle)) return 0;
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

const isIOSLikeDevice = (): boolean => {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent || '';
  if (/iPhone|iPad|iPod/i.test(ua)) return true;
  return navigator.platform === 'MacIntel' && (navigator.maxTouchPoints ?? 0) > 1;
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
  try {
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
    requestSplineRenderFrame(app);
  } catch {
    // Never allow LookAt manipulation to break rendering
  }
};

export const useDeviceOrientationRobot = ({
  enabled,
  isHeroVisible,
  prefersReducedMotion,
  splineAppRef,
  isRobotLoaded,
  config: customConfig,
}: UseDeviceOrientationRobotOptions) => {
  const settings: OrientationRobotConfig = useMemo(
    () => ({
      ...DEFAULT_ORIENTATION_CONFIG,
      ...customConfig,
    }),
    [customConfig]
  );

  const [motionStatus, setMotionStatus] = useState<MotionSensorStatus>('inactive');
  const [sensorAvailability, setSensorAvailability] = useState<SensorAvailability>(() =>
    typeof window !== 'undefined' && typeof DeviceOrientationEvent === 'undefined'
      ? 'unavailable'
      : 'unknown'
  );
  const [permissionStatus, setPermissionStatus] = useState<SensorPermissionStatus>('unknown');
  const [calibrationStatus, setCalibrationStatus] = useState<CalibrationStatus>('uncalibrated');
  const [interactionMode, setInteractionMode] = useState<InteractionMode>(() =>
    prefersReducedMotion ? 'reduced-motion' : enabled ? 'idle' : 'mouse'
  );
  const [isTabVisible, setIsTabVisible] = useState<boolean>(() =>
    typeof document === 'undefined' ? true : !document.hidden
  );

  // Real-time sensor, interpolation, and scene node refs (zero React re-renders per frame)
  const statusRef = useRef<MotionSensorStatus>('inactive');
  const availabilityRef = useRef<SensorAvailability>(sensorAvailability);
  const permissionRef = useRef<SensorPermissionStatus>('unknown');
  const calibrationStatusRef = useRef<CalibrationStatus>('uncalibrated');
  const interactionModeRef = useRef<InteractionMode>(interactionMode);

  const sensorListenerAttachedRef = useRef(false);
  const fallbackTimerRef = useRef<number | null>(null);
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

  const telemetryRef = useRef<{
    sensorEventCount: number;
    invalidEventCount: number;
    lastEventTimestamp: number | null;
    rawAlpha: number | null;
    rawBeta: number | null;
    rawGamma: number | null;
  }>({
    sensorEventCount: 0,
    invalidEventCount: 0,
    lastEventTimestamp: null,
    rawAlpha: null,
    rawBeta: null,
    rawGamma: null,
  });

  const targetTiltRef = useRef({ x: 0, y: 0 });
  const desktopTargetRef = useRef({ x: 0, y: 0 });
  const touchTargetRef = useRef({ x: 0, y: 0, activeUntil: 0 });
  const headSmoothRef = useRef({ x: 0, y: 0 });
  const bodySmoothRef = useRef({ x: 0, y: 0 });
  const parallaxSmoothRef = useRef({ x: 0, y: 0 });
  const rafIdRef = useRef<number | null>(null);
  const startRafRef = useRef<(() => void) | null>(null);
  const lastFrameTimeRef = useRef<number>(0);

  // Normalized [-1, 1] shared motion values + pixel-scaled convenience values (zero React renders)
  const motionX: MotionValue<number> = useMotionValue(0);
  const motionY: MotionValue<number> = useMotionValue(0);
  const tiltParallaxX: MotionValue<number> = useMotionValue(0);
  const tiltParallaxY: MotionValue<number> = useMotionValue(0);

  const updateStatus = useCallback((next: MotionSensorStatus) => {
    if (statusRef.current !== next) {
      statusRef.current = next;
      setMotionStatus(next);
    }
  }, []);

  const updateAvailability = useCallback((next: SensorAvailability) => {
    if (availabilityRef.current !== next) {
      availabilityRef.current = next;
      setSensorAvailability(next);
    }
  }, []);

  const updatePermission = useCallback((next: SensorPermissionStatus) => {
    if (permissionRef.current !== next) {
      permissionRef.current = next;
      setPermissionStatus(next);
    }
  }, []);

  const updateCalibrationStatus = useCallback((next: CalibrationStatus) => {
    if (calibrationStatusRef.current !== next) {
      calibrationStatusRef.current = next;
      setCalibrationStatus(next);
    }
  }, []);

  const updateInteractionMode = useCallback((next: InteractionMode) => {
    if (interactionModeRef.current !== next) {
      interactionModeRef.current = next;
      setInteractionMode(next);
    }
  }, []);

  const clearFallbackTimer = useCallback(() => {
    if (fallbackTimerRef.current !== null) {
      window.clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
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
    updateCalibrationStatus(sensorListenerAttachedRef.current ? 'calibrating' : 'uncalibrated');
  }, [updateCalibrationStatus]);

  const restoreRestingPose = useCallback(() => {
    const head = headObjRef.current;
    const baseHead = baseHeadRotRef.current;
    if (
      head &&
      baseHead &&
      isFiniteNumber(baseHead.x) &&
      isFiniteNumber(baseHead.y) &&
      isFiniteNumber(baseHead.z)
    ) {
      head.rotation.x = baseHead.x;
      head.rotation.y = baseHead.y;
      head.rotation.z = baseHead.z;
    }

    const body = bodyObjRef.current;
    const baseBody = baseBodyRotRef.current;
    if (
      body &&
      baseBody &&
      isFiniteNumber(baseBody.x) &&
      isFiniteNumber(baseBody.y) &&
      isFiniteNumber(baseBody.z)
    ) {
      body.rotation.x = baseBody.x;
      body.rotation.y = baseBody.y;
      body.rotation.z = baseBody.z;
    }

    headSmoothRef.current = { x: 0, y: 0 };
    bodySmoothRef.current = { x: 0, y: 0 };
    parallaxSmoothRef.current = { x: 0, y: 0 };
    targetTiltRef.current = { x: 0, y: 0 };
    desktopTargetRef.current = { x: 0, y: 0 };
    motionX.set(0);
    motionY.set(0);
    tiltParallaxX.set(0);
    tiltParallaxY.set(0);
    requestSplineRenderFrame(splineAppRef.current);
  }, [motionX, motionY, splineAppRef, tiltParallaxX, tiltParallaxY]);

  // Cache robot hierarchy objects when the Spline scene finishes loading
  useEffect(() => {
    const app = splineAppRef.current;
    if (!isRobotLoaded || !app) {
      headObjRef.current = null;
      bodyObjRef.current = null;
      baseHeadRotRef.current = null;
      baseBodyRotRef.current = null;
      isHeadChildOfBodyRef.current = false;
      return;
    }

    try {
      const head = app.findObjectByName('Head') ?? app.findObjectByName('Head 2') ?? null;
      const topPart = app.findObjectByName('Top part') ?? app.findObjectByName('Bot') ?? null;

      headObjRef.current = head;
      bodyObjRef.current = topPart && head && topPart.uuid !== head.uuid ? topPart : null;

      if (
        head &&
        isFiniteNumber(head.rotation.x) &&
        isFiniteNumber(head.rotation.y) &&
        isFiniteNumber(head.rotation.z)
      ) {
        baseHeadRotRef.current = {
          x: head.rotation.x,
          y: head.rotation.y,
          z: head.rotation.z,
        };
      } else {
        baseHeadRotRef.current = null;
      }

      const body = bodyObjRef.current;
      if (
        body &&
        isFiniteNumber(body.rotation.x) &&
        isFiniteNumber(body.rotation.y) &&
        isFiniteNumber(body.rotation.z)
      ) {
        baseBodyRotRef.current = {
          x: body.rotation.x,
          y: body.rotation.y,
          z: body.rotation.z,
        };
      } else {
        baseBodyRotRef.current = null;
      }

      const headWithParent = head as (SPEObject & { parentUuid?: string }) | null;
      isHeadChildOfBodyRef.current = !!(
        headWithParent?.parentUuid &&
        body &&
        headWithParent.parentUuid === body.uuid
      );

      // Preserve mouse LookAt only on non-touch desktop when reduced motion is off
      setSplineLookAtEnabled(app, !enabled && !prefersReducedMotion);
    } catch {
      headObjRef.current = null;
      bodyObjRef.current = null;
    }
  }, [isRobotLoaded, enabled, prefersReducedMotion, splineAppRef]);

  // Sync LookAt and resting pose if interaction mode or reduced-motion changes
  useEffect(() => {
    const app = splineAppRef.current;
    if (!isRobotLoaded || !app) return;
    setSplineLookAtEnabled(app, !enabled && !prefersReducedMotion);
    if (!enabled || prefersReducedMotion) {
      restoreRestingPose();
    }
  }, [enabled, prefersReducedMotion, isRobotLoaded, splineAppRef, restoreRestingPose]);

  // Track tab visibility
  useEffect(() => {
    const handleVisibility = () => {
      setIsTabVisible(!document.hidden);
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  // Pause Spline WebGL loop off-screen or in background tabs, while keeping reduced-motion robot visible
  useEffect(() => {
    const app = splineAppRef.current;
    if (!isRobotLoaded || !app) return;

    const shouldRunWebGL = isHeroVisible && isTabVisible;
    try {
      if (shouldRunWebGL) {
        if (app.isStopped) {
          app.play();
        }
        requestSplineRenderFrame(app);
      } else if (!app.isStopped) {
        app.stop();
      }
    } catch {
      // Ignore play/stop runtime errors
    }
  }, [isRobotLoaded, isHeroVisible, isTabVisible, splineAppRef]);

  const handleDeviceOrientation = useCallback(
    (event: DeviceOrientationEvent) => {
      telemetryRef.current.sensorEventCount += 1;
      telemetryRef.current.lastEventTimestamp = performance.now();

      const { alpha, beta, gamma } = event;
      telemetryRef.current.rawAlpha = isFiniteNumber(alpha) ? alpha : null;
      telemetryRef.current.rawBeta = isFiniteNumber(beta) ? beta : null;
      telemetryRef.current.rawGamma = isFiniteNumber(gamma) ? gamma : null;

      if (!isFiniteNumber(beta) || !isFiniteNumber(gamma)) {
        telemetryRef.current.invalidEventCount += 1;
        return;
      }

      clearFallbackTimer();
      updateAvailability('available');
      if (permissionRef.current === 'unknown' || permissionRef.current === 'needs-permission') {
        updatePermission(requiresExplicitPermission() ? 'granted' : 'not-required');
      }

      const cal = calibrationRef.current;
      if (!cal.ready) {
        cal.samples += 1;
        cal.sumBeta += beta;
        cal.sumGamma += gamma;
        updateCalibrationStatus('calibrating');
        if (cal.samples >= 3) {
          const avgBeta = cal.sumBeta / cal.samples;
          const avgGamma = cal.sumGamma / cal.samples;
          if (isFiniteNumber(avgBeta) && isFiniteNumber(avgGamma)) {
            cal.neutralBeta = avgBeta;
            cal.neutralGamma = avgGamma;
            cal.ready = true;
            updateCalibrationStatus('calibrated');
            updateStatus('active');
            updateInteractionMode('gyroscope');
          } else {
            resetCalibration();
          }
        }
        return;
      }

      if (statusRef.current !== 'active') {
        updateStatus('active');
      }
      if (interactionModeRef.current !== 'gyroscope') {
        updateInteractionMode('gyroscope');
      }

      const dBeta = shortestAngleDelta(beta, cal.neutralBeta);
      const dGamma = clamp(gamma - cal.neutralGamma, -90, 90);
      const { tiltX, tiltY } = mapSensorDeltaToScreenTilt(dBeta, dGamma, screenAngleRef.current);

      const cleanX = applyDeadZone(tiltX, settings.deadZoneDeg);
      const cleanY = applyDeadZone(tiltY, settings.deadZoneDeg);

      const range = Math.max(1, settings.maxTiltDeg - settings.deadZoneDeg);
      const normX = clamp((cleanX / range) * settings.sensitivityX, -1, 1);
      const normY = clamp((cleanY / range) * settings.sensitivityY, -1, 1);

      if (isFiniteNumber(normX) && isFiniteNumber(normY)) {
        targetTiltRef.current.x = normX;
        targetTiltRef.current.y = normY;
      }
    },
    [
      clearFallbackTimer,
      resetCalibration,
      settings.deadZoneDeg,
      settings.maxTiltDeg,
      settings.sensitivityX,
      settings.sensitivityY,
      updateAvailability,
      updateCalibrationStatus,
      updateInteractionMode,
      updatePermission,
      updateStatus,
    ]
  );

  const attachSensorListener = useCallback(() => {
    if (sensorListenerAttachedRef.current || typeof window === 'undefined') return;
    resetCalibration();
    window.addEventListener('deviceorientation', handleDeviceOrientation, { passive: true });
    sensorListenerAttachedRef.current = true;
    updateCalibrationStatus('calibrating');
  }, [handleDeviceOrientation, resetCalibration, updateCalibrationStatus]);

  const detachSensorListener = useCallback(() => {
    clearFallbackTimer();
    if (!sensorListenerAttachedRef.current || typeof window === 'undefined') return;
    window.removeEventListener('deviceorientation', handleDeviceOrientation);
    sensorListenerAttachedRef.current = false;
  }, [clearFallbackTimer, handleDeviceOrientation]);

  const scheduleFallbackCheck = useCallback(
    (delayMs = 1800) => {
      clearFallbackTimer();
      fallbackTimerRef.current = window.setTimeout(() => {
        fallbackTimerRef.current = null;
        if (statusRef.current === 'calibrating') {
          updateAvailability('unavailable');
          updateStatus('fallback');
          if (interactionModeRef.current !== 'touch') {
            updateInteractionMode('idle');
          }
        }
      }, delayMs);
    },
    [clearFallbackTimer, updateAvailability, updateInteractionMode, updateStatus]
  );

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

  // Initialize mobile sensor capability cleanly without violating iOS user-gesture rules
  useEffect(() => {
    if (prefersReducedMotion) {
      detachSensorListener();
      updateStatus('inactive');
      updateInteractionMode('reduced-motion');
      return;
    }

    if (!enabled) {
      detachSensorListener();
      updateStatus('inactive');
      updateInteractionMode('mouse');
      return;
    }

    if (typeof window === 'undefined' || typeof DeviceOrientationEvent === 'undefined') {
      updateAvailability('unavailable');
      updatePermission('not-required');
      updateCalibrationStatus('uncalibrated');
      updateStatus('fallback');
      updateInteractionMode('idle');
      return;
    }

    if (requiresExplicitPermission()) {
      if (!isIOSLikeDevice()) {
        // Non-iOS browsers that expose requestPermission (e.g., newer Chromium builds)
        // may resolve 'granted' without a gesture. Probe silently so Enable Motion
        // only appears if a user gesture is actually required.
        let cancelled = false;
        const ctor = DeviceOrientationEvent as unknown as DeviceOrientationEventConstructorWithPermission;
        Promise.resolve()
          .then(() => ctor.requestPermission?.())
          .then((perm) => {
            if (cancelled) return;
            if (perm === 'granted') {
              updatePermission('granted');
              updateStatus('calibrating');
              updateInteractionMode('idle');
              attachSensorListener();
              scheduleFallbackCheck(1800);
            } else {
              updatePermission('needs-permission');
              updateStatus('needs-permission');
              updateInteractionMode('idle');
            }
          })
          .catch(() => {
            if (!cancelled) {
              updatePermission('needs-permission');
              updateStatus('needs-permission');
              updateInteractionMode('idle');
            }
          });
        return () => {
          cancelled = true;
          detachSensorListener();
        };
      }

      // iOS 13+ requires requestPermission() inside a direct user tap.
      // Attach a passive listener without prompting: if permission was already granted
      // in this session, events start immediately and auto-hide Enable Motion;
      // otherwise zero events arrive and the Enable Motion button stays available.
      updateAvailability('unknown');
      updatePermission('needs-permission');
      updateStatus('needs-permission');
      updateInteractionMode('idle');
      attachSensorListener();
      updateCalibrationStatus('uncalibrated');
      return () => {
        detachSensorListener();
      };
    }

    updatePermission('not-required');
    updateStatus('calibrating');
    updateInteractionMode('idle');
    attachSensorListener();
    scheduleFallbackCheck(1800);

    return () => {
      detachSensorListener();
    };
  }, [
    enabled,
    prefersReducedMotion,
    attachSensorListener,
    detachSensorListener,
    scheduleFallbackCheck,
    updateAvailability,
    updateCalibrationStatus,
    updateInteractionMode,
    updatePermission,
    updateStatus,
  ]);

  // Explicit iOS permission flow triggered directly by the "Enable Motion" button
  const requestMotionPermission = useCallback(async () => {
    if (typeof DeviceOrientationEvent === 'undefined') {
      updateAvailability('unavailable');
      updatePermission('not-required');
      updateStatus('fallback');
      updateInteractionMode('idle');
      return;
    }

    const ctor = DeviceOrientationEvent as unknown as DeviceOrientationEventConstructorWithPermission;
    if (typeof ctor.requestPermission !== 'function') {
      updatePermission('not-required');
      updateStatus('calibrating');
      attachSensorListener();
      scheduleFallbackCheck(1800);
      return;
    }

    try {
      const result = await ctor.requestPermission();
      if (result === 'granted') {
        updatePermission('granted');
        updateStatus('calibrating');
        attachSensorListener();
        scheduleFallbackCheck(1800);
      } else {
        updatePermission('denied');
        updateAvailability('unavailable');
        updateStatus('fallback');
        updateInteractionMode('idle');
      }
    } catch {
      updatePermission('error');
      updateStatus('fallback');
      updateInteractionMode('idle');
    }
  }, [
    attachSensorListener,
    scheduleFallbackCheck,
    updateAvailability,
    updateInteractionMode,
    updatePermission,
    updateStatus,
  ]);

  // Unified pointer handler: drives desktop mouse parallax and mobile touch fallback smoothly
  const handlePointerMove = useCallback(
    (clientX: number, clientY: number, rect: DOMRect, pointerType?: string) => {
      if (prefersReducedMotion || rect.width <= 0 || rect.height <= 0) return;
      if (!isFiniteNumber(clientX) || !isFiniteNumber(clientY)) return;

      const nx = clamp((clientX - (rect.left + rect.width / 2)) / (rect.width / 2), -1, 1);
      const ny = clamp((clientY - (rect.top + rect.height / 2)) / (rect.height / 2), -1, 1);
      if (!isFiniteNumber(nx) || !isFiniteNumber(ny)) return;

      if (!enabled) {
        if (pointerType && pointerType !== 'mouse') return;
        desktopTargetRef.current = { x: nx, y: ny };
        updateInteractionMode('mouse');
        startRafRef.current?.();
        return;
      }

      if (statusRef.current === 'active') return;
      touchTargetRef.current = {
        x: nx * 0.85,
        y: ny * 0.7,
        activeUntil: performance.now() + 1400,
      };
      updateInteractionMode('touch');
    },
    [enabled, prefersReducedMotion, updateInteractionMode]
  );

  const handlePointerLeave = useCallback(() => {
    if (enabled || prefersReducedMotion) return;
    desktopTargetRef.current = { x: 0, y: 0 };
    startRafRef.current?.();
  }, [enabled, prefersReducedMotion]);

  // Backward-compatible alias for mobile touch fallback callers
  const handleFallbackPointerMove = handlePointerMove;

  // Dedicated requestAnimationFrame interpolation loop for Head, Body, and Multi-Layer Parallax
  useEffect(() => {
    const shouldAllowRaf = !prefersReducedMotion && isHeroVisible && isTabVisible;

    const stopRaf = () => {
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
    };

    if (!shouldAllowRaf) {
      stopRaf();
      startRafRef.current = null;
      return;
    }

    const step = (now: number) => {
      const rawDt = (now - lastFrameTimeRef.current) / 1000;
      const dt = Math.min(Math.max(isFiniteNumber(rawDt) ? rawDt : 0.016, 0.001), 0.05);
      lastFrameTimeRef.current = now;

      let goalX = 0;
      let goalY = 0;

      if (!enabled) {
        goalX = isFiniteNumber(desktopTargetRef.current.x) ? desktopTargetRef.current.x : 0;
        goalY = isFiniteNumber(desktopTargetRef.current.y) ? desktopTargetRef.current.y : 0;
      } else if (statusRef.current === 'active' && calibrationRef.current.ready) {
        goalX = isFiniteNumber(targetTiltRef.current.x) ? targetTiltRef.current.x : 0;
        goalY = isFiniteNumber(targetTiltRef.current.y) ? targetTiltRef.current.y : 0;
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
          if (interactionModeRef.current === 'touch') {
            updateInteractionMode('idle');
          }
          goalX = idleX;
          goalY = idleY;
        }
      }

      const parallaxAlpha = 1 - Math.exp(-settings.parallaxDamping * dt);
      parallaxSmoothRef.current.x += (goalX - parallaxSmoothRef.current.x) * parallaxAlpha;
      bodySmoothRef.current.x += (goalX - bodySmoothRef.current.x) * (1 - Math.exp(-settings.bodyDamping * dt));
      bodySmoothRef.current.y += (goalY - bodySmoothRef.current.y) * (1 - Math.exp(-settings.bodyDamping * dt));
      parallaxSmoothRef.current.y += (goalY - parallaxSmoothRef.current.y) * parallaxAlpha;

      const px = parallaxSmoothRef.current.x;
      const py = parallaxSmoothRef.current.y;

      if (isFiniteNumber(px) && isFiniteNumber(py)) {
        motionX.set(px);
        motionY.set(py);
        tiltParallaxX.set(px * settings.parallaxRangeX);
        tiltParallaxY.set(py * settings.parallaxRangeY);
      }

      // On mobile/touch mode, drive Spline robot head and upper-body rotations smoothly
      if (enabled && isRobotLoaded) {
        const headAlpha = 1 - Math.exp(-settings.headDamping * dt);
        headSmoothRef.current.x += (goalX - headSmoothRef.current.x) * headAlpha;
        headSmoothRef.current.y += (goalY - headSmoothRef.current.y) * headAlpha;

        const hx = headSmoothRef.current.x;
        const hy = headSmoothRef.current.y;
        const bx = bodySmoothRef.current.x;
        const by = bodySmoothRef.current.y;

        let mutatedScene = false;

        const head = headObjRef.current;
        const baseHead = baseHeadRotRef.current;
        if (head && baseHead && isFiniteNumber(hx) && isFiniteNumber(hy)) {
          const headShare = isHeadChildOfBodyRef.current ? 0.72 : 1.0;
          const nextY = baseHead.y + hx * settings.headMaxYaw * headShare;
          const nextX = baseHead.x + hy * settings.headMaxPitch * headShare;
          const nextZ = baseHead.z - hx * settings.headMaxRoll * headShare;
          if (isFiniteNumber(nextX) && isFiniteNumber(nextY) && isFiniteNumber(nextZ)) {
            head.rotation.y = nextY;
            head.rotation.x = nextX;
            head.rotation.z = nextZ;
            mutatedScene = true;
          }
        }

        const body = bodyObjRef.current;
        const baseBody = baseBodyRotRef.current;
        if (body && baseBody && isFiniteNumber(bx) && isFiniteNumber(by)) {
          const nextY = baseBody.y + bx * settings.bodyMaxYaw;
          const nextX = baseBody.x + by * settings.bodyMaxPitch;
          const nextZ = baseBody.z - bx * settings.bodyMaxRoll;
          if (isFiniteNumber(nextX) && isFiniteNumber(nextY) && isFiniteNumber(nextZ)) {
            body.rotation.y = nextY;
            body.rotation.x = nextX;
            body.rotation.z = nextZ;
            mutatedScene = true;
          }
        }

        // Request Spline auto-mode render so mobile canvas does not freeze after TAA settles
        if (mutatedScene) {
          requestSplineRenderFrame(splineAppRef.current);
        }
      }

      // On desktop mode, pause RAF automatically once mouse parallax has settled
      if (!enabled) {
        const settledX = Math.abs(goalX - px) < 0.0005;
        const settledY = Math.abs(goalY - py) < 0.0005;
        if (settledX && settledY) {
          motionX.set(goalX);
          motionY.set(goalY);
          tiltParallaxX.set(goalX * settings.parallaxRangeX);
          tiltParallaxY.set(goalY * settings.parallaxRangeY);
          rafIdRef.current = null;
          return;
        }
      }

      rafIdRef.current = requestAnimationFrame(step);
    };

    const ensureRaf = () => {
      if (rafIdRef.current === null) {
        lastFrameTimeRef.current = performance.now();
        rafIdRef.current = requestAnimationFrame(step);
      }
    };

    startRafRef.current = ensureRaf;

    // On mobile, run RAF while robot is loaded; on desktop, start on-demand on pointer move/leave
    if (enabled && isRobotLoaded) {
      ensureRaf();
    } else if (!enabled) {
      const needsSettle =
        Math.abs(desktopTargetRef.current.x - parallaxSmoothRef.current.x) >= 0.0005 ||
        Math.abs(desktopTargetRef.current.y - parallaxSmoothRef.current.y) >= 0.0005;
      if (needsSettle) {
        ensureRaf();
      }
    }

    return () => {
      stopRaf();
      startRafRef.current = null;
    };
  }, [
    enabled,
    prefersReducedMotion,
    isRobotLoaded,
    isHeroVisible,
    isTabVisible,
    motionX,
    motionY,
    settings.bodyDamping,
    settings.bodyMaxPitch,
    settings.bodyMaxRoll,
    settings.bodyMaxYaw,
    settings.headDamping,
    settings.headMaxPitch,
    settings.headMaxRoll,
    settings.headMaxYaw,
    settings.parallaxDamping,
    settings.parallaxRangeX,
    settings.parallaxRangeY,
    splineAppRef,
    tiltParallaxX,
    tiltParallaxY,
    updateInteractionMode,
  ]);

  const getDiagnosticsSnapshot = useCallback((): OrientationDiagnosticsSnapshot => {
    const telemetry = telemetryRef.current;
    const cal = calibrationRef.current;
    return {
      deviceOrientationApiAvailable:
        typeof window !== 'undefined' && typeof DeviceOrientationEvent !== 'undefined',
      requiresExplicitPermission: requiresExplicitPermission(),
      sensorAvailability: availabilityRef.current,
      permissionStatus: permissionRef.current,
      calibrationStatus: calibrationStatusRef.current,
      motionStatus: statusRef.current,
      interactionMode: interactionModeRef.current,
      sensorEventCount: telemetry.sensorEventCount,
      invalidEventCount: telemetry.invalidEventCount,
      lastEventAgeMs:
        telemetry.lastEventTimestamp !== null
          ? Math.round(performance.now() - telemetry.lastEventTimestamp)
          : null,
      rawAlpha: telemetry.rawAlpha,
      rawBeta: telemetry.rawBeta,
      rawGamma: telemetry.rawGamma,
      normalizedX: Number(targetTiltRef.current.x.toFixed(3)),
      normalizedY: Number(targetTiltRef.current.y.toFixed(3)),
      neutralBeta: cal.ready ? Number(cal.neutralBeta.toFixed(2)) : null,
      neutralGamma: cal.ready ? Number(cal.neutralGamma.toFixed(2)) : null,
      calibrationSamples: cal.samples,
      screenAngle: screenAngleRef.current,
      headObjectFound: headObjRef.current !== null,
      bodyObjectFound: bodyObjRef.current !== null,
      isHeadChildOfBody: isHeadChildOfBodyRef.current,
      isListenerAttached: sensorListenerAttachedRef.current,
    };
  }, []);

  return {
    motionStatus,
    sensorAvailability,
    permissionStatus,
    requiresPermission: requiresExplicitPermission(),
    calibrationStatus,
    interactionMode,
    requestMotionPermission,
    recalibrate: resetCalibration,
    handlePointerMove,
    handlePointerLeave,
    handleFallbackPointerMove,
    motionX,
    motionY,
    tiltParallaxX,
    tiltParallaxY,
    getDiagnosticsSnapshot,
  };
};
