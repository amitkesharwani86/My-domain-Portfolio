"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Float, OrbitControls, Sphere, MeshDistortMaterial, Stars } from "@react-three/drei";

export function SceneShell() {
  return (
    <Canvas camera={{ position: [0, 0, 7], fov: 50 }}>
      <Suspense fallback={null}>
        <ambientLight intensity={1.2} />
        <directionalLight position={[3, 3, 2]} intensity={1.8} color="#7fe7ff" />
        <pointLight position={[-3, -2, -2]} intensity={1.5} color="#9b5cff" />
        <Stars radius={80} depth={20} count={1200} factor={4} saturation={0} speed={0.5} />
        <Float speed={2.2} rotationIntensity={1.3} floatIntensity={2}>
          <Sphere args={[1.7, 128, 128]} scale={1.4}>
            <MeshDistortMaterial
              color="#5edbff"
              emissive="#3cbef1"
              emissiveIntensity={1.4}
              distort={0.4}
              speed={2.6}
              roughness={0.08}
              metalness={0.2}
            />
          </Sphere>
        </Float>
        <Float position={[2.1, -1.3, -1.5]} speed={1.9}>
          <mesh rotation={[0.5, 0.8, 0]}>
            <icosahedronGeometry args={[0.6, 0]} />
            <meshStandardMaterial color="#a36bff" emissive="#8b5cf6" emissiveIntensity={1.8} />
          </mesh>
        </Float>
        <Float position={[-2.3, 1.5, -1]} speed={2.6}>
          <mesh rotation={[0.2, 0.5, 0.3]}>
            <torusKnotGeometry args={[0.45, 0.14, 128, 20]} />
            <meshStandardMaterial color="#9ef2ff" emissive="#4cc9ff" emissiveIntensity={1.5} />
          </mesh>
        </Float>
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={1.2} />
      </Suspense>
    </Canvas>
  );
}
