import React, { useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float } from '@react-three/drei';

function OrbitingBeacon() {
  const meshRef = useRef();
  const ringRef = useRef();
  const { size, viewport } = useThree();
  const isCompact = size.width < 480;
  const responsiveScale = isCompact ? Math.min(0.8, viewport.width / 5) : 1;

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
    <Float speed={2} rotationIntensity={1} floatIntensity={1.1}>
      <group scale={responsiveScale}>
        {/* Central glowing communication orb */}
        <mesh ref={meshRef}>
          <octahedronGeometry args={[1.45, 0]} />
          <meshStandardMaterial
            color="#22D3EE"
            emissive="#7C5CFF"
            emissiveIntensity={0.6}
            wireframe={true}
          />
        </mesh>
        {/* Surrounding orbit ring */}
        <mesh ref={ringRef}>
          <torusGeometry args={[2.1, 0.04, 16, 64]} />
          <meshBasicMaterial color="#FFB86B" transparent opacity={0.6} />
        </mesh>
      </group>
    </Float>
  );
}

export default function ContactScene() {
  return (
    <div className="w-full h-[260px] sm:h-[360px] relative pointer-events-auto touch-pan-y">
      <Canvas
        camera={{ position: [0, 0, 5.4], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.9} />
        <pointLight position={[5, 5, 5]} intensity={2} color="#7C5CFF" />
        <pointLight position={[-5, -5, 2]} intensity={2} color="#22D3EE" />
        <OrbitingBeacon />
      </Canvas>
    </div>
  );
}
