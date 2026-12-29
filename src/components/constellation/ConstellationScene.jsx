import React, { useMemo, useRef, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { CONSTELLATION_CONFIG } from './constellationConfig';
import { generateConstellationData } from './constellationMath';

const NODE_VERTEX_SHADER = `
  attribute vec3 aStartPos;
  attribute float aPhase;
  attribute float aSize;
  uniform float uFormation;
  uniform float uOpacity;
  uniform float uTime;
  uniform float uBaseSize;
  varying float vAlpha;
  varying float vPhase;

  void main() {
    float t = smoothstep(0.0, 1.0, uFormation);
    vec3 pos = mix(aStartPos, position, t);
    // Subtle breathing depth motion once stabilized
    pos.y += sin(uTime * 0.6 + aPhase * 6.2831) * 0.06 * t;
    pos.x += cos(uTime * 0.4 + aPhase * 6.2831) * 0.04 * t;

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    gl_PointSize = uBaseSize * aSize * (1.0 / max(1.0, -mvPosition.z * 0.22));
    vAlpha = uOpacity * (0.55 + 0.45 * sin(uTime * 0.9 + aPhase * 6.2831));
    vPhase = aPhase;
  }
`;

const NODE_FRAGMENT_SHADER = `
  uniform vec3 uColorPrimary;
  uniform vec3 uColorAccent;
  varying float vAlpha;
  varying float vPhase;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float d = length(uv);
    if (d > 0.5) discard;
    float glow = smoothstep(0.5, 0.05, d);
    vec3 col = mix(uColorPrimary, uColorAccent, step(0.65, vPhase));
    gl_FragColor = vec4(col, glow * vAlpha);
  }
`;

export default function ConstellationScene({ sceneProgressRef, reducedMotion }) {
  const { size } = useThree();
  const isMobile = size.width < 768;

  const data = useMemo(() => generateConstellationData(isMobile), [isMobile]);

  const nodeGeo = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(data.positions, 3));
    geo.setAttribute('aStartPos', new THREE.BufferAttribute(data.startPositions, 3));
    geo.setAttribute('aPhase', new THREE.BufferAttribute(data.phases, 1));
    geo.setAttribute('aSize', new THREE.BufferAttribute(data.sizes, 1));
    return geo;
  }, [data]);

  const lineGeo = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(data.linePositions, 3));
    return geo;
  }, [data]);

  const nodeMat = useMemo(
    () =>
      new THREE.ShaderMaterial({
        vertexShader: NODE_VERTEX_SHADER,
        fragmentShader: NODE_FRAGMENT_SHADER,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: {
          uFormation: { value: 0 },
          uOpacity: { value: 0 },
          uTime: { value: 0 },
          uBaseSize: {
            value: isMobile
              ? CONSTELLATION_CONFIG.nodeSize.mobile
              : CONSTELLATION_CONFIG.nodeSize.desktop,
          },
          uColorPrimary: { value: new THREE.Color(CONSTELLATION_CONFIG.colors.nodePrimary) },
          uColorAccent: { value: new THREE.Color(CONSTELLATION_CONFIG.colors.nodeAccent) },
        },
      }),
    [isMobile]
  );

  const lineMatRef = useRef(null);
  const groupRef = useRef(null);

  useEffect(() => {
    return () => {
      nodeGeo.dispose();
      lineGeo.dispose();
      nodeMat.dispose();
    };
  }, [nodeGeo, lineGeo, nodeMat]);

  useFrame((state) => {
    const p = sceneProgressRef.current;
    // Constellation fades in during 0.11 -> 0.17, stays active through WHY_ME & AI_INTRO, fades out at 0.30 -> 0.34
    const enter = THREE.MathUtils.clamp((p - 0.11) / 0.06, 0, 1);
    const exit = 1 - THREE.MathUtils.clamp((p - 0.3) / 0.04, 0, 1);
    const formation = THREE.MathUtils.clamp((p - 0.12) / 0.08, 0, 1);
    const lineReveal = THREE.MathUtils.clamp((p - 0.14) / 0.07, 0, 1);

    nodeMat.uniforms.uFormation.value = reducedMotion ? 1 : formation;
    nodeMat.uniforms.uOpacity.value = enter * exit;
    nodeMat.uniforms.uTime.value = reducedMotion ? 0 : state.clock.elapsedTime;

    if (lineMatRef.current) {
      lineMatRef.current.opacity =
        CONSTELLATION_CONFIG.lineOpacity * lineReveal * exit;
    }

    if (groupRef.current && !reducedMotion) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.08) * 0.06;
    }
  });

  return (
    <group ref={groupRef}>
      <points geometry={nodeGeo} material={nodeMat} frustumCulled={false} />
      <lineSegments geometry={lineGeo} frustumCulled={false}>
        <lineBasicMaterial
          ref={lineMatRef}
          color={CONSTELLATION_CONFIG.colors.lineColor}
          transparent
          opacity={0}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>
    </group>
  );
}
