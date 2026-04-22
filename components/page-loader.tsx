"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export function PageLoader() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setHidden(true), 1800);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div
      className={cn(
        "pointer-events-none fixed inset-0 z-[100] flex items-center justify-center bg-[#02030a] transition-all duration-700",
        hidden ? "opacity-0 invisible" : "opacity-100 visible"
      )}
    >
      <div className="relative flex h-40 w-40 items-center justify-center">
        <div className="absolute inset-0 rounded-full border border-cyan-400/30" />
        <div className="absolute inset-4 animate-ping rounded-full border border-cyan-300/50" />
        <div className="absolute inset-10 rounded-full bg-cyan-400/20 blur-2xl" />
        <div className="display-font text-center text-sm uppercase tracking-[0.45em] text-cyan-100">
          Loading
        </div>
      </div>
    </div>
  );
}
