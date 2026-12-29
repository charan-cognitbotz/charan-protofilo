import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

function InteractiveSphere({ mouse }) {
  const meshRef = useRef();
  const ringRef = useRef();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.x = time * 0.3;
      meshRef.current.rotation.y = time * 0.4;
      meshRef.current.position.x = THREE.MathUtils.lerp(meshRef.current.position.x, (mouse.current.x || 0) * 0.8, 0.08);
      meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, (mouse.current.y || 0) * 0.8, 0.08);
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = -time * 0.4;
      ringRef.current.rotation.x = Math.PI / 3 + Math.sin(time * 0.5) * 0.2;
    }
  });

  return (
    <group>
      {/* Central Cyber Glass Distorted Sphere */}
      <Float speed={2.5} rotationIntensity={1.2} floatIntensity={1.5}>
        <mesh ref={meshRef}>
          <sphereGeometry args={[1.5, 64, 64]} />
          <MeshDistortMaterial
            color="#7C5CFF"
            emissive="#22D3EE"
            emissiveIntensity={0.3}
            roughness={0.1}
            metalness={0.9}
            distort={0.4}
            speed={2}
          />
        </mesh>
      </Float>

      {/* Orbiting Quantum Rings */}
      <mesh ref={ringRef}>
        <torusGeometry args={[2.3, 0.03, 16, 100]} />
        <meshBasicMaterial color="#22D3EE" transparent opacity={0.7} />
      </mesh>
    </group>
  );
}

export default function HeroScene() {
  const mouse = useRef({ x: 0, y: 0 });

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouse.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    mouse.current.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      className="w-full h-[340px] sm:h-[420px] md:h-[480px] relative pointer-events-auto"
    >
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={0.8} />
        <directionalLight position={[5, 5, 5]} intensity={1.5} color="#7C5CFF" />
        <pointLight position={[-4, -4, 2]} intensity={2} color="#22D3EE" />
        <InteractiveSphere mouse={mouse} />
      </Canvas>
    </div>
  );
}
