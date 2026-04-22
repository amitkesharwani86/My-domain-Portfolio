"use client";

import { Canvas } from "@react-three/fiber";
import { ParticlesBackground } from "./particles-background";

export function ParticlesCanvas() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 opacity-70">
      <Canvas camera={{ position: [0, 0, 10], fov: 60 }}>
        <ambientLight intensity={0.6} />
        <ParticlesBackground />
      </Canvas>
    </div>
  );
}
