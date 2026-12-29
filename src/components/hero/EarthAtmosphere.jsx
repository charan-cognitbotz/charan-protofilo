import React, { useMemo } from 'react';
import * as THREE from 'three';
import { HERO_CONFIG } from './heroConfig';

const ATMO_VERTEX = `
  varying vec3 vNormal;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const ATMO_FRAGMENT = `
  varying vec3 vNormal;
  void main() {
    float intensity = pow(0.62 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 3.2);
    vec3 atmoColor = vec3(0.22, 0.68, 1.0);
    gl_FragColor = vec4(atmoColor, 1.0) * clamp(intensity, 0.0, 0.75);
  }
`;

export default function EarthAtmosphere() {
  const uniforms = useMemo(() => ({}), []);

  return (
    <mesh>
      <sphereGeometry args={[HERO_CONFIG.planetRadius * 1.045, 48, 48]} />
      <shaderMaterial
        vertexShader={ATMO_VERTEX}
        fragmentShader={ATMO_FRAGMENT}
        uniforms={uniforms}
        side={THREE.BackSide}
        blending={THREE.AdditiveBlending}
        transparent
        depthWrite={false}
      />
    </mesh>
  );
}
