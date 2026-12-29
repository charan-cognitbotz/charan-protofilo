import React, { useMemo, useRef, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { INTRO_CONFIG } from './introConfig';
import { sampleTextTargets } from './particleTextSampler';

const VERTEX_SHADER = `
  attribute vec3 aExpandPos;
  attribute vec3 aTargetPos;
  attribute float aSize;
  attribute float aSeed;

  uniform float uExpand;
  uniform float uConverge;
  uniform float uTime;
  uniform float uPixelRatio;

  varying float vSeed;

  void main() {
    vSeed = aSeed;
    vec3 pos = mix(vec3(0.0), aExpandPos, uExpand);
    pos = mix(pos, aTargetPos, uConverge);

    // Subtle organic drift when expanded
    float drift = (1.0 - uConverge) * uExpand * 0.08;
    pos.x += sin(uTime * 1.4 + aSeed * 12.0) * drift;
    pos.y += cos(uTime * 1.2 + aSeed * 9.0) * drift;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_PointSize = aSize * uPixelRatio * (18.0 / -mvPosition.z);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const FRAGMENT_SHADER = `
  uniform float uOpacity;
  varying float vSeed;

  void main() {
    float dist = distance(gl_PointCoord, vec2(0.5));
    if (dist > 0.5) discard;

    float alpha = smoothstep(0.5, 0.05, dist) * uOpacity;
    vec3 warmGold = vec3(1.0, 0.92, 0.68);
    vec3 pureWhite = vec3(1.0, 0.98, 0.95);
    vec3 color = mix(warmGold, pureWhite, vSeed);

    gl_FragColor = vec4(color, alpha);
  }
`;

export default function IntroParticleField({ progressRef, textBounds }) {
  const materialRef = useRef();
  const coreRef = useRef();
  const { viewport, size, gl } = useThree();
  const isMobile = size.width < 640;
  const count = isMobile
    ? INTRO_CONFIG.mobileParticleCount
    : INTRO_CONFIG.desktopParticleCount;

  const { geometry, uniforms } = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const expandPos = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const seeds = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 1.8 + ((i * 7919) % 100) / 35;

      expandPos[i * 3] = Math.sin(phi) * Math.cos(theta) * r;
      expandPos[i * 3 + 1] = Math.cos(phi) * r * 0.65;
      expandPos[i * 3 + 2] = Math.sin(phi) * Math.sin(theta) * r * 0.5;

      sizes[i] = 1.6 + ((i * 104729) % 100) / 55;
      seeds[i] = ((i * 31337) % 100) / 100;
    }

    const targetW = textBounds?.width
      ? (textBounds.width / size.width) * viewport.width
      : viewport.width * 0.78;
    const targetH = textBounds?.height
      ? (textBounds.height / size.height) * viewport.height * 0.74
      : targetW * 0.14;
    const targetPos = sampleTextTargets(count, targetW, targetH);

    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('aExpandPos', new THREE.BufferAttribute(expandPos, 3));
    geo.setAttribute('aTargetPos', new THREE.BufferAttribute(targetPos, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
    geo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));

    const uni = {
      uExpand: { value: 0 },
      uConverge: { value: 0 },
      uOpacity: { value: 0 },
      uTime: { value: 0 },
      uPixelRatio: { value: Math.min(gl.getPixelRatio(), 1.75) },
    };

    return { geometry: geo, uniforms: uni };
  }, [count, viewport.width, viewport.height, size.width, size.height, textBounds, gl]);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const { expand, converge, opacity, coreScale, coreOpacity } = progressRef.current;

    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = t;
      materialRef.current.uniforms.uExpand.value = expand;
      materialRef.current.uniforms.uConverge.value = converge;
      materialRef.current.uniforms.uOpacity.value = opacity;
    }

    if (coreRef.current) {
      coreRef.current.scale.setScalar(coreScale);
      coreRef.current.material.opacity = coreOpacity;
    }
  });

  return (
    <group>
      {/* Central Luminous Point */}
      <mesh ref={coreRef}>
        <sphereGeometry args={[0.12, 24, 24]} />
        <meshBasicMaterial color="#fff7e6" transparent opacity={0} />
      </mesh>

      {/* GPU Particle Typography */}
      <points geometry={geometry}>
        <shaderMaterial
          ref={materialRef}
          vertexShader={VERTEX_SHADER}
          fragmentShader={FRAGMENT_SHADER}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}
