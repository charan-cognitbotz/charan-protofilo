import React, { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { WORKSPACE_CONFIG } from './workspaceConfig';
import TrophyModel from '../achievements/TrophyModel';
import TypewriterModel from '../contact/TypewriterModel';

export default function WorkspaceScene({
  sceneProgressRef,
  reducedMotion,
  selectedLootId = null,
}) {
  const { camera } = useThree();
  const groupRef = useRef(null);

  const curve = useMemo(
    () =>
      new THREE.CatmullRomCurve3(
        WORKSPACE_CONFIG.cameraPathPoints.map((p) => new THREE.Vector3(...p))
      ),
    []
  );

  const lookStart = useMemo(() => new THREE.Vector3(...WORKSPACE_CONFIG.lookTargetStart), []);
  const lookEnd = useMemo(() => new THREE.Vector3(...WORKSPACE_CONFIG.lookTargetEnd), []);
  const lookTarget = useMemo(() => new THREE.Vector3(), []);

  useFrame(() => {
    const p = sceneProgressRef.current;
    // Workspace stays mounted from window approach (0.50) until Daytime City (0.965)
    const active = p >= 0.5 && p < 0.965;
    if (groupRef.current) {
      groupRef.current.visible = active;
    }

    if (p >= 0.54 && p < 0.78 && !selectedLootId) {
      const travelT = reducedMotion
        ? p > 0.66
          ? 1
          : 0.25
        : THREE.MathUtils.clamp((p - 0.54) / 0.22, 0, 1);
      const camPos = curve.getPointAt(travelT);
      camera.position.lerp(camPos, 0.14);
      lookTarget.lerpVectors(lookStart, lookEnd, THREE.MathUtils.clamp(travelT * 1.15, 0, 1));
      camera.lookAt(lookTarget);
    }
  });

  const { center, width, height, depth } = WORKSPACE_CONFIG.room;
  const floorY = center[1] - height / 2;

  return (
    <group ref={groupRef} visible={false}>
      <ambientLight
        color={WORKSPACE_CONFIG.lighting.ambientColor}
        intensity={1.45}
      />
      <hemisphereLight args={['#93c5fd', '#1e293b', 0.9]} />
      <directionalLight color="#e2e8f0" intensity={1.1} position={[2, 5, -24]} />
      <pointLight
        color={WORKSPACE_CONFIG.lighting.lampColor}
        intensity={WORKSPACE_CONFIG.lighting.lampIntensity}
        distance={10}
        position={WORKSPACE_CONFIG.lighting.lampPosition}
      />
      <pointLight
        color={WORKSPACE_CONFIG.lighting.screenColor}
        intensity={WORKSPACE_CONFIG.lighting.screenIntensity}
        distance={5}
        position={[0, 2.55, -28.9]}
      />

      {/* Room Shell: Floor, Ceiling, Back Wall, Left & Right Walls */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[center[0], floorY, center[2]]}>
        <planeGeometry args={[width, depth]} />
        <meshStandardMaterial color="#18181b" roughness={0.82} metalness={0.08} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[center[0], floorY + height, center[2]]}>
        <planeGeometry args={[width, depth]} />
        <meshStandardMaterial color="#090d16" roughness={0.9} />
      </mesh>
      {/* Back Wall + Baseboard */}
      <mesh position={[center[0], center[1], center[2] - depth / 2]}>
        <planeGeometry args={[width, height]} />
        <meshStandardMaterial color="#0f172a" roughness={0.88} />
      </mesh>
      <mesh position={[center[0], floorY + 0.06, center[2] - depth / 2 + 0.02]}>
        <boxGeometry args={[width, 0.12, 0.04]} />
        <meshStandardMaterial color="#090d16" roughness={0.7} />
      </mesh>
      {/* Left Wall */}
      <mesh
        rotation={[0, Math.PI / 2, 0]}
        position={[center[0] - width / 2, center[1], center[2]]}
      >
        <planeGeometry args={[depth, height]} />
        <meshStandardMaterial color="#111827" roughness={0.88} />
      </mesh>
      {/* Right Wall */}
      <mesh
        rotation={[0, -Math.PI / 2, 0]}
        position={[center[0] + width / 2, center[1], center[2]]}
      >
        <planeGeometry args={[depth, height]} />
        <meshStandardMaterial color="#111827" roughness={0.88} />
      </mesh>

      {/* Developer Desk */}
      <group position={[0, floorY, -29.1]}>
        {/* Tabletop */}
        <mesh position={[0, 0.78, 0]}>
          <boxGeometry args={[3.4, 0.08, 1.35]} />
          <meshStandardMaterial color="#27272a" roughness={0.55} metalness={0.15} />
        </mesh>
        {/* Desk Legs */}
        <mesh position={[-1.5, 0.39, 0]}>
          <boxGeometry args={[0.08, 0.78, 1.1]} />
          <meshStandardMaterial color="#09090b" roughness={0.4} metalness={0.7} />
        </mesh>
        <mesh position={[1.5, 0.39, 0]}>
          <boxGeometry args={[0.08, 0.78, 1.1]} />
          <meshStandardMaterial color="#09090b" roughness={0.4} metalness={0.7} />
        </mesh>
        {/* Desk Mat */}
        <mesh position={[0, 0.825, 0.12]}>
          <boxGeometry args={[1.5, 0.01, 0.65]} />
          <meshStandardMaterial color="#1e293b" roughness={0.9} />
        </mesh>

        {/* Developer Monitor */}
        <group position={[0, 1.24, -0.35]}>
          {/* Stand */}
          <mesh position={[0, -0.28, -0.05]}>
            <boxGeometry args={[0.1, 0.36, 0.08]} />
            <meshStandardMaterial color="#334155" metalness={0.6} roughness={0.35} />
          </mesh>
          <mesh position={[0, -0.41, 0.02]}>
            <boxGeometry args={[0.42, 0.03, 0.28]} />
            <meshStandardMaterial color="#334155" metalness={0.6} roughness={0.35} />
          </mesh>
          {/* Bezel */}
          <mesh>
            <boxGeometry args={[1.48, 0.84, 0.05]} />
            <meshStandardMaterial color="#09090b" roughness={0.4} metalness={0.5} />
          </mesh>
          {/* Illuminated Screen */}
          <mesh position={[0, 0, 0.028]}>
            <planeGeometry args={[1.4, 0.76]} />
            <meshBasicMaterial color="#0c4a6e" />
          </mesh>
        </group>

        {/* Keyboard & Mouse */}
        <mesh position={[-0.08, 0.84, 0.15]}>
          <boxGeometry args={[0.56, 0.025, 0.2]} />
          <meshStandardMaterial color="#18181b" roughness={0.5} />
        </mesh>
        <mesh position={[0.36, 0.84, 0.16]}>
          <boxGeometry args={[0.1, 0.03, 0.16]} />
          <meshStandardMaterial color="#18181b" roughness={0.4} />
        </mesh>

        {/* Warm Desk Lamp (Left) */}
        <group position={[-1.32, 0.82, -0.22]}>
          <mesh position={[0, 0.02, 0]}>
            <cylinderGeometry args={[0.12, 0.14, 0.04, 16]} />
            <meshStandardMaterial color="#18181b" metalness={0.6} roughness={0.4} />
          </mesh>
          <mesh position={[0, 0.3, 0]}>
            <cylinderGeometry args={[0.02, 0.02, 0.56, 12]} />
            <meshStandardMaterial color="#334155" metalness={0.7} roughness={0.3} />
          </mesh>
          <mesh position={[0.08, 0.56, 0.06]} rotation={[0.4, 0, -0.3]}>
            <coneGeometry args={[0.14, 0.2, 16]} />
            <meshStandardMaterial color="#1e293b" metalness={0.5} roughness={0.4} />
          </mesh>
          <mesh position={[0.1, 0.5, 0.08]}>
            <sphereGeometry args={[0.045, 12, 12]} />
            <meshBasicMaterial color="#fde68a" />
          </mesh>
        </group>

        {/* Vintage Red Typewriter */}
        <TypewriterModel position={[1.15, 0.82, 0.05]} />
      </group>

      {/* Office Chair */}
      <group position={[0.15, floorY, -27.85]}>
        <mesh position={[0, 0.46, 0]}>
          <boxGeometry args={[0.58, 0.08, 0.56]} />
          <meshStandardMaterial color="#18181b" roughness={0.85} />
        </mesh>
        <mesh position={[0, 0.88, 0.25]}>
          <boxGeometry args={[0.54, 0.76, 0.08]} />
          <meshStandardMaterial color="#18181b" roughness={0.85} />
        </mesh>
        <mesh position={[0, 0.23, 0]}>
          <cylinderGeometry args={[0.04, 0.04, 0.46, 12]} />
          <meshStandardMaterial color="#3f3f46" metalness={0.7} roughness={0.3} />
        </mesh>
      </group>

      {/* Wall Shelf & Achievement/Book Proxies */}
      <group position={[2.1, 3.0, -30.1]}>
        <mesh>
          <boxGeometry args={[1.6, 0.06, 0.38]} />
          <meshStandardMaterial color="#27272a" roughness={0.6} />
        </mesh>
        <mesh position={[-0.45, 0.18, 0]}>
          <boxGeometry args={[0.12, 0.3, 0.22]} />
          <meshStandardMaterial color="#1e3a8a" roughness={0.7} />
        </mesh>
        <mesh position={[-0.3, 0.16, 0]}>
          <boxGeometry args={[0.1, 0.26, 0.22]} />
          <meshStandardMaterial color="#334155" roughness={0.7} />
        </mesh>
        <TrophyModel position={[0.4, 0.03, 0]} />
      </group>
    </group>
  );
}
