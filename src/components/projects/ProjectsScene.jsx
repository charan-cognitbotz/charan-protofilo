import React, { useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

export default function ProjectsScene({
  sceneProgressRef,
  selectedLootId,
  reducedMotion,
}) {
  const { camera } = useThree();
  const monitorFocusPos = useMemo(() => new THREE.Vector3(0, 2.52, -27.85), []);
  const monitorTarget = useMemo(() => new THREE.Vector3(0, 2.48, -29.45), []);

  useFrame(() => {
    const p = sceneProgressRef.current;
    // Active during Phase 8 Projects range (0.78 -> 0.86) when no LOOT object is overriding camera
    if (p < 0.78 || p >= 0.86 || selectedLootId) return;

    if (reducedMotion) {
      camera.position.copy(monitorFocusPos);
      camera.lookAt(monitorTarget);
    } else {
      camera.position.lerp(monitorFocusPos, 0.1);
      camera.lookAt(monitorTarget);
    }
  });

  return null;
}
