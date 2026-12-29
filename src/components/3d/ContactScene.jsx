import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

function OrbitingBeacon() {
  const meshRef = useRef();
  const ringRef = useRef();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.y = time * 0.4;
      meshRef.current.rotation.x = time * 0.2;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = -time * 0.3;
      ringRef.current.rotation.y = Math.PI / 4;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={1.2}>
      <group>
        {/* Central glowing communication orb */}
        <mesh ref={meshRef}>
          <octahedronGeometry args={[1.5, 0]} />
          <meshStandardMaterial
            color="#22D3EE"
            emissive="#7C5CFF"
            emissiveIntensity={0.6}
            wireframe={true}
          />
        </mesh>
        {/* Surrounding orbit ring */}
        <mesh ref={ringRef}>
          <torusGeometry args={[2.2, 0.04, 16, 64]} />
          <meshBasicMaterial color="#FFB86B" transparent opacity={0.6} />
        </mesh>
      </group>
    </Float>
  );
}

export default function ContactScene() {
  return (
    <div className="w-full h-[320px] sm:h-[400px] relative pointer-events-auto">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={0.9} />
        <pointLight position={[5, 5, 5]} intensity={2} color="#7C5CFF" />
        <pointLight position={[-5, -5, 2]} intensity={2} color="#22D3EE" />
        <OrbitingBeacon />
      </Canvas>
    </div>
  );
}
