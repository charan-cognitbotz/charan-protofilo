import React, { useState } from 'react';

function InteractiveObject({ id, position, onSelect, children }) {
  const [hovered, setHovered] = useState(false);

  return (
    <group
      position={position}
      onClick={(e) => {
        e.stopPropagation();
        onSelect(id);
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = 'auto';
      }}
      scale={hovered ? 1.06 : 1}
    >
      {children}
    </group>
  );
}

export default function WorkspaceRoom({ onSelectSection }) {
  return (
    <group position={[0, 0, -38.5]}>
      {/* Warm Interior Practical Lighting */}
      <pointLight position={[0, 3.2, 1.5]} intensity={2.2} color="#fde68a" distance={14} />
      <pointLight position={[-2.5, 2.2, 0.5]} intensity={1.2} color="#38bdf8" distance={8} />

      {/* Wooden Floor */}
      <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[11, 8]} />
        <meshStandardMaterial color="#5c3a21" roughness={0.8} />
      </mesh>

      {/* Deep-Blue Interior Back & Side Walls */}
      <mesh position={[0, 2.5, -2.5]}>
        <planeGeometry args={[11, 5]} />
        <meshStandardMaterial color="#0f2447" roughness={0.75} />
      </mesh>
      <mesh position={[-5.5, 2.5, 0]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[8, 5]} />
        <meshStandardMaterial color="#0c1d3a" roughness={0.75} />
      </mesh>
      <mesh position={[5.5, 2.5, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[8, 5]} />
        <meshStandardMaterial color="#0c1d3a" roughness={0.75} />
      </mesh>

      {/* Wooden Desk */}
      <group position={[0, 0, 0.2]}>
        <mesh position={[0, 1.1, 0]}>
          <boxGeometry args={[6.4, 0.14, 1.8]} />
          <meshStandardMaterial color="#7c4d2b" roughness={0.6} />
        </mesh>
        {[-2.9, 2.9].map((x) => (
          <mesh key={x} position={[x, 0.55, 0]}>
            <boxGeometry args={[0.16, 1.1, 1.5]} />
            <meshStandardMaterial color="#4a2e19" roughness={0.7} />
          </mesh>
        ))}
      </group>

      {/* Desk Chair */}
      <group position={[0, 0, 1.6]}>
        <mesh position={[0, 0.75, 0]}>
          <boxGeometry args={[0.9, 0.12, 0.9]} />
          <meshStandardMaterial color="#1e293b" />
        </mesh>
        <mesh position={[0, 1.3, 0.4]}>
          <boxGeometry args={[0.9, 1.0, 0.12]} />
          <meshStandardMaterial color="#1e293b" />
        </mesh>
      </group>

      {/* Indoor Plant */}
      <group position={[-4.2, 0, -1.5]}>
        <mesh position={[0, 0.35, 0]}>
          <cylinderGeometry args={[0.32, 0.24, 0.7, 12]} />
          <meshStandardMaterial color="#b45309" roughness={0.8} />
        </mesh>
        <mesh position={[0, 0.95, 0]}>
          <dodecahedronGeometry args={[0.48, 0]} />
          <meshStandardMaterial color="#15803d" roughness={0.7} />
        </mesh>
      </group>

      {/* 1. LOOT — Shelving & Collectibles */}
      <InteractiveObject id="loot" position={[-3.4, 2.1, -2.1]} onSelect={onSelectSection}>
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[1.8, 0.1, 0.5]} />
          <meshStandardMaterial color="#7c4d2b" />
        </mesh>
        <mesh position={[-0.5, 0.28, 0]}>
          <boxGeometry args={[0.25, 0.46, 0.32]} />
          <meshStandardMaterial color="#38bdf8" />
        </mesh>
        <mesh position={[0, 0.24, 0]}>
          <boxGeometry args={[0.22, 0.38, 0.32]} />
          <meshStandardMaterial color="#f59e0b" />
        </mesh>
        <mesh position={[0.45, 0.26, 0]}>
          <boxGeometry args={[0.28, 0.42, 0.32]} />
          <meshStandardMaterial color="#ef4444" />
        </mesh>
      </InteractiveObject>

      {/* 2. PROJECTS — Monitor + Glowing Project Globe */}
      <InteractiveObject id="projects" position={[0.2, 1.2, 0.1]} onSelect={onSelectSection}>
        {/* Monitor Stand & Screen */}
        <mesh position={[0, 0.2, -0.2]}>
          <boxGeometry args={[0.14, 0.4, 0.14]} />
          <meshStandardMaterial color="#334155" />
        </mesh>
        <mesh position={[0, 0.65, -0.2]}>
          <boxGeometry args={[1.6, 0.95, 0.08]} />
          <meshStandardMaterial color="#0f172a" />
        </mesh>
        <mesh position={[0, 0.65, -0.15]}>
          <planeGeometry args={[1.46, 0.82]} />
          <meshStandardMaterial color="#0284c7" emissive="#38bdf8" emissiveIntensity={0.85} />
        </mesh>
        {/* Keyboard */}
        <mesh position={[0, 0.02, 0.35]}>
          <boxGeometry args={[0.9, 0.04, 0.3]} />
          <meshStandardMaterial color="#1e293b" />
        </mesh>
        {/* Glowing Project Globe */}
        <mesh position={[1.15, 0.36, 0.1]}>
          <sphereGeometry args={[0.26, 24, 24]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#0ea5e9"
            emissiveIntensity={1.1}
            wireframe
          />
        </mesh>
      </InteractiveObject>

      {/* 3. BUSINESS — Experience Stack */}
      <InteractiveObject id="business" position={[2.4, 1.22, 0.2]} onSelect={onSelectSection}>
        <mesh position={[0, 0.06, 0]}>
          <boxGeometry args={[0.7, 0.12, 0.52]} />
          <meshStandardMaterial color="#1e3a8a" />
        </mesh>
        <mesh position={[0.04, 0.18, -0.02]}>
          <boxGeometry args={[0.64, 0.1, 0.48]} />
          <meshStandardMaterial color="#3b82f6" />
        </mesh>
      </InteractiveObject>

      {/* 4. AWARDS — Symbolic Achievement Plaques */}
      <InteractiveObject id="awards" position={[3.5, 1.7, -1.9]} onSelect={onSelectSection}>
        {[-0.45, 0, 0.45].map((x, idx) => (
          <mesh key={idx} position={[x, 0, 0]}>
            <boxGeometry args={[0.28, 0.42, 0.08]} />
            <meshStandardMaterial
              color={idx === 0 ? '#facc15' : idx === 1 ? '#38bdf8' : '#fb923c'}
              metalness={0.5}
              roughness={0.3}
            />
          </mesh>
        ))}
      </InteractiveObject>

      {/* 5. CONTACT — Red Typewriter with Paper */}
      <InteractiveObject id="contact" position={[-1.4, 1.2, 0.2]} onSelect={onSelectSection}>
        <mesh position={[0, 0.12, 0]}>
          <boxGeometry args={[0.78, 0.22, 0.62]} />
          <meshStandardMaterial color="#dc2626" roughness={0.35} />
        </mesh>
        {/* White Paper Sheet */}
        <mesh position={[0, 0.34, -0.16]} rotation={[-0.2, 0, 0]}>
          <planeGeometry args={[0.48, 0.38]} />
          <meshStandardMaterial color="#f8fafc" side={2} />
        </mesh>
      </InteractiveObject>

      {/* 6. MEET — Framed Portrait */}
      <InteractiveObject id="meet" position={[0, 2.5, -2.42]} onSelect={onSelectSection}>
        <mesh>
          <boxGeometry args={[1.1, 1.35, 0.08]} />
          <meshStandardMaterial color="#e2e8f0" />
        </mesh>
        <mesh position={[0, 0, 0.05]}>
          <planeGeometry args={[0.92, 1.18]} />
          <meshStandardMaterial color="#1e293b" emissive="#38bdf8" emissiveIntensity={0.2} />
        </mesh>
      </InteractiveObject>
    </group>
  );
}
