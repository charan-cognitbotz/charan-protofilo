import React, { useMemo, useRef, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { CITY_CONFIG } from './cityConfig';
import { generateCityLayout } from './cityLayout';
import { HERO_CONFIG } from '../hero/heroConfig';

export default function CityScene({ sceneProgressRef, reducedMotion }) {
  const { size, camera } = useThree();
  const isMobile = size.width < 768;

  const { buildings, windows } = useMemo(() => generateCityLayout(isMobile), [isMobile]);

  const buildingMeshRef = useRef(null);
  const warmWindowMeshRef = useRef(null);
  const coolWindowMeshRef = useRef(null);
  const groupRef = useRef(null);

  const warmWindows = useMemo(() => windows.filter((w) => w.warm), [windows]);
  const coolWindows = useMemo(() => windows.filter((w) => !w.warm), [windows]);

  const curve = useMemo(
    () =>
      new THREE.CatmullRomCurve3(
        CITY_CONFIG.cameraPathPoints.map((p) => new THREE.Vector3(...p))
      ),
    []
  );

  // Populate instanced building & window matrices once
  useEffect(() => {
    const dummy = new THREE.Object3D();

    if (buildingMeshRef.current) {
      buildings.forEach((b, i) => {
        dummy.position.set(b.x, b.y, b.z);
        dummy.scale.set(b.width, b.height, b.depth);
        dummy.updateMatrix();
        buildingMeshRef.current.setMatrixAt(i, dummy.matrix);
      });
      buildingMeshRef.current.instanceMatrix.needsUpdate = true;
    }

    if (warmWindowMeshRef.current) {
      warmWindows.forEach((w, i) => {
        dummy.position.set(w.x, w.y, w.z);
        dummy.scale.set(w.w, w.h, 1);
        dummy.updateMatrix();
        warmWindowMeshRef.current.setMatrixAt(i, dummy.matrix);
      });
      warmWindowMeshRef.current.instanceMatrix.needsUpdate = true;
    }

    if (coolWindowMeshRef.current) {
      coolWindows.forEach((w, i) => {
        dummy.position.set(w.x, w.y, w.z);
        dummy.scale.set(w.w, w.h, 1);
        dummy.updateMatrix();
        coolWindowMeshRef.current.setMatrixAt(i, dummy.matrix);
      });
      coolWindowMeshRef.current.instanceMatrix.needsUpdate = true;
    }
  }, [buildings, warmWindows, coolWindows]);

  const lookTarget = useMemo(() => new THREE.Vector3(), []);
  const heroCamPos = useMemo(() => new THREE.Vector3(...HERO_CONFIG.camera.position), []);
  const heroLookAt = useMemo(() => new THREE.Vector3(0, 0, 0), []);
  const targetWinPos = useMemo(
    () => new THREE.Vector3(...CITY_CONFIG.targetWindow.worldPosition),
    []
  );

  const targetWinGlowRef = useRef(null);

  useFrame(() => {
    const p = sceneProgressRef.current;
    // City is visible from CITY_REVEAL (0.32) through COME_IN_REVEAL (0.64)
    if (groupRef.current) {
      groupRef.current.visible = p >= 0.32 && p < 0.64;
    }

    if (targetWinGlowRef.current) {
      // Fade out opaque glow plane as camera enters window (0.52 -> 0.58)
      targetWinGlowRef.current.opacity =
        0.88 * (1 - THREE.MathUtils.clamp((p - 0.52) / 0.06, 0, 1));
    }

    if (p >= 0.32 && p < 0.54) {
      const travelT = reducedMotion
        ? p > 0.48
          ? 1
          : 0.35
        : THREE.MathUtils.clamp((p - 0.32) / 0.22, 0, 1);
      const camPos = curve.getPointAt(travelT);
      camera.position.lerp(camPos, 0.14);
      lookTarget.lerpVectors(
        new THREE.Vector3(0, 2.5, -12),
        targetWinPos,
        THREE.MathUtils.clamp(travelT * 1.25, 0, 1)
      );
      camera.lookAt(lookTarget);
    } else if (p < 0.32) {
      camera.position.lerp(heroCamPos, 0.12);
      camera.lookAt(heroLookAt);
    }
  });

  const tb = CITY_CONFIG.targetBuilding;
  const tw = CITY_CONFIG.targetWindow;

  return (
    <group ref={groupRef} visible={false}>
      <fog attach="fog" args={[CITY_CONFIG.fogColor, CITY_CONFIG.fogNear, CITY_CONFIG.fogFar]} />
      <ambientLight color={CITY_CONFIG.ambientColor} intensity={1.15} />
      <hemisphereLight args={['#60a5fa', '#0f172a', 0.75]} />
      <directionalLight
        color={CITY_CONFIG.moonColor}
        intensity={1.35}
        position={CITY_CONFIG.moonPosition}
      />

      {/* Ground plane + street corridor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, -20]}>
        <planeGeometry args={[90, 90]} />
        <meshStandardMaterial color="#030712" roughness={0.9} metalness={0.1} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.03, -22]}>
        <planeGeometry args={[6.5, 52]} />
        <meshStandardMaterial color="#0b1120" roughness={0.85} metalness={0.15} />
      </mesh>

      {/* Instanced City Buildings */}
      <instancedMesh
        ref={buildingMeshRef}
        args={[null, null, buildings.length]}
        frustumCulled={false}
      >
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#162032" roughness={0.75} metalness={0.25} />
      </instancedMesh>

      {/* Instanced Warm Windows */}
      <instancedMesh
        ref={warmWindowMeshRef}
        args={[null, null, warmWindows.length]}
        frustumCulled={false}
      >
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial color="#fbbf24" transparent opacity={0.82} />
      </instancedMesh>

      {/* Instanced Cool Windows */}
      <instancedMesh
        ref={coolWindowMeshRef}
        args={[null, null, coolWindows.length]}
        frustumCulled={false}
      >
        <planeGeometry args={[1, 1]} />
        <meshBasicMaterial color="#93c5fd" transparent opacity={0.55} />
      </instancedMesh>

      {/* Target Building */}
      <group position={tb.position}>
        <mesh position={[0, tb.height / 2, 0]}>
          <boxGeometry args={[tb.width, tb.height, tb.depth]} />
          <meshStandardMaterial color="#111827" roughness={0.72} metalness={0.28} />
        </mesh>
        {/* Architectural Roof Ledge */}
        <mesh position={[0, tb.height + 0.15, 0]}>
          <boxGeometry args={[tb.width + 0.3, 0.3, tb.depth + 0.3]} />
          <meshStandardMaterial color="#1e293b" roughness={0.6} metalness={0.4} />
        </mesh>
      </group>

      {/* Target Illuminated Window (Phase 6 Workspace Entrance Boundary) */}
      <group position={tw.worldPosition}>
        {/* Outer Metal Frame */}
        <mesh position={[0, 0, -0.02]}>
          <boxGeometry args={[tw.dimensions[0] + 0.22, tw.dimensions[1] + 0.22, 0.12]} />
          <meshStandardMaterial color="#334155" roughness={0.4} metalness={0.7} />
        </mesh>
        {/* Warm Interior Glow */}
        <mesh position={[0, 0, 0.05]}>
          <planeGeometry args={tw.dimensions} />
          <meshBasicMaterial
            ref={targetWinGlowRef}
            color={tw.glowColor}
            transparent
            opacity={0.88}
          />
        </mesh>
        <pointLight color={tw.glowColor} intensity={2.4} distance={9} position={[0, 0, 1.2]} />
      </group>
    </group>
  );
}
