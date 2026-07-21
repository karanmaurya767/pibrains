"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Environment, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

function MedicalCross() {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y =
        Math.sin(state.clock.elapsedTime * 0.3) * 0.3;
      groupRef.current.rotation.x =
        Math.cos(state.clock.elapsedTime * 0.2) * 0.1;
    }
    if (ringRef.current) {
      ringRef.current.rotation.x = state.clock.elapsedTime * 0.4;
      ringRef.current.rotation.z = state.clock.elapsedTime * 0.2;
    }
  });

  // Build the medical cross from 2 box meshes
  const crossMat = useMemo(
    () => (
      <meshStandardMaterial
        color="#0a4d8c"
        roughness={0.25}
        metalness={0.4}
        emissive="#0a4d8c"
        emissiveIntensity={0.15}
      />
    ),
    []
  );

  return (
    <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.6}>
      <group ref={groupRef}>
        {/* Vertical bar */}
        <mesh position={[0, 0, 0]} castShadow>
          <boxGeometry args={[0.8, 2.4, 0.6]} />
          {crossMat}
        </mesh>
        {/* Horizontal bar */}
        <mesh position={[0, 0, 0]} castShadow>
          <boxGeometry args={[2.4, 0.8, 0.6]} />
          {crossMat}
        </mesh>

        {/* Orbiting teal ring */}
        <mesh ref={ringRef}>
          <torusGeometry args={[2.2, 0.04, 16, 100]} />
          <meshStandardMaterial
            color="#14b8a6"
            emissive="#14b8a6"
            emissiveIntensity={0.6}
            roughness={0.2}
          />
        </mesh>

        {/* Orbiting small spheres (molecules) */}
        {[
          [2.2, 0.8, 0.5],
          [-1.8, 1.2, -0.5],
          [1.5, -1.5, 0.8],
          [-2, -0.5, -0.8],
        ].map((pos, i) => (
          <Float
            key={i}
            speed={2 + i * 0.3}
            rotationIntensity={0.5}
            floatIntensity={1}
          >
            <mesh position={pos as [number, number, number]}>
              <sphereGeometry args={[0.12, 24, 24]} />
              <meshStandardMaterial
                color="#2dd4bf"
                emissive="#2dd4bf"
                emissiveIntensity={0.7}
                roughness={0.2}
              />
            </mesh>
          </Float>
        ))}
      </group>
    </Float>
  );
}

function FloatingBlob() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.15;
    }
  });
  return (
    <Float speed={1} rotationIntensity={0.3} floatIntensity={0.5}>
      <mesh ref={ref} position={[2.5, -1.2, -1]} scale={0.5}>
        <icosahedronGeometry args={[1, 4]} />
        <MeshDistortMaterial
          color="#14b8a6"
          attach="material"
          distort={0.4}
          speed={1.5}
          roughness={0.2}
          metalness={0.3}
          opacity={0.6}
          transparent
        />
      </mesh>
    </Float>
  );
}

export function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 50 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 5, 5]} intensity={1.2} castShadow />
      <pointLight position={[-5, 3, -3]} intensity={0.6} color="#14b8a6" />
      <pointLight position={[3, -3, 2]} intensity={0.4} color="#0a4d8c" />

      <MedicalCross />
      <FloatingBlob />

      <Environment preset="city" />
    </Canvas>
  );
}
