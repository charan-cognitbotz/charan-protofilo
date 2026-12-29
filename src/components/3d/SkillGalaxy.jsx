import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Html, OrbitControls } from '@react-three/drei';
import { SKILL_CATEGORIES } from '../../data';

function SkillTag({ position, text, color, isHovered, onHover, isMobile }) {
  return (
    <group position={position}>
      <mesh
        onPointerOver={() => onHover(text)}
        onPointerOut={() => onHover(null)}
        onClick={(e) => {
          e.stopPropagation();
          onHover(isHovered ? null : text);
        }}
      >
        <sphereGeometry args={[isMobile ? 0.07 : 0.08, 12, 12]} />
        <meshBasicMaterial color={isHovered ? '#22D3EE' : color} />
      </mesh>
      <Html distanceFactor={isMobile ? 10 : 12} center position={[0, 0.2, 0]}>
        <button
          type="button"
          onMouseEnter={() => onHover(text)}
          onMouseLeave={() => onHover(null)}
          onClick={() => onHover(isHovered ? null : text)}
          className={`px-1.5 sm:px-2 py-0.5 sm:py-1 rounded-md text-[10px] sm:text-xs font-mono font-bold whitespace-nowrap cursor-pointer transition-all duration-300 ${
            isHovered
              ? 'bg-cyan-accent text-obsidian scale-110 sm:scale-125 shadow-[0_0_15px_#22D3EE] z-30'
              : 'bg-obsidian-surface/85 text-textColor-primary border border-white/10 hover:border-violet-accent hover:text-white'
          }`}
        >
          {text}
        </button>
      </Html>
    </group>
  );
}

function OrbitingSkills({ hoveredSkill, setHoveredSkill }) {
  const groupRef = useRef();
  const { size } = useThree();
  const isMobile = size.width < 640;
  const sphereRadius = isMobile ? 2.35 : 3.2;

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

      const x = Math.cos(theta) * radius * sphereRadius;
      const z = Math.sin(theta) * radius * sphereRadius;
      const py = y * sphereRadius;

      return {
        ...item,
        position: [x, py, z],
      };
    });
  }, [allSkills, sphereRadius]);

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
          isMobile={isMobile}
        />
      ))}
    </group>
  );
}

export default function SkillGalaxy({ hoveredSkill, setHoveredSkill }) {
  return (
    <div className="w-full h-[330px] sm:h-[440px] lg:h-[480px] relative pointer-events-auto select-none touch-pan-y">
      <div className="absolute top-2 right-2 text-[10px] font-mono text-cyan-accent/80 bg-white/5 px-2.5 py-1 rounded-md border border-white/10 z-10 pointer-events-none">
        DRAG TO ROTATE GALAXY
      </div>
      <Canvas
        camera={{ position: [0, 0, 8], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={1} />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />
        <OrbitingSkills
          hoveredSkill={hoveredSkill}
          setHoveredSkill={setHoveredSkill}
        />
      </Canvas>
    </div>
  );
}
