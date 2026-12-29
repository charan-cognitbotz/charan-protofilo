import React from 'react';

export default function TrophyModel({ position = [0.4, 0.03, 0] }) {
  return (
    <group position={position}>
      {/* Stepped dark slate base */}
      <mesh position={[0, 0.03, 0]}>
        <boxGeometry args={[0.2, 0.06, 0.2]} />
        <meshStandardMaterial color="#0f172a" roughness={0.45} metalness={0.3} />
      </mesh>
      <mesh position={[0, 0.075, 0]}>
        <boxGeometry args={[0.15, 0.03, 0.15]} />
        <meshStandardMaterial color="#1e293b" roughness={0.4} metalness={0.45} />
      </mesh>
      {/* Metallic stem */}
      <mesh position={[0, 0.14, 0]}>
        <cylinderGeometry args={[0.022, 0.035, 0.1, 16]} />
        <meshStandardMaterial color="#d97706" metalness={0.85} roughness={0.22} />
      </mesh>
      {/* Sculpted cup bowl */}
      <mesh position={[0, 0.24, 0]}>
        <cylinderGeometry args={[0.095, 0.04, 0.13, 20]} />
        <meshStandardMaterial color="#f59e0b" metalness={0.88} roughness={0.2} />
      </mesh>
      {/* Rim */}
      <mesh position={[0, 0.305, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.095, 0.008, 10, 24]} />
        <meshStandardMaterial color="#fbbf24" metalness={0.9} roughness={0.18} />
      </mesh>
      {/* Dual handles */}
      <mesh position={[-0.095, 0.245, 0]} rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[0.04, 0.007, 8, 16, Math.PI]} />
        <meshStandardMaterial color="#d97706" metalness={0.85} roughness={0.22} />
      </mesh>
      <mesh position={[0.095, 0.245, 0]} rotation={[0, 0, -Math.PI / 2]}>
        <torusGeometry args={[0.04, 0.007, 8, 16, Math.PI]} />
        <meshStandardMaterial color="#d97706" metalness={0.85} roughness={0.22} />
      </mesh>
    </group>
  );
}
