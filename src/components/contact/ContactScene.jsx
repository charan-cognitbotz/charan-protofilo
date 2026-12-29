import React, { useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

export default function ContactScene({
  sceneProgressRef,
  selectedLootId,
  reducedMotion,
}) {
  const { camera } = useThree();
  const focusPos = useMemo(() => new THREE.Vector3(1.1, 2.6, -27.6), []);
  const focusTarget = useMemo(() => new THREE.Vector3(1.15, 2.25, -29.05), []);

  useFrame(() => {
    const p = sceneProgressRef.current;
    if (p < 0.92 || p >= 0.94 || selectedLootId) return;

    if (reducedMotion) {
      camera.position.copy(focusPos);
      camera.lookAt(focusTarget);
    } else {
      camera.position.lerp(focusPos, 0.09);
      camera.lookAt(focusTarget);
    }
  });

  return null;
}
