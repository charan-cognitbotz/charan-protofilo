import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function CosmicEarthAndParticles({ scrollRef, reducedMotion }) {
  const earthRef = useRef();
  const particlesRef = useRef();

  const { positions, colors } = useMemo(() => {
    const count = 1400;
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const c1 = new THREE.Color('#38bdf8');
    const c2 = new THREE.Color('#ffffff');
    const c3 = new THREE.Color('#1d4ed8');

    for (let i = 0; i < count; i++) {
      const r = 4.2 + (i % 7) * 1.4;
      const theta = i * 2.39996;
      const y = ((i % 41) - 20) * 0.45;
      pos[i * 3] = Math.cos(theta) * r;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = Math.sin(theta) * r - 2;

      const c = i % 3 === 0 ? c1 : i % 2 === 0 ? c2 : c3;
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return { positions: pos, colors: col };
  }, []);

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.getElapsedTime();
    const s = scrollRef.current;

    if (earthRef.current) {
      earthRef.current.rotation.y = t * 0.06 + s * 1.4;
    }
    if (particlesRef.current) {
      particlesRef.current.rotation.y = t * 0.025;
      const spread = 1 + Math.min(s * 3.5, 0.8);
      particlesRef.current.scale.setScalar(spread);
    }
  });

  return (
    <group position={[0, -0.4, 0]}>
      {/* Illuminated 3D Earth */}
      <mesh ref={earthRef} position={[0, -1.8, -1.5]}>
        <sphereGeometry args={[3.6, 48, 48]} />
        <meshStandardMaterial
          color="#0b2a5b"
          emissive="#1d4ed8"
          emissiveIntensity={0.45}
          roughness={0.55}
          metalness={0.2}
        />
      </mesh>

      {/* Atmospheric Blue Rim Glow */}
      <mesh position={[0, -1.8, -1.5]}>
        <sphereGeometry args={[3.82, 36, 36]} />
        <meshBasicMaterial
          color="#38bdf8"
          transparent
          opacity={0.18}
          side={THREE.BackSide}
        />
      </mesh>

      {/* GPU Particle Field */}
      <points ref={particlesRef}>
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
          size={0.07}
          vertexColors
          transparent
          opacity={0.85}
          sizeAttenuation
        />
      </points>
    </group>
  );
}

export function ConstellationScene({ reducedMotion }) {
  const groupRef = useRef();

  const { nodes, linePositions } = useMemo(() => {
    const pts = [
      new THREE.Vector3(-3.2, 1.4, -7.5),
      new THREE.Vector3(-1.1, 2.2, -9.0),
      new THREE.Vector3(1.3, 1.1, -8.2),
      new THREE.Vector3(3.1, 2.4, -9.6),
      new THREE.Vector3(0.2, -0.4, -10.5),
      new THREE.Vector3(-2.1, -0.8, -11.2),
    ];

    const lines = [];
    for (let i = 0; i < pts.length - 1; i++) {
      lines.push(pts[i].x, pts[i].y, pts[i].z);
      lines.push(pts[i + 1].x, pts[i + 1].y, pts[i + 1].z);
    }
    lines.push(pts[1].x, pts[1].y, pts[1].z, pts[4].x, pts[4].y, pts[4].z);

    return { nodes: pts, linePositions: new Float32Array(lines) };
  }, []);

  useFrame((state) => {
    if (!groupRef.current || reducedMotion) return;
    groupRef.current.position.y = Math.sin(state.clock.getElapsedTime() * 0.6) * 0.12;
  });

  return (
    <group ref={groupRef}>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={linePositions.length / 3}
            array={linePositions}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#38bdf8" transparent opacity={0.55} />
      </lineSegments>

      {nodes.map((pt, i) => (
        <mesh key={i} position={pt}>
          <sphereGeometry args={[0.14, 16, 16]} />
          <meshStandardMaterial
            color="#e0f2fe"
            emissive="#38bdf8"
            emissiveIntensity={1.5}
          />
        </mesh>
      ))}
    </group>
  );
}

export function NightCityAndWindow() {
  const buildings = useMemo(
    () => [
      { pos: [-6.5, 1.5, -22], size: [2.4, 7, 2.4] },
      { pos: [-3.5, 2.2, -25], size: [2.2, 8.4, 2.2] },
      { pos: [4.2, 1.8, -23], size: [2.6, 7.6, 2.6] },
      { pos: [6.8, 2.5, -27], size: [2.4, 9, 2.4] },
      { pos: [-4.8, 2.0, -30], size: [2.8, 8, 2.8] },
      { pos: [4.8, 2.0, -30], size: [2.8, 8, 2.8] },
    ],
    []
  );

  return (
    <group>
      {/* Nighttime City Ground */}
      <mesh position={[0, -2, -26]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[40, 30]} />
        <meshStandardMaterial color="#050b1d" roughness={0.9} />
      </mesh>

      {/* Surrounding Dark-Blue Buildings */}
      {buildings.map((b, i) => (
        <group key={i} position={b.pos}>
          <mesh>
            <boxGeometry args={b.size} />
            <meshStandardMaterial color="#09132e" roughness={0.7} metalness={0.2} />
          </mesh>
          {/* Subtle lit window strip */}
          <mesh position={[0, 1.2, b.size[2] / 2 + 0.02]}>
            <planeGeometry args={[0.8, 0.4]} />
            <meshBasicMaterial color="#fbbf24" transparent opacity={0.45} />
          </mesh>
        </group>
      ))}

      {/* Hero Building + Warmly Illuminated Window (COME IN entrance) */}
      <group position={[0, 2.0, -33.2]}>
        <mesh>
          <boxGeometry args={[6.2, 7.5, 1.2]} />
          <meshStandardMaterial color="#0c1938" roughness={0.65} />
        </mesh>
        {/* Warm Yellow/Orange Illuminated Window */}
        <mesh position={[0, 0.1, 0.62]}>
          <planeGeometry args={[2.6, 2.0]} />
          <meshStandardMaterial
            color="#fef08a"
            emissive="#f59e0b"
            emissiveIntensity={1.6}
          />
        </mesh>
        <pointLight position={[0, 0.2, 2.0]} intensity={2.5} color="#fbbf24" distance={10} />
      </group>
    </group>
  );
}

export function DaylightCityScene() {
  const towers = useMemo(
    () => [
      { pos: [-7, 2.5, -56], size: [3, 9, 3], color: '#38bdf8' },
      { pos: [-2.8, 3.2, -60], size: [2.8, 10.5, 2.8], color: '#60a5fa' },
      { pos: [3.2, 2.8, -58], size: [3.2, 9.6, 3.2], color: '#93c5fd' },
      { pos: [7.5, 3.5, -62], size: [3, 11, 3], color: '#bae6fd' },
    ],
    []
  );

  return (
    <group>
      <mesh position={[0, -2, -58]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[50, 30]} />
        <meshStandardMaterial color="#1e3a5f" roughness={0.8} />
      </mesh>
      {towers.map((t, i) => (
        <mesh key={i} position={t.pos}>
          <boxGeometry args={t.size} />
          <meshStandardMaterial color={t.color} roughness={0.4} metalness={0.2} />
        </mesh>
      ))}
    </group>
  );
}
