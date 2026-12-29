import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { SCENE_KEYFRAMES } from '../../data';
import {
  CosmicEarthAndParticles,
  ConstellationScene,
  NightCityAndWindow,
  DaylightCityScene,
} from './CosmicAndCityScenes';
import WorkspaceRoom from './WorkspaceRoom';

function CameraDirector({ scrollRef, activeModalId, reducedMotion }) {
  const targetPos = useRef(new THREE.Vector3(0, 0.5, 11));
  const targetLook = useRef(new THREE.Vector3(0, 0, 0));
  const currentLook = useRef(new THREE.Vector3(0, 0, 0));

  useFrame((state, delta) => {
    const s = scrollRef.current;

    // If user clicked a specific workspace section, focus on that keyframe
    let kf = SCENE_KEYFRAMES[0];
    if (activeModalId) {
      const found = SCENE_KEYFRAMES.find((k) => k.id === activeModalId);
      if (found) kf = found;
    } else {
      for (let i = 0; i < SCENE_KEYFRAMES.length; i++) {
        const cur = SCENE_KEYFRAMES[i];
        if (s >= cur.range[0] && s <= cur.range[1]) {
          const next = SCENE_KEYFRAMES[Math.min(i + 1, SCENE_KEYFRAMES.length - 1)];
          const localT =
            cur.range[1] === cur.range[0]
              ? 0
              : (s - cur.range[0]) / (cur.range[1] - cur.range[0]);

          targetPos.current.set(
            THREE.MathUtils.lerp(cur.pos[0], next.pos[0], localT),
            THREE.MathUtils.lerp(cur.pos[1], next.pos[1], localT),
            THREE.MathUtils.lerp(cur.pos[2], next.pos[2], localT)
          );
          targetLook.current.set(
            THREE.MathUtils.lerp(cur.target[0], next.target[0], localT),
            THREE.MathUtils.lerp(cur.target[1], next.target[1], localT),
            THREE.MathUtils.lerp(cur.target[2], next.target[2], localT)
          );
          kf = null;
          break;
        }
      }
    }

    if (kf) {
      targetPos.current.set(...kf.pos);
      targetLook.current.set(...kf.target);
    }

    const damp = reducedMotion ? 1 : 1 - Math.exp(-5 * Math.min(delta, 0.05));
    state.camera.position.lerp(targetPos.current, damp);
    currentLook.current.lerp(targetLook.current, damp);
    state.camera.lookAt(currentLook.current);
  });

  return null;
}

export default function CinematicWorld({ scrollRef, activeModalId, onSelectSection }) {
  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <div className="fixed inset-0 z-0 pointer-events-auto">
      <Canvas
        camera={{ position: [0, 0.5, 11], fov: 48 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
      >
        <color attach="background" args={['#030718']} />
        <fog attach="fog" args={['#030718', 14, 46]} />
        <ambientLight intensity={0.65} />
        <directionalLight position={[6, 8, 8]} intensity={1.4} color="#e0f2fe" />

        <CameraDirector
          scrollRef={scrollRef}
          activeModalId={activeModalId}
          reducedMotion={reducedMotion}
        />

        <CosmicEarthAndParticles scrollRef={scrollRef} reducedMotion={reducedMotion} />
        <ConstellationScene reducedMotion={reducedMotion} />
        <NightCityAndWindow />
        <WorkspaceRoom onSelectSection={onSelectSection} />
        <DaylightCityScene />
      </Canvas>
    </div>
  );
}
