import React from 'react';

const KEY_ROWS = [
  [-0.14, -0.07, 0, 0.07, 0.14],
  [-0.12, -0.05, 0.02, 0.09, 0.16],
  [-0.1, -0.03, 0.04, 0.11],
];

export default function TypewriterModel({ position = [1.15, 0.82, 0.05] }) {
  return (
    <group position={position}>
      {/* Main Vintage Red Casing */}
      <mesh position={[0, 0.06, -0.02]}>
        <boxGeometry args={[0.48, 0.11, 0.34]} />
        <meshStandardMaterial color="#991b1b" roughness={0.38} metalness={0.35} />
      </mesh>
      {/* Sloped Front Keyboard Deck */}
      <mesh position={[0, 0.035, 0.14]} rotation={[0.25, 0, 0]}>
        <boxGeometry args={[0.46, 0.05, 0.18]} />
        <meshStandardMaterial color="#7f1d1d" roughness={0.42} metalness={0.3} />
      </mesh>

      {/* Mechanical Keys */}
      {KEY_ROWS.map((row, rIdx) =>
        row.map((kx, kIdx) => (
          <mesh
            key={`${rIdx}-${kIdx}`}
            position={[kx, 0.078 - rIdx * 0.012, 0.09 + rIdx * 0.045]}
          >
            <cylinderGeometry args={[0.018, 0.018, 0.018, 12]} />
            <meshStandardMaterial color="#18181b" roughness={0.45} metalness={0.2} />
          </mesh>
        ))
      )}
      {/* Spacebar */}
      <mesh position={[0, 0.042, 0.215]}>
        <boxGeometry args={[0.22, 0.018, 0.028]} />
        <meshStandardMaterial color="#18181b" roughness={0.45} metalness={0.2} />
      </mesh>

      {/* Carriage & Platen Roller */}
      <mesh position={[0, 0.145, -0.1]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.034, 0.034, 0.44, 16]} />
        <meshStandardMaterial color="#09090b" roughness={0.7} metalness={0.1} />
      </mesh>
      {/* Side Knobs */}
      <mesh position={[-0.25, 0.145, -0.1]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.026, 0.026, 0.03, 12]} />
        <meshStandardMaterial color="#94a3b8" roughness={0.3} metalness={0.8} />
      </mesh>
      <mesh position={[0.25, 0.145, -0.1]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.026, 0.026, 0.03, 12]} />
        <meshStandardMaterial color="#94a3b8" roughness={0.3} metalness={0.8} />
      </mesh>

      {/* Paper Sheet */}
      <group position={[0, 0.24, -0.11]} rotation={[-0.18, 0, 0]}>
        <mesh>
          <planeGeometry args={[0.26, 0.24]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.9} side={2} />
        </mesh>
        {/* Subtle typed-line bars on the physical paper */}
        {[0.06, 0.03, 0, -0.03].map((ly, idx) => (
          <mesh key={idx} position={[-0.01, ly, 0.002]}>
            <planeGeometry args={[0.18 - idx * 0.02, 0.008]} />
            <meshBasicMaterial color="#334155" />
          </mesh>
        ))}
      </group>
    </group>
  );
}
