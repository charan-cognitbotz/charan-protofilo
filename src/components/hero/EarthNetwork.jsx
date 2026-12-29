import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { HERO_CONFIG } from './heroConfig';

function latLonToVec3(lat, lon, radius) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

export default function EarthNetwork({ reducedMotion }) {
  const groupRef = useRef();

  const { nodePositions, arcPositions } = useMemo(() => {
    const r = HERO_CONFIG.planetRadius * 1.006;
    const pts = HERO_CONFIG.networkNodes.map(([lat, lon]) => latLonToVec3(lat, lon, r));

    const lines = [];
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i];
      const b = pts[(i + 1) % pts.length];
      const c = pts[(i + 3) % pts.length];

      [b, c].forEach((target) => {
        const mid = a.clone().add(target).multiplyScalar(0.5).normalize().multiplyScalar(r * 1.06);
        const curve = new THREE.QuadraticBezierCurve3(a, mid, target);
        const sampled = curve.getPoints(20);
        for (let k = 0; k < sampled.length - 1; k++) {
          lines.push(sampled[k].x, sampled[k].y, sampled[k].z);
          lines.push(sampled[k + 1].x, sampled[k + 1].y, sampled[k + 1].z);
        }
      });
    }

    return { nodePositions: pts, arcPositions: new Float32Array(lines) };
  }, []);

  useFrame((_, delta) => {
    if (reducedMotion || !groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.035;
  });

  return (
    <group ref={groupRef}>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={arcPositions.length / 3}
            array={arcPositions}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#38bdf8" transparent opacity={0.35} />
      </lineSegments>

      {nodePositions.map((pos, i) => (
        <mesh key={i} position={pos}>
          <sphereGeometry args={[0.045, 10, 10]} />
          <meshBasicMaterial color="#e0f2fe" />
        </mesh>
      ))}
    </group>
  );
}
