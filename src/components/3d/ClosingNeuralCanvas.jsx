import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

function EvolvingField({ reducedMotion }) {
  const groupRef = useRef();
  const { size } = useThree();
  const count = size.width < 640 ? 55 : 95;

  const { positions, linePositions } = useMemo(() => {
    const pts = [];
    for (let i = 0; i < count; i++) {
      const angle = i * 0.42;
      const spread = (i / count) * 6.5 - 3.25;
      pts.push(
        new THREE.Vector3(
          Math.cos(angle) * 3.4 + Math.sin(i * 1.3) * 0.8,
          spread * 0.75,
          Math.sin(angle) * 2.2 - 1.5
        )
      );
    }

    const posArr = new Float32Array(count * 3);
    pts.forEach((p, i) => {
      posArr[i * 3] = p.x;
      posArr[i * 3 + 1] = p.y;
      posArr[i * 3 + 2] = p.z;
    });

    const lines = [];
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        if (pts[i].distanceTo(pts[j]) < 1.65) {
          lines.push(pts[i].x, pts[i].y, pts[i].z);
          lines.push(pts[j].x, pts[j].y, pts[j].z);
        }
      }
    }

    return {
      positions: posArr,
      linePositions: new Float32Array(lines),
    };
  }, [count]);

  useFrame((state) => {
    if (!groupRef.current || reducedMotion) return;
    const t = state.clock.getElapsedTime();
    groupRef.current.rotation.y = t * 0.045;
    groupRef.current.rotation.x = Math.sin(t * 0.12) * 0.08;
  });

  return (
    <group ref={groupRef}>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={linePositions.length / 3}
            array={linePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#6366F1" transparent opacity={0.18} depthWrite={false} />
      </lineSegments>
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={positions.length / 3}
            array={positions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial color="#06B6D4" size={0.055} transparent opacity={0.75} sizeAttenuation />
      </points>
    </group>
  );
}

export default function ClosingNeuralCanvas() {
  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <div className="absolute inset-0 pointer-events-none opacity-75" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 6.5], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      >
        <EvolvingField reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
