import React, { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const DAY_BUILDINGS = [
  { pos: [-7, 7, -48], size: [4.2, 14, 4.2], color: '#cbd5e1' },
  { pos: [7, 8.5, -50], size: [4.6, 17, 4.4], color: '#94a3b8' },
  { pos: [-13, 10, -56], size: [5, 20, 5], color: '#e2e8f0' },
  { pos: [13, 9, -58], size: [4.8, 18, 4.8], color: '#cbd5e1' },
  { pos: [-4, 11, -64], size: [5.2, 22, 5.2], color: '#94a3b8' },
  { pos: [4.5, 12.5, -66], size: [5.4, 25, 5.2], color: '#e2e8f0' },
];

export default function ClosingScene({
  sceneProgressRef,
  selectedLootId,
  reducedMotion,
}) {
  const { camera } = useThree();
  const dayGroupRef = useRef(null);

  const aboutPos = useMemo(() => new THREE.Vector3(0, 3.0, -25.2), []);
  const aboutTarget = useMemo(() => new THREE.Vector3(0, 2.6, -29.0), []);
  const dayPos = useMemo(() => new THREE.Vector3(0, 5.2, -38.0), []);
  const dayTarget = useMemo(() => new THREE.Vector3(0, 3.2, -58.0), []);

  useFrame(() => {
    const p = sceneProgressRef.current;
    const isDay = p >= 0.965;

    if (dayGroupRef.current) {
      dayGroupRef.current.visible = isDay;
    }

    if (p < 0.94 || selectedLootId) return;

    if (isDay) {
      if (reducedMotion) {
        camera.position.copy(dayPos);
        camera.lookAt(dayTarget);
      } else {
        camera.position.lerp(dayPos, 0.08);
        camera.lookAt(dayTarget);
      }
    } else {
      if (reducedMotion) {
        camera.position.copy(aboutPos);
        camera.lookAt(aboutTarget);
      } else {
        camera.position.lerp(aboutPos, 0.09);
        camera.lookAt(aboutTarget);
      }
    }
  });

  return (
    <group ref={dayGroupRef} visible={false}>
      <color attach="background" args={['#bae6fd']} />
      <fog attach="fog" args={['#bae6fd', 14, 52]} />
      <ambientLight color="#f8fafc" intensity={1.1} />
      <directionalLight color="#fffbeb" intensity={1.6} position={[16, 28, -24]} />

      {/* Daytime Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -54]}>
        <planeGeometry args={[90, 60]} />
        <meshStandardMaterial color="#64748b" roughness={0.9} />
      </mesh>

      {/* Daytime Architectural Skyline */}
      {DAY_BUILDINGS.map((b, idx) => (
        <mesh key={idx} position={b.pos}>
          <boxGeometry args={b.size} />
          <meshStandardMaterial color={b.color} roughness={0.65} metalness={0.15} />
        </mesh>
      ))}
    </group>
  );
}
