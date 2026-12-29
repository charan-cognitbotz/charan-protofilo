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
    const segments = 28;
    for (let i = 0; i < pts.length; i++) {
      const dirA = pts[i].clone().normalize();
      const targets = [pts[(i + 1) % pts.length], pts[(i + 3) % pts.length]];

      targets.forEach((target) => {
        const dirB = target.clone().normalize();
        let prev = dirA.clone().multiplyScalar(r);

        for (let s = 1; s <= segments; s++) {
          const t = s / segments;
          // True spherical great-circle interpolation + subtle controlled elevation
          const dir = dirA.clone().lerp(dirB, t).normalize();
          const elev = r * (1 + Math.sin(t * Math.PI) * 0.035);
          const next = dir.multiplyScalar(elev);

          lines.push(prev.x, prev.y, prev.z);
          lines.push(next.x, next.y, next.z);
          prev = next;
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
        <lineBasicMaterial color="#38bdf8" transparent opacity={0.38} />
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
