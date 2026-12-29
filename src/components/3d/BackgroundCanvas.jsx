import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Morphing wireframe icosahedron with aurora colors
function MorphingCore({ scrollY }) {
  const meshRef = useRef();
  const wireframeRef = useRef();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.x = time * 0.15 + (scrollY.current * 0.001);
      meshRef.current.rotation.y = time * 0.2 + (scrollY.current * 0.0015);
      const scale = 1 + Math.sin(time * 0.8) * 0.08;
      meshRef.current.scale.set(scale, scale, scale);
    }
    if (wireframeRef.current) {
      wireframeRef.current.rotation.x = -time * 0.1;
      wireframeRef.current.rotation.z = time * 0.15;
    }
  });

  return (
    <group position={[2.5, -0.5, -2]}>
      {/* Inner glowing faceted icosahedron */}
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[2.2, 2]} />
        <meshPhysicalMaterial
          color="#7C5CFF"
          emissive="#22D3EE"
          emissiveIntensity={0.25}
          roughness={0.2}
          metalness={0.8}
          wireframe={false}
          transparent
          opacity={0.35}
        />
      </mesh>
      {/* Outer rotating cyber cage */}
      <mesh ref={wireframeRef}>
        <icosahedronGeometry args={[2.8, 1]} />
        <meshBasicMaterial
          color="#22D3EE"
          wireframe={true}
          transparent
          opacity={0.18}
        />
      </mesh>
    </group>
  );
}

// Optimized Instanced Star Dust / Particle field
function StarDust({ count = 280, mouse }) {
  const meshRef = useRef();

  const [positions, scales, speeds] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const sc = new Float32Array(count);
    const sp = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 35;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 35;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 25 - 5;

      sc[i] = Math.random() * 0.08 + 0.02;
      sp[i] = Math.random() * 0.4 + 0.1;
    }
    return [pos, sc, sp];
  }, [count]);

  const dummy = useMemo(() => new THREE.Object3D(), []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (!meshRef.current) return;

    for (let i = 0; i < count; i++) {
      const x = positions[i * 3] + Math.sin(time * speeds[i] + i) * 0.3;
      const y = positions[i * 3 + 1] + Math.cos(time * speeds[i] + i) * 0.3;
      const z = positions[i * 3 + 2];

      dummy.position.set(x, y, z);
      dummy.scale.setScalar(scales[i]);
      dummy.updateMatrix();
      meshRef.current.setMatrixAt(i, dummy.matrix);
    }
    meshRef.current.instanceMatrix.needsUpdate = true;

    // Subtle parallax tilt from mouse
    if (mouse.current) {
      meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, mouse.current.y * 0.1, 0.05);
      meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, mouse.current.x * 0.1, 0.05);
    }
  });

  return (
    <instancedMesh ref={meshRef} args={[null, null, count]}>
      <sphereGeometry args={[1, 8, 8]} />
      <meshBasicMaterial color="#A78BFA" transparent opacity={0.65} />
    </instancedMesh>
  );
}

// Camera controller reacting to scroll & mouse
function CameraRig({ mouse, scrollY }) {
  useFrame((state) => {
    // Parallax mouse damping
    const targetX = (mouse.current.x * 0.8);
    const targetY = (mouse.current.y * 0.8);
    const scrollFactor = scrollY.current * 0.0008;

    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetX, 0.04);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, -scrollFactor + targetY, 0.04);
    state.camera.lookAt(0, -scrollFactor, 0);
  });
  return null;
}

export default function BackgroundCanvas() {
  const mouse = useRef({ x: 0, y: 0 });
  const scrollY = useRef(0);

  React.useEffect(() => {
    const handleMouseMove = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const handleScroll = () => {
      scrollY.current = window.scrollY;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      <Canvas
        camera={{ position: [0, 0, 7], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[10, 10, 5]} intensity={1.2} color="#7C5CFF" />
        <directionalLight position={[-10, -10, -5]} intensity={0.9} color="#22D3EE" />
        <pointLight position={[0, 0, 2]} intensity={1.5} color="#FFB86B" distance={10} />

        <MorphingCore scrollY={scrollY} />
        <StarDust count={260} mouse={mouse} />
        <CameraRig mouse={mouse} scrollY={scrollY} />
      </Canvas>
      {/* Ambient gradient lighting layers */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#7C5CFF]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-10 w-[500px] h-[500px] bg-[#22D3EE]/10 rounded-full blur-[140px] pointer-events-none" />
    </div>
  );
}
