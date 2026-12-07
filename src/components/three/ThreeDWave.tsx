import React, { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface WaveParticlesProps {
  isDark: boolean;
  active: boolean;
  phaseIndex: number;
}

const PHASE_PALETTES = [
  { light: '#0F766E', dark: '#2DD4BF' }, // 01 Understand — Brand Teal
  { light: '#0284C7', dark: '#38BDF8' }, // 02 Design — Architecture Sky
  { light: '#4F46E5', dark: '#818CF8' }, // 03 Develop — Systems Indigo
  { light: '#059669', dark: '#34D399' }, // 04 Validate — Reliability Emerald
];

const WaveParticles: React.FC<WaveParticlesProps> = ({ isDark, active, phaseIndex }) => {
  const pointsRef = useRef<THREE.Points>(null);
  const geometryRef = useRef<THREE.BufferGeometry>(null);
  const targetPrimaryRef = useRef(new THREE.Color(isDark ? '#2DD4BF' : '#0F766E'));

  const count = 3200;
  const xRange = 46;
  const zRange = 32;

  const particles = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const depths = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const x = (Math.random() - 0.5) * xRange;
      const z = (Math.random() - 0.5) * zRange;

      positions[i3] = x;
      positions[i3 + 1] = 0;
      positions[i3 + 2] = z;

      const depthFactor = (z + zRange / 2) / zRange;
      scales[i] = 0.6 + Math.random() * 1.2;
      depths[i] = depthFactor;
    }

    return { positions, scales, depths };
  }, []);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColorPrimary: { value: new THREE.Color('#0F766E') },
      uColorSecondary: { value: new THREE.Color('#0D9488') },
      uColorDeep: { value: new THREE.Color('#115E59') },
    }),
    []
  );

  // Sync theme and phase target colors safely in useEffect
  useEffect(() => {
    const palette = PHASE_PALETTES[phaseIndex] || PHASE_PALETTES[0];
    targetPrimaryRef.current.set(isDark ? palette.dark : palette.light);
    uniforms.uColorSecondary.value.set(isDark ? '#14B8A6' : '#0D9488');
    uniforms.uColorDeep.value.set(isDark ? '#0F766E' : '#115E59');
  }, [isDark, phaseIndex, uniforms]);

  const material = useMemo(
    () =>
      new THREE.ShaderMaterial({
        uniforms,
        vertexShader: `
          uniform float uTime;
          attribute float aScale;
          attribute float aDepth;

          varying float vElevation;
          varying float vDepth;
          varying float vAlpha;

          void main() {
            vec4 modelPosition = modelMatrix * vec4(position, 1.0);

            float wave1 = sin(modelPosition.x * 0.2 + uTime * 0.35) * 0.7;
            float wave2 = sin(modelPosition.z * 0.25 + uTime * 0.25) * 0.6;
            float crossWave = sin(modelPosition.x * 0.3 + modelPosition.z * 0.25 + uTime * 0.3) * 0.5;

            float elevation = (wave1 + wave2 + crossWave) * (1.0 - aDepth * 0.3);
            modelPosition.y += elevation;

            vec4 viewPosition = viewMatrix * modelPosition;
            gl_Position = projectionMatrix * viewPosition;

            float depthSize = mix(5.0, 12.0, 1.0 - aDepth);
            gl_PointSize = aScale * depthSize;

            vElevation = elevation;
            vDepth = aDepth;
            vAlpha = mix(0.85, 0.35, aDepth);
          }
        `,
        fragmentShader: `
          uniform vec3 uColorPrimary;
          uniform vec3 uColorSecondary;
          uniform vec3 uColorDeep;

          varying float vElevation;
          varying float vDepth;
          varying float vAlpha;

          void main() {
            vec2 center = gl_PointCoord - vec2(0.5);
            float dist = length(center);
            float alpha = 1.0 - smoothstep(0.2, 0.5, dist);
            if (alpha < 0.01) discard;

            float elevationFactor = clamp((vElevation + 2.5) / 5.0, 0.0, 1.0);
            vec3 color = mix(uColorDeep, uColorSecondary, vDepth);
            color = mix(color, uColorPrimary, elevationFactor * 0.85);

            gl_FragColor = vec4(color, alpha * vAlpha * 0.68);
          }
        `,
        transparent: true,
        depthWrite: false,
        blending: THREE.NormalBlending,
      }),
    [uniforms]
  );

  // Dispose Three.js GPU resources on unmount
  useEffect(() => {
    const geom = geometryRef.current;
    return () => {
      material.dispose();
      geom?.dispose();
    };
  }, [material]);

  useFrame((_, delta) => {
    if (!active || !pointsRef.current) return;
    uniforms.uTime.value += delta;
    uniforms.uColorPrimary.value.lerp(targetPrimaryRef.current, Math.min(1, delta * 4));
    pointsRef.current.rotation.y += delta * 0.025;
  });

  return (
    <points ref={pointsRef} material={material}>
      <bufferGeometry ref={geometryRef}>
        <bufferAttribute
          attach="attributes-position"
          count={particles.positions.length / 3}
          array={particles.positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-aScale"
          count={particles.scales.length}
          array={particles.scales}
          itemSize={1}
        />
        <bufferAttribute
          attach="attributes-aDepth"
          count={particles.depths.length}
          array={particles.depths}
          itemSize={1}
        />
      </bufferGeometry>
    </points>
  );
};

interface ThreeDWaveProps {
  isDark?: boolean;
  active?: boolean;
  phaseIndex?: number;
}

export const ThreeDWave: React.FC<ThreeDWaveProps> = ({
  isDark = false,
  active = true,
  phaseIndex = 0,
}) => {
  return (
    <div className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 4, 10], fov: 55 }}
        dpr={[1, 1.5]}
        gl={{ antialias: false, alpha: true, powerPreference: 'low-power' }}
        frameloop={active ? 'always' : 'demand'}
      >
        <WaveParticles isDark={isDark} active={active} phaseIndex={phaseIndex} />
      </Canvas>
    </div>
  );
};
