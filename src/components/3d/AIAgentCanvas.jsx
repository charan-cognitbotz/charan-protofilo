import React, { useRef, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function RoboticAgent({ targetMouse, isHovered, clickPulse, reducedMotion, isVisible }) {
  const rootRef = useRef();
  const headRef = useRef();
  const leftEyeRef = useRef();
  const rightEyeRef = useRef();
  const scanRingRef = useRef();

  const currentMouse = useRef({ x: 0, y: 0 });
  const activationProgress = useRef(reducedMotion ? 1 : 0);
  const nodTimer = useRef(0);
  const lastClickId = useRef(0);
  const blinkTimer = useRef(2.6);

  useFrame((state, delta) => {
    if (!isVisible) return;

    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    if (activationProgress.current < 1) {
      activationProgress.current = Math.min(1, activationProgress.current + dt * 1.4);
    }

    if (clickPulse !== lastClickId.current) {
      lastClickId.current = clickPulse;
      nodTimer.current = 0.55;
    }
    if (nodTimer.current > 0) {
      nodTimer.current = Math.max(0, nodTimer.current - dt);
    }
    const nodOffset =
      nodTimer.current > 0 ? Math.sin((nodTimer.current / 0.55) * Math.PI * 2) * 0.16 : 0;

    const lerpFactor = reducedMotion ? 1 : 1 - Math.exp(-8 * dt);
    currentMouse.current.x = THREE.MathUtils.lerp(
      currentMouse.current.x,
      targetMouse.current.x,
      lerpFactor
    );
    currentMouse.current.y = THREE.MathUtils.lerp(
      currentMouse.current.y,
      targetMouse.current.y,
      lerpFactor
    );

    const mx = currentMouse.current.x;
    const my = currentMouse.current.y;

    if (rootRef.current) {
      const floatY = reducedMotion ? 0 : Math.sin(t * 1.7) * 0.05;
      rootRef.current.position.y = floatY - 0.12;
      const s = 0.86 + activationProgress.current * 0.14;
      rootRef.current.scale.setScalar(s);
    }

    if (headRef.current) {
      const targetYaw = mx * 0.36;
      const targetPitch = -my * 0.22 + nodOffset;
      const targetRoll = -mx * 0.06;

      headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, targetYaw, 0.18);
      headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, targetPitch, 0.18);
      headRef.current.rotation.z = THREE.MathUtils.lerp(headRef.current.rotation.z, targetRoll, 0.18);
    }

    let blinkScaleY = 1;
    if (!reducedMotion) {
      blinkTimer.current -= dt;
      if (blinkTimer.current <= 0) {
        if (blinkTimer.current > -0.14) {
          blinkScaleY = 0.12;
        } else {
          blinkTimer.current = 3.1 + (t % 1.5);
        }
      }
    }
    if (nodTimer.current > 0.25) {
      blinkScaleY = 0.35;
    }

    const eyeOffsetX = mx * 0.1;
    const eyeOffsetY = my * 0.07;
    const eyeIntensity =
      (isHovered ? 2.5 : 1.7) * activationProgress.current + (nodTimer.current > 0 ? 0.9 : 0);

    [leftEyeRef.current, rightEyeRef.current].forEach((eye, idx) => {
      if (!eye) return;
      const baseX = idx === 0 ? -0.27 : 0.27;
      eye.position.x = baseX + eyeOffsetX;
      eye.position.y = 0.08 + eyeOffsetY;
      eye.scale.y = THREE.MathUtils.lerp(eye.scale.y, blinkScaleY, 0.45);
      if (eye.material) {
        eye.material.emissiveIntensity = eyeIntensity;
      }
    });

    if (scanRingRef.current) {
      scanRingRef.current.rotation.z = t * (isHovered ? 1.15 : 0.3);
      const targetOpacity = isHovered ? 0.55 : 0.18;
      scanRingRef.current.material.opacity = THREE.MathUtils.lerp(
        scanRingRef.current.material.opacity,
        targetOpacity,
        0.12
      );
    }
  });

  return (
    <group ref={rootRef}>
      {/* Tactical Halo Ring */}
      <mesh ref={scanRingRef} position={[0, 0.1, -0.95]}>
        <ringGeometry args={[1.28, 1.32, 48]} />
        <meshBasicMaterial color="#ff3333" transparent opacity={0.18} side={THREE.DoubleSide} />
      </mesh>

      {/* Shoulder & Collar Silhouette */}
      <mesh position={[0, -0.95, -0.05]}>
        <cylinderGeometry args={[0.72, 1.05, 0.34, 6]} />
        <meshStandardMaterial color="#121216" metalness={0.88} roughness={0.28} />
      </mesh>
      <mesh position={[0, -0.77, 0.15]}>
        <boxGeometry args={[0.74, 0.05, 0.45]} />
        <meshStandardMaterial color="#ff3333" emissive="#ff3333" emissiveIntensity={0.65} />
      </mesh>

      {/* Articulated Neck Piston */}
      <mesh position={[0, -0.62, -0.04]}>
        <cylinderGeometry args={[0.24, 0.3, 0.4, 8]} />
        <meshStandardMaterial color="#1d1d24" metalness={0.9} roughness={0.25} />
      </mesh>

      {/* Articulated Sculpted Head */}
      <group ref={headRef} position={[0, 0.06, 0]}>
        {/* Faceted Cyber Cranium */}
        <mesh position={[0, 0.06, 0]} scale={[1.05, 1.02, 0.96]}>
          <dodecahedronGeometry args={[0.74, 1]} />
          <meshStandardMaterial color="#131318" metalness={0.9} roughness={0.24} />
        </mesh>

        {/* Brow Armor Ridge */}
        <mesh position={[0, 0.36, 0.34]} rotation={[0.18, 0, 0]}>
          <boxGeometry args={[1.04, 0.18, 0.62]} />
          <meshStandardMaterial color="#1e1e26" metalness={0.9} roughness={0.2} />
        </mesh>

        {/* Subtle White Crown Highlight */}
        <mesh position={[0, 0.72, 0.12]}>
          <boxGeometry args={[0.48, 0.025, 0.28]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.8} />
        </mesh>

        {/* Sculpted Jaw / Chin Guard */}
        <mesh position={[0, -0.36, 0.28]} rotation={[-0.2, 0, 0]}>
          <boxGeometry args={[0.78, 0.28, 0.56]} />
          <meshStandardMaterial color="#181820" metalness={0.88} roughness={0.24} />
        </mesh>

        {/* Recessed Dark Obsidian Visor */}
        <mesh position={[0, 0.08, 0.54]}>
          <boxGeometry args={[1.04, 0.48, 0.18]} />
          <meshStandardMaterial color="#050507" metalness={0.95} roughness={0.1} />
        </mesh>

        {/* Visor Rim Accents */}
        <mesh position={[0, 0.33, 0.63]}>
          <boxGeometry args={[1.06, 0.025, 0.04]} />
          <meshBasicMaterial color="#ffffff" transparent opacity={0.75} />
        </mesh>
        <mesh position={[0, -0.17, 0.63]}>
          <boxGeometry args={[0.92, 0.025, 0.04]} />
          <meshStandardMaterial color="#ff3333" emissive="#ff3333" emissiveIntensity={0.95} />
        </mesh>

        {/* Expressive Glowing Digital Eyes */}
        <mesh ref={leftEyeRef} position={[-0.27, 0.08, 0.64]}>
          <boxGeometry args={[0.24, 0.12, 0.04]} />
          <meshStandardMaterial color="#ff4d4d" emissive="#ff3333" emissiveIntensity={1.7} />
        </mesh>
        <mesh ref={rightEyeRef} position={[0.27, 0.08, 0.64]}>
          <boxGeometry args={[0.24, 0.12, 0.04]} />
          <meshStandardMaterial color="#ff4d4d" emissive="#ff3333" emissiveIntensity={1.7} />
        </mesh>

        {/* Side Ear Sensor Pods + Red LEDs */}
        {[-0.68, 0.68].map((xPos, i) => (
          <group key={i} position={[xPos, 0.08, 0.02]}>
            <mesh>
              <cylinderGeometry args={[0.22, 0.22, 0.14, 8]} />
              <meshStandardMaterial color="#1f1f27" metalness={0.88} roughness={0.22} />
            </mesh>
            <mesh position={[xPos < 0 ? -0.04 : 0.04, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.1, 0.1, 0.12, 8]} />
              <meshStandardMaterial
                color="#ff3333"
                emissive="#ff3333"
                emissiveIntensity={isHovered ? 2.2 : 1.2}
              />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

export default function AIAgentCanvas() {
  const containerRef = useRef(null);
  const targetMouse = useRef({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [clickPulse, setClickPulse] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [contextLost, setContextLost] = useState(false);
  const [fallbackTilt, setFallbackTilt] = useState({ x: 0, y: 0 });

  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    const handleMouseMove = (e) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -((e.clientY / window.innerHeight) * 2 - 1);
      targetMouse.current.x = THREE.MathUtils.clamp(nx, -1, 1);
      targetMouse.current.y = THREE.MathUtils.clamp(ny, -1, 1);
      if (contextLost) {
        setFallbackTilt({ x: targetMouse.current.x, y: targetMouse.current.y });
      }
    };

    const handleMouseLeave = () => {
      targetMouse.current.x = 0;
      targetMouse.current.y = 0;
      if (contextLost) {
        setFallbackTilt({ x: 0, y: 0 });
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [contextLost]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleTouchMove = (e) => {
    if (!e.touches?.[0] || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = ((e.touches[0].clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -(((e.touches[0].clientY - rect.top) / rect.height) * 2 - 1);
    targetMouse.current.x = THREE.MathUtils.clamp(nx, -1, 1);
    targetMouse.current.y = THREE.MathUtils.clamp(ny, -1, 1);
  };

  const handleTouchEnd = () => {
    targetMouse.current.x = 0;
    targetMouse.current.y = 0;
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => setClickPulse((p) => p + 1)}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      role="img"
      aria-label="Interactive 3D AI Engineer Agent"
      className="w-full h-full cursor-pointer touch-pan-y select-none"
    >
      <div
        className="w-full h-full flex items-center justify-center"
        style={
          contextLost
            ? {
                transform: `perspective(600px) rotateY(${fallbackTilt.x * 14}deg) rotateX(${
                  fallbackTilt.y * 10
                }deg)`,
                transition: 'transform 0.15s ease-out',
              }
            : undefined
        }
      >
        {contextLost ? (
          <svg
            viewBox="0 0 200 200"
            className="w-44 h-44 text-white"
            fill="none"
            aria-label="Interactive AI Engineer Agent"
          >
            <circle
              cx="100"
              cy="100"
              r="78"
              stroke="#ff3333"
              strokeOpacity={isHovered ? 0.6 : 0.25}
              strokeWidth="1.5"
              strokeDasharray="6 6"
            />
            <polygon
              points="100,32 156,64 156,128 100,156 44,128 44,64"
              stroke="rgba(255,255,255,0.5)"
              strokeWidth="2"
              fill="#121216"
            />
            <rect x="54" y="72" width="92" height="40" fill="#050507" stroke="#ffffff" strokeWidth="1.5" />
            <rect x={68 + fallbackTilt.x * 7} y={86 - fallbackTilt.y * 5} width="22" height="12" fill="#ff3333" />
            <rect x={110 + fallbackTilt.x * 7} y={86 - fallbackTilt.y * 5} width="22" height="12" fill="#ff3333" />
            <line x1="64" y1="126" x2="136" y2="126" stroke="#ff3333" strokeWidth="2" />
          </svg>
        ) : (
          <Canvas
            camera={{ position: [0, 0.02, 3.5], fov: 40 }}
            dpr={[1, 1.5]}
            gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
            onCreated={({ gl }) => {
              gl.domElement.addEventListener('webglcontextlost', (e) => {
                e.preventDefault();
                setContextLost(true);
              });
            }}
          >
            <ambientLight intensity={0.8} />
            <directionalLight position={[3, 4, 4]} intensity={2.0} color="#ffffff" />
            <directionalLight position={[-3, -2, 3]} intensity={1.2} color="#ff3333" />
            <pointLight position={[0, 0.5, 2.5]} intensity={1.3} color="#ffffff" />
            <RoboticAgent
              targetMouse={targetMouse}
              isHovered={isHovered}
              clickPulse={clickPulse}
              reducedMotion={reducedMotion}
              isVisible={isVisible}
            />
          </Canvas>
        )}
      </div>
    </div>
  );
}
