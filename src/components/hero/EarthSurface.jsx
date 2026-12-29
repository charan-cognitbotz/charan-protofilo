import React, { useMemo, useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { HERO_CONFIG } from './heroConfig';

const EARTH_VERTEX = `
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vWorldNormal;

  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const EARTH_FRAGMENT = `
  uniform sampler2D uDayMap;
  uniform sampler2D uNightMap;
  uniform vec3 uSunDir;
  uniform float uHasDay;
  uniform float uHasNight;

  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vWorldNormal;

  void main() {
    vec3 dayTex = uHasDay > 0.5
      ? texture2D(uDayMap, vUv).rgb
      : vec3(0.04, 0.14, 0.32);

    // Cinematic deep-blue color grading over real Earth geography
    float lum = dot(dayTex, vec3(0.299, 0.587, 0.114));
    vec3 gradedDay = mix(
      vec3(0.015, 0.055, 0.16),
      vec3(0.14, 0.36, 0.68),
      smoothstep(0.06, 0.58, lum)
    );
    gradedDay = mix(gradedDay, dayTex * vec3(0.45, 0.72, 1.05), 0.35);

    // Directional terminator lighting
    float ndotl = dot(normalize(vWorldNormal), normalize(uSunDir));
    float dayFactor = smoothstep(-0.18, 0.35, ndotl);
    vec3 litSurface = gradedDay * (0.20 + dayFactor * 0.95);

    // Real nighttime city-light emission on the dark/twilight side
    if (uHasNight > 0.5) {
      vec3 nightTex = texture2D(uNightMap, vUv).rgb;
      float nightMask = smoothstep(0.25, -0.35, ndotl);
      litSurface += nightTex * vec3(1.0, 0.82, 0.48) * (0.35 + 0.65 * nightMask) * 0.85;
    }

    // Subtle atmospheric horizon rim
    float fresnel = pow(1.0 - max(dot(vNormal, vec3(0.0, 0.0, 1.0)), 0.0), 3.0);
    litSurface += vec3(0.18, 0.55, 0.95) * fresnel * 0.45;

    gl_FragColor = vec4(litSurface, 1.0);
  }
`;

export default function EarthSurface({ reducedMotion }) {
  const meshRef = useRef();

  const uniforms = useMemo(
    () => ({
      uDayMap: { value: null },
      uNightMap: { value: null },
      uHasDay: { value: 0 },
      uHasNight: { value: 0 },
      uSunDir: { value: new THREE.Vector3(0.65, 0.55, 0.5).normalize() },
    }),
    []
  );

  useEffect(() => {
    const loader = new THREE.TextureLoader();
    let dayTex = null;
    let nightTex = null;

    loader.load('/assets/textures/earth/earth-day.jpg', (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 4;
      dayTex = tex;
      uniforms.uDayMap.value = tex;
      uniforms.uHasDay.value = 1;
    });

    loader.load('/assets/textures/earth/earth-night.png', (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 4;
      nightTex = tex;
      uniforms.uNightMap.value = tex;
      uniforms.uHasNight.value = 1;
    });

    return () => {
      dayTex?.dispose();
      nightTex?.dispose();
    };
  }, [uniforms]);

  useFrame((_, delta) => {
    if (reducedMotion || !meshRef.current) return;
    meshRef.current.rotation.y += delta * 0.035;
  });

  return (
    <mesh ref={meshRef} rotation={[0.15, -1.6, 0]}>
      <sphereGeometry args={[HERO_CONFIG.planetRadius, 64, 64]} />
      <shaderMaterial
        vertexShader={EARTH_VERTEX}
        fragmentShader={EARTH_FRAGMENT}
        uniforms={uniforms}
      />
    </mesh>
  );
}
