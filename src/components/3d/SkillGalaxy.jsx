import React, { useRef, useMemo, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { SKILL_CATEGORIES } from '../../data';

function SkillTag({ position, text, color, isHovered, onHover }) {
  return (
    <group position={position}>
      <mesh
        onPointerOver={() => onHover(text)}
        onPointerOut={() => onHover(null)}
      >
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshBasicMaterial color={isHovered ? '#22D3EE' : color} />
      </mesh>
      <Html distanceFactor={12} center position={[0, 0.2, 0]}>
        <div
          onMouseEnter={() => onHover(text)}
          onMouseLeave={() => onHover(null)}
          className={`px-2 py-1 rounded-md text-xs font-mono font-bold whitespace-nowrap cursor-pointer transition-all duration-300 ${
            isHovered
              ? 'bg-cyan-accent text-obsidian scale-125 shadow-[0_0_15px_#22D3EE] z-30'
              : 'bg-obsidian-surface/80 text-textColor-primary border border-white/10 hover:border-violet-accent hover:text-white'
          }`}
        >
          {text}
        </div>
      </Html>
    </group>
  );
}

function OrbitingSkills({ hoveredSkill, setHoveredSkill }) {
  const groupRef = useRef();

  // Flatten all skills
  const allSkills = useMemo(() => {
    const list = [];
    SKILL_CATEGORIES.forEach((cat) => {
      cat.skills.forEach((skill) => {
        list.push({ name: skill, color: cat.color, category: cat.category });
      });
    });
    return list;
  }, []);

  // Fibonacci Sphere distribution
  const points = useMemo(() => {
    const count = allSkills.length;
    const phi = Math.PI * (3 - Math.sqrt(5)); // Golden angle

    return allSkills.map((item, i) => {
      const y = 1 - (i / (count - 1)) * 2; // y goes from 1 to -1
      const radius = Math.sqrt(1 - y * y); // radius at y
      const theta = phi * i; // golden angle increment

      const x = Math.cos(theta) * radius * 3.2;
      const z = Math.sin(theta) * radius * 3.2;
      const py = y * 3.2;

      return {
        ...item,
        position: [x, py, z],
      };
    });
  }, [allSkills]);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.0025;
      groupRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.3) * 0.05;
    }
  });

  return (
    <group ref={groupRef}>
      {points.map((pt) => (
        <SkillTag
          key={pt.name}
          position={pt.position}
          text={pt.name}
          color={pt.color}
          isHovered={hoveredSkill === pt.name}
          onHover={setHoveredSkill}
        />
      ))}
    </group>
  );
}

export default function SkillGalaxy({ hoveredSkill, setHoveredSkill }) {
  return (
    <div className="w-full h-[400px] sm:h-[480px] relative pointer-events-auto select-none">
      <div className="absolute top-2 right-2 text-[10px] font-mono text-cyan-accent/80 bg-white/5 px-2.5 py-1 rounded-md border border-white/10 z-10 pointer-events-none">
        DRAG TO ROTATE GALAXY
      </div>
      <Canvas
        camera={{ position: [0, 0, 7.5], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={1} />
        <OrbitControls enableZoom={false} autoRotate={false} />
        <OrbitingSkills
          hoveredSkill={hoveredSkill}
          setHoveredSkill={setHoveredSkill}
        />
      </Canvas>
    </div>
  );
}
