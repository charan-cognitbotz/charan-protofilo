import React, { useMemo, useRef, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { DISSOLVE_CONFIG } from './dissolveConfig';
import { sampleTextTargets } from '../intro/particleTextSampler';

const DISSOLVE_VERTEX = `
  attribute vec3 aOrigin;
  attribute vec3 aVelocity;
  attribute float aDelay;
  attribute float aSize;
  attribute float aSeed;

  uniform float uProgress;
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uDriftUp;
  uniform float uDriftDepth;

  varying float vLocalP;
  varying float vSeed;

  void main() {
    vSeed = aSeed;
    float localP = clamp((uProgress - aDelay) / max(0.001, 1.0 - aDelay), 0.0, 1.0);
    float eased = localP * localP * (3.0 - 2.0 * localP);
    vLocalP = eased;

    vec3 pos = aOrigin;

    // Directional drift + curl-inspired turbulence
    float turb = sin(uTime * 1.6 + aSeed * 18.0 + aOrigin.x * 1.5) * 0.45 * eased;
    pos.x += aVelocity.x * eased * 1.8 + turb;
    pos.y += aVelocity.y * eased * uDriftUp + cos(uTime * 1.3 + aSeed * 12.0) * 0.3 * eased;
    pos.z += aVelocity.z * eased * uDriftDepth;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = aSize * uPixelRatio * (18.0 / -mvPosition.z) * (1.0 - eased * 0.35);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const DISSOLVE_FRAGMENT = `
  uniform float uOpacity;
  varying float vLocalP;
  varying float vSeed;

  void main() {
    float dist = distance(gl_PointCoord, vec2(0.5));
    if (dist > 0.5) discard;

    float alpha = smoothstep(0.5, 0.05, dist) * uOpacity * (1.0 - vLocalP * 0.75);
    vec3 pureWhite = vec3(1.0, 0.99, 0.96);
    vec3 skyBlue = vec3(0.35, 0.78, 1.0);
    vec3 color = mix(pureWhite, skyBlue, clamp(vLocalP * 0.85 + vSeed * 0.15, 0.0, 1.0));

    gl_FragColor = vec4(color, alpha);
  }
`;

export default function DissolveParticleField({ dissolveProgressRef, textBounds }) {
  const materialRef = useRef();
  const { viewport, size, gl } = useThree();
  const isMobile = size.width < 640;
  const count = isMobile
    ? DISSOLVE_CONFIG.mobileParticleCount
    : DISSOLVE_CONFIG.desktopParticleCount;

  const { geometry, uniforms } = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const targetW = textBounds?.width
      ? (textBounds.width / size.width) * viewport.width
      : viewport.width * 0.78;
    const targetH = textBounds?.height
      ? (textBounds.height / size.height) * viewport.height * 0.74
      : targetW * 0.14;

    const origins = sampleTextTargets(count, targetW, targetH);
    const velocities = new Float32Array(count * 3);
    const delays = new Float32Array(count);
    const sizes = new Float32Array(count);
    const seeds = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const s1 = ((i * 2654435761) % 1000) / 1000;
      const s2 = ((i * 1597334677) % 1000) / 1000;
      const s3 = ((i * 31337) % 1000) / 1000;

      velocities[i * 3] = (s1 - 0.5) * 1.4;
      velocities[i * 3 + 1] = 0.25 + s2 * 0.9;
      velocities[i * 3 + 2] = (s3 - 0.3) * 1.2;

      // Left-to-right staggered release + slight randomness
      const normX = Math.min(1, Math.max(0, origins[i * 3] / Math.max(0.1, targetW) + 0.5));
      delays[i] = normX * 0.35 + s1 * 0.15;

      sizes[i] = 1.5 + s2 * 1.4;
      seeds[i] = s3;
    }

    geo.setAttribute('position', new THREE.BufferAttribute(origins, 3));
    geo.setAttribute('aOrigin', new THREE.BufferAttribute(origins, 3));
    geo.setAttribute('aVelocity', new THREE.BufferAttribute(velocities, 3));
    geo.setAttribute('aDelay', new THREE.BufferAttribute(delays, 1));
    geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));

    const uni = {
      uProgress: { value: 0 },
      uOpacity: { value: 0 },
      uTime: { value: 0 },
      uPixelRatio: { value: Math.min(gl.getPixelRatio(), 1.75) },
      uDriftUp: { value: DISSOLVE_CONFIG.driftUp },
      uDriftDepth: { value: DISSOLVE_CONFIG.driftDepth },
    };

    return { geometry: geo, uniforms: uni };
  }, [count, viewport.width, viewport.height, size.width, size.height, textBounds, gl]);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  useFrame((state) => {
    if (!materialRef.current) return;
    const p = dissolveProgressRef.current;

    materialRef.current.uniforms.uTime.value = state.clock.getElapsedTime();
    materialRef.current.uniforms.uProgress.value = Math.max(0, (p - 0.08) / 0.92);

    // Particle field fades in as solid text fades out, then fades softly at end
    const fadeIn = Math.min(1, p / 0.12);
    const fadeOut = p > 0.85 ? Math.max(0, 1 - (p - 0.85) / 0.15) : 1;
    materialRef.current.uniforms.uOpacity.value = p > 0.01 ? fadeIn * fadeOut : 0;
  });

  return (
    <points geometry={geometry}>
      <shaderMaterial
        ref={materialRef}
        vertexShader={DISSOLVE_VERTEX}
        fragmentShader={DISSOLVE_FRAGMENT}
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
