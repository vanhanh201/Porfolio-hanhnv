'use client';

import React, { useRef, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, Sphere, Float } from '@react-three/drei';
import * as THREE from 'three';

const AnimatedSphere = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  const lightRef = useRef<THREE.PointLight>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.4;
      meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.6;
      
      const { x, y } = state.mouse;
      meshRef.current.position.x = THREE.MathUtils.lerp(meshRef.current.position.x, x * 2, 0.1);
      meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, y * 2, 0.1);

      if (lightRef.current) {
        lightRef.current.position.set(x * 5, y * 5, 5);
      }
    }
  });

  return (
    <Float speed={5} rotationIntensity={2} floatIntensity={3}>
      <pointLight ref={lightRef} distance={10} intensity={10} color="#3B82F6" />
      <Sphere args={[1, 128, 128]} scale={3}>
        <MeshDistortMaterial
          color="#1E40AF"
          attach="material"
          distort={0.7}
          speed={5}
          roughness={0}
          metalness={1}
          emissive="#1E3A8A"
          emissiveIntensity={0.2}
        />
      </Sphere>
      <Sphere args={[1.01, 32, 32]} scale={3}>
        <meshStandardMaterial color="#60A5FA" wireframe opacity={0.3} transparent />
      </Sphere>
    </Float>
  );
};

export const HeroScene = () => {
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="absolute inset-0 -z-10 h-full w-full flex items-center justify-center">
      {/* CSS 3D Glow Fallback */}
      <div className="absolute w-[300px] h-[300px] bg-blue-600/20 blur-[80px] rounded-full animate-pulse"></div>
      <div className="absolute w-[200px] h-[200px] border-2 border-blue-500/30 rounded-full animate-spin-slow"></div>
      
      <Canvas camera={{ position: [0, 0, 5], fov: 75 }} dpr={[1, 2]}>
        <ambientLight intensity={0.5} />
        <pointLight position={[-10, -10, -10]} intensity={2} color="#F97171" />
        <AnimatedSphere />
      </Canvas>
    </div>
  );
};
