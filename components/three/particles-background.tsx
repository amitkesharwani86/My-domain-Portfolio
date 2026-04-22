"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

function Particles() {
  const points = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const array = new Float32Array(1800);
    for (let i = 0; i < array.length; i += 3) {
      array[i] = (Math.random() - 0.5) * 24;
      array[i + 1] = (Math.random() - 0.5) * 24;
      array[i + 2] = (Math.random() - 0.5) * 24;
    }
    return array;
  }, []);

  useFrame((_, delta) => {
    if (!points.current) return;
    points.current.rotation.y += delta * 0.05;
    points.current.rotation.x += delta * 0.02;
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial color="#6ddcff" size={0.04} transparent opacity={0.9} />
    </points>
  );
}

export function ParticlesBackground() {
  return <Particles />;
}
