"use client";

import dynamic from "next/dynamic";

const ThreeHero = dynamic(() => import("./ThreeCanvas").then((mod) => mod.ThreeHero), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-transparent" aria-hidden="true" />
  ),
});

export function Hero3D({ className = "" }: { className?: string }) {
  return <ThreeHero className={className} />;
}