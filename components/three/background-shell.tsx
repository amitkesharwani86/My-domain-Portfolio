"use client";

import dynamic from "next/dynamic";

const ParticlesCanvas = dynamic(
  () => import("@/components/three/particles-canvas").then((mod) => mod.ParticlesCanvas),
  { ssr: false }
);

export function BackgroundShell() {
  return <ParticlesCanvas />;
}
