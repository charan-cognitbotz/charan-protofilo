import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { HERO_CONFIG } from './heroConfig';

const EARTH_VERTEX = `
  varying vec3 vNormal;
  varying vec3 vPosition;
  varying vec3 vWorldNormal;

  void main() {
    vNormal = normalize(normalMatrix * normal);
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    vPosition = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const EARTH_FRAGMENT = `
  uniform float uTime;
  uniform vec3 uSunDir;

  varying vec3 vNormal;
  varying vec3 vPosition;
  varying vec3 vWorldNormal;

  // Compact 3D hash & value noise for procedural continents + city lights
  float hash(vec3 p) {
    p = fract(p * 0.3183099 + 0.1);
    p *= 17.0;
    return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
  }

  float noise(vec3 x) {
    vec3 i = floor(x);
    vec3 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
          mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
      mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
          mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y),
      f.z
    );
  }

  float fbm(vec3 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p *= 2.03;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec3 dir = normalize(vPosition);
    float n = fbm(dir * 2.6);
    float landMask = smoothstep(0.47, 0.53, n);

    vec3 deepOcean = vec3(0.015, 0.06, 0.18);
    vec3 shallowOcean = vec3(0.04, 0.16, 0.38);
    vec3 oceanColor = mix(deepOcean, shallowOcean, smoothstep(0.32, 0.48, n));

    vec3 landDark = vec3(0.05, 0.14, 0.28);
    vec3 landRidge = vec3(0.12, 0.28, 0.48);
    vec3 landColor = mix(landDark, landRidge, smoothstep(0.52, 0.72, n));

    vec3 baseColor = mix(oceanColor, landColor, landMask);

    // Directional terminator lighting
    float ndotl = max(dot(normalize(vWorldNormal), normalize(uSunDir)), 0.0);
    float lit = 0.22 + ndotl * 0.95;
    vec3 finalColor = baseColor * lit;

    // Subtle nighttime city-light clusters on landmasses
    float cityNoise = noise(dir * 24.0);
    float cityLights = landMask * smoothstep(0.74, 0.86, cityNoise) * (1.0 - ndotl * 0.65);
    finalColor += vec3(0.95, 0.78, 0.45) * cityLights * 0.55;

    // Subtle atmospheric horizon tint
    float fresnel = pow(1.0 - max(dot(vNormal, vec3(0.0, 0.0, 1.0)), 0.0), 3.0);
    finalColor += vec3(0.18, 0.55, 0.95) * fresnel * 0.45;

    gl_FragColor = vec4(finalColor, 1.0);
  }
`;

export default function EarthSurface({ reducedMotion }) {
  const meshRef = useRef();

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uSunDir: { value: new THREE.Vector3(0.65, 0.55, 0.5).normalize() },
    }),
    []
  );

  useFrame((_, delta) => {
    if (reducedMotion || !meshRef.current) return;
    meshRef.current.rotation.y += delta * 0.035;
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[HERO_CONFIG.planetRadius, 64, 64]} />
      <shaderMaterial
        vertexShader={EARTH_VERTEX}
        fragmentShader={EARTH_FRAGMENT}
        uniforms={uniforms}
      />
    </mesh>
  );
}
