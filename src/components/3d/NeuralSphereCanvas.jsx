import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

function NeuralNetwork({ mouse, reducedMotion }) {
  const groupRef = useRef();
  const { size, viewport } = useThree();
  const isMobile = size.width < 640;
  const nodeCount = isMobile ? 48 : 72;
  const radius = isMobile ? Math.min(1.65, viewport.width * 0.36) : 2.05;

  const { positions, linePositions, colors } = useMemo(() => {
    const pts = [];
    const phi = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < nodeCount; i++) {
      const y = 1 - (i / (nodeCount - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = phi * i;

      pts.push(
        new THREE.Vector3(
          Math.cos(theta) * r * radius,
          y * radius,
          Math.sin(theta) * r * radius
        )
      );
    }

    const posArr = new Float32Array(nodeCount * 3);
    const colArr = new Float32Array(nodeCount * 3);
    const cBlue = new THREE.Color('#3B82F6');
    const cCyan = new THREE.Color('#06B6D4');
    const cViolet = new THREE.Color('#6366F1');

    pts.forEach((p, idx) => {
      posArr[idx * 3] = p.x;
      posArr[idx * 3 + 1] = p.y;
      posArr[idx * 3 + 2] = p.z;

      const c = idx % 3 === 0 ? cCyan : idx % 2 === 0 ? cBlue : cViolet;
      colArr[idx * 3] = c.r;
      colArr[idx * 3 + 1] = c.g;
      colArr[idx * 3 + 2] = c.b;
    });

    // Connect nearby nodes to form neural pathways
    const connections = [];
    const maxDist = radius * 0.72;
    for (let i = 0; i < pts.length; i++) {
      for (let j = i + 1; j < pts.length; j++) {
        if (pts[i].distanceTo(pts[j]) < maxDist) {
          connections.push(pts[i].x, pts[i].y, pts[i].z);
          connections.push(pts[j].x, pts[j].y, pts[j].z);
        }
      }
    }

    return {
      positions: posArr,
      colors: colArr,
      linePositions: new Float32Array(connections),
    };
  }, [nodeCount, radius]);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();

    if (!reducedMotion) {
      groupRef.current.rotation.y = t * 0.14 + (mouse.current.x || 0) * 0.35;
      groupRef.current.rotation.x =
        Math.sin(t * 0.25) * 0.12 - (mouse.current.y || 0) * 0.25;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Neural Pathway Edges */}
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={linePositions.length / 3}
            array={linePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial
          color="#3B82F6"
          transparent
          opacity={0.28}
          depthWrite={false}
        />
      </lineSegments>

      {/* Neural Nodes */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={positions.length / 3}
            array={positions}
            itemSize={3}
          />
          <bufferAttribute
            attach="attributes-color"
            count={colors.length / 3}
            array={colors}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={isMobile ? 0.085 : 0.095}
          vertexColors
          transparent
          opacity={0.95}
          sizeAttenuation
        />
      </points>

      {/* Subtle Inner Core Sphere */}
      <mesh>
        <icosahedronGeometry args={[radius * 0.56, 2]} />
        <meshStandardMaterial
          color="#0B1020"
          emissive="#3B82F6"
          emissiveIntensity={0.22}
          roughness={0.35}
          metalness={0.75}
          wireframe
          transparent
          opacity={0.35}
        />
      </mesh>
    </group>
  );
}

export default function NeuralSphereCanvas() {
  const mouse = useRef({ x: 0, y: 0 });
  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouse.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    mouse.current.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        mouse.current = { x: 0, y: 0 };
      }}
      className="w-full h-[290px] sm:h-[380px] lg:h-[460px] relative touch-pan-y"
      aria-hidden="true"
    >
      <Canvas
        camera={{ position: [0, 0, 5.6], fov: 42 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.7} />
        <pointLight position={[4, 4, 4]} intensity={1.4} color="#06B6D4" />
        <pointLight position={[-4, -4, 2]} intensity={1.2} color="#6366F1" />
        <NeuralNetwork mouse={mouse} reducedMotion={reducedMotion} />
      </Canvas>
    </div>
  );
}
