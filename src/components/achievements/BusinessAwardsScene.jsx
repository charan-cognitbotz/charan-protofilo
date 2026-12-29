import React, { useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

export default function BusinessAwardsScene({
  sceneProgressRef,
  selectedLootId,
  reducedMotion,
}) {
  const { camera } = useThree();
  const focusPos = useMemo(() => new THREE.Vector3(1.6, 3.1, -27.8), []);
  const focusTarget = useMemo(() => new THREE.Vector3(2.1, 3.15, -29.8), []);

  useFrame(() => {
    const p = sceneProgressRef.current;
    if (p < 0.86 || p >= 0.92 || selectedLootId) return;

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
