import React, { useMemo, useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { LOOT_ITEMS } from './lootData';

export default function LootScene({
  sceneProgressRef,
  selectedId,
  onSelectObject,
  reducedMotion,
}) {
  const { camera, gl } = useThree();
  const [hoveredId, setHoveredId] = useState(null);
  const groupRef = useRef(null);

  const focusPos = useMemo(() => new THREE.Vector3(), []);
  const focusTarget = useMemo(() => new THREE.Vector3(), []);

  useFrame(() => {
    const p = sceneProgressRef.current;
    const active = p >= 0.68 && p < 0.78;
    if (groupRef.current) {
      groupRef.current.visible = active;
    }

    if (!active || !selectedId) return;

    const item = LOOT_ITEMS.find((i) => i.id === selectedId);
    if (!item) return;

    focusPos.set(...item.cameraFocusAnchor);
    focusTarget.set(...item.worldPosition);

    if (reducedMotion) {
      camera.position.copy(focusPos);
      camera.lookAt(focusTarget);
    } else {
      camera.position.lerp(focusPos, 0.12);
      camera.lookAt(focusTarget);
    }
  });

  const handlePointerOver = (id) => {
    setHoveredId(id);
    gl.domElement.style.cursor = 'pointer';
  };

  const handlePointerOut = () => {
    setHoveredId(null);
    gl.domElement.style.cursor = 'auto';
  };

  return (
    <group ref={groupRef} visible={false}>
      {LOOT_ITEMS.map((item) => {
        const isHovered = hoveredId === item.id;
        const isSelected = selectedId === item.id;
        const emissiveIntensity = isSelected ? 0.9 : isHovered ? 0.55 : 0.2;

        return (
          <group
            key={item.id}
            position={item.worldPosition}
            onClick={(e) => {
              e.stopPropagation();
              onSelectObject?.(item.id);
            }}
            onPointerOver={(e) => {
              e.stopPropagation();
              handlePointerOver(item.id);
            }}
            onPointerOut={handlePointerOut}
          >
            {/* Simplified invisible hitbox for reliable raycasting */}
            <mesh visible={false}>
              <boxGeometry args={[0.55, 0.45, 0.55]} />
              <meshBasicMaterial />
            </mesh>

            {/* Detailed multi-part object representation */}
            {item.id === 'loot-ai-core' && (
              <group>
                <mesh position={[0, 0, 0]}>
                  <octahedronGeometry args={[0.14, 0]} />
                  <meshStandardMaterial
                    color="#0f172a"
                    emissive={item.accentColor}
                    emissiveIntensity={emissiveIntensity}
                    metalness={0.6}
                    roughness={0.25}
                  />
                </mesh>
                <mesh rotation={[Math.PI / 2, 0, 0]}>
                  <torusGeometry args={[0.2, 0.014, 12, 32]} />
                  <meshStandardMaterial
                    color={item.accentColor}
                    emissive={item.accentColor}
                    emissiveIntensity={emissiveIntensity}
                  />
                </mesh>
              </group>
            )}

            {item.id === 'loot-fullstack-rig' && (
              <mesh position={[0, 0, 0.04]}>
                <boxGeometry args={[1.42, 0.78, 0.02]} />
                <meshStandardMaterial
                  color="#0ea5e9"
                  emissive={item.accentColor}
                  emissiveIntensity={emissiveIntensity * 0.6}
                  transparent
                  opacity={isHovered || isSelected ? 0.35 : 0.12}
                />
              </mesh>
            )}

            {item.id === 'loot-data-vault' && (
              <group>
                <mesh position={[0, -0.04, 0]}>
                  <cylinderGeometry args={[0.13, 0.15, 0.22, 6]} />
                  <meshStandardMaterial
                    color="#1e293b"
                    metalness={0.7}
                    roughness={0.3}
                  />
                </mesh>
                <mesh position={[0, 0.08, 0]}>
                  <cylinderGeometry args={[0.11, 0.11, 0.03, 6]} />
                  <meshStandardMaterial
                    color={item.accentColor}
                    emissive={item.accentColor}
                    emissiveIntensity={emissiveIntensity}
                  />
                </mesh>
              </group>
            )}
          </group>
        );
      })}
    </group>
  );
}
