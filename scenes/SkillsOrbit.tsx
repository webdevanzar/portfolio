"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Text } from "@react-three/drei";
import * as THREE from "three";

const skills = [
  { name: "React", color: "#61DAFB", distance: 3.2, speed: 0.4, offset: 0 },
  { name: "Node.js", color: "#68A063", distance: 3.2, speed: 0.35, offset: Math.PI * 0.4 },
  { name: "MongoDB", color: "#4DB33D", distance: 3.2, speed: 0.3, offset: Math.PI * 0.8 },
  { name: "TypeScript", color: "#3178C6", distance: 3.2, speed: 0.45, offset: Math.PI * 1.2 },
  { name: "Next.js", color: "#ffffff", distance: 3.2, speed: 0.38, offset: Math.PI * 1.6 },
];

function CenterSphere() {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.y = clock.getElapsedTime() * 0.2;
  });

  return (
    <group>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[0.8, 1]} />
        <meshStandardMaterial
          color="#F7DF1E"
          emissive="#F7DF1E"
          emissiveIntensity={0.3}
          wireframe
          transparent
          opacity={0.8}
        />
      </mesh>
      <Text
        position={[0, -1.3, 0]}
        fontSize={0.3}
        color="#F7DF1E"
        anchorX="center"
        anchorY="middle"
        font="/fonts/Inter-Bold.woff"
      >
        JavaScript
      </Text>
    </group>
  );
}

function OrbitingSkill({
  name,
  color,
  distance,
  speed,
  offset,
}: {
  name: string;
  color: string;
  distance: number;
  speed: number;
  offset: number;
}) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime() * speed + offset;
    groupRef.current.position.x = Math.cos(t) * distance;
    groupRef.current.position.z = Math.sin(t) * distance;
    groupRef.current.position.y = Math.sin(t * 0.7) * 0.5;
  });

  return (
    <group ref={groupRef}>
      <Float speed={2} floatIntensity={0.3}>
        <mesh>
          <sphereGeometry args={[0.35, 16, 16]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.4}
            transparent
            opacity={0.9}
          />
        </mesh>
        <Text
          position={[0, -0.6, 0]}
          fontSize={0.22}
          color={color}
          anchorX="center"
          anchorY="middle"
        >
          {name}
        </Text>
      </Float>
    </group>
  );
}

function OrbitRing() {
  return (
    <mesh rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[3.2, 0.005, 16, 100]} />
      <meshBasicMaterial color="#00CF67" transparent opacity={0.15} />
    </mesh>
  );
}

export default function SkillsOrbit() {
  return (
    <div className="w-full h-[500px] md:h-[600px]">
      <Canvas
        camera={{ position: [0, 3, 7], fov: 50 }}
        dpr={[1, 1.5]}
        gl={{ antialias: false, alpha: true }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.4} />
        <pointLight position={[5, 5, 5]} intensity={0.6} color="#ffffff" />
        <pointLight position={[-3, -3, 3]} intensity={0.3} color="#00CF67" />

        <CenterSphere />
        <OrbitRing />
        {skills.map((skill) => (
          <OrbitingSkill key={skill.name} {...skill} />
        ))}
      </Canvas>
    </div>
  );
}
