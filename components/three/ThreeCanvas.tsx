"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense, useRef, useEffect, useState, useMemo } from "react";
import * as THREE from "three";
import { ScrollTrigger } from "@/lib/animation";

interface ThreeCanvasProps {
  children: React.ReactNode;
  className?: string;
  fallback?: React.ReactNode;
  camera?: { position: [number, number, number]; fov: number };
  gl?: { antialias: boolean; alpha: boolean; preserveDrawingBuffer: boolean };
  shadows?: boolean;
  dpr?: [number, number];
}

export function ThreeCanvas({
  children,
  className = "",
  fallback = null,
  camera = { position: [0, 0, 5], fov: 50 },
  gl = { antialias: true, alpha: true, preserveDrawingBuffer: false },
  shadows = false,
  dpr = [1, 2],
}: ThreeCanvasProps) {
  return (
    <div className={className} style={{ width: "100%", height: "100%" }}>
      <Suspense fallback={fallback}>
        <Canvas
          camera={camera}
          gl={gl}
          shadows={shadows}
          dpr={dpr}
        >
          {children}
        </Canvas>
      </Suspense>
    </div>
  );
}

// Generate particle data once using useMemo to avoid Math.random in render
function generateParticleData(count: number, spread: number) {
  const positions = new Float32Array(count * 3);
  const sizes = new Float32Array(count);
  const colors = new Float32Array(count * 3);

  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * spread;
    positions[i * 3 + 1] = (Math.random() - 0.5) * spread;
    positions[i * 3 + 2] = (Math.random() - 0.5) * spread;
    sizes[i] = Math.random() * 0.08 + 0.02;
    const t = i / count;
    const color = new THREE.Color();
    color.setHSL(0.52 + t * 0.05, 0.7, 0.4 + t * 0.2);
    colors[i * 3] = color.r;
    colors[i * 3 + 1] = color.g;
    colors[i * 3 + 2] = color.b;
  }

  return { positions, sizes, colors };
}

function generateAccentParticleData(count: number, spread: number) {
  const positions = new Float32Array(count * 3);
  const sizes = new Float32Array(count);

  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * spread;
    positions[i * 3 + 1] = (Math.random() - 0.5) * spread;
    positions[i * 3 + 2] = (Math.random() - 0.5) * spread;
    sizes[i] = Math.random() * 0.04 + 0.01;
  }

  return { positions, sizes };
}

interface ThreeHeroSceneProps {
  scrollProgress: number;
  prefersReducedMotion: boolean;
}

export function ThreeHeroScene({ scrollProgress, prefersReducedMotion }: ThreeHeroSceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const particlesRef = useRef<THREE.Points>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  // Stable particle data generated once
  const particleData = useMemo(() => generateParticleData(800, 6), []);
  const accentParticleData = useMemo(() => generateAccentParticleData(400, 8), []);

  useEffect(() => {
    if (prefersReducedMotion || !groupRef.current) return;

    const group = groupRef.current;
    const particles = particlesRef.current;
    const ring = ringRef.current;

    // Animate based on scroll progress (0 to 1)
    const animate = () => {
      if (!group || !particles || !ring) return;

      // Subtle rotation based on scroll
      group.rotation.y = scrollProgress * Math.PI * 0.5;
      group.rotation.x = scrollProgress * Math.PI * 0.1;

      // Particle rotation
      particles.rotation.y = scrollProgress * Math.PI * 0.3;
      particles.rotation.x = scrollProgress * Math.PI * 0.05;

      // Ring pulse
      const pulse = 1 + Math.sin(scrollProgress * Math.PI * 4) * 0.05;
      ring.scale.setScalar(pulse);
    };

    animate();
  }, [scrollProgress, prefersReducedMotion]);

  if (prefersReducedMotion) {
    return (
      <group ref={groupRef}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={1} />
        {/* Static fallback: simple geometric representation */}
        <mesh position={[0, 0, 0]}>
          <torusGeometry args={[1.2, 0.15, 16, 32]} />
          <meshStandardMaterial
            color="#048BA8"
            metalness={0.3}
            roughness={0.4}
            transparent
            opacity={0.6}
          />
        </mesh>
        <mesh position={[0, 0, 0]}>
          <sphereGeometry args={[0.8, 24, 24]} />
          <meshStandardMaterial
            color="#6FC3D4"
            metalness={0.1}
            roughness={0.8}
            transparent
            opacity={0.4}
          />
        </mesh>
      </group>
    );
  }

  return (
    <group ref={groupRef}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 5, 5]} intensity={1} />
      <directionalLight position={[-5, 3, -5]} intensity={0.5} />

      {/* Central data sphere */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.8, 32, 32]} />
        <meshStandardMaterial
          color="#048BA8"
          metalness={0.2}
          roughness={0.6}
          transparent
          opacity={0.35}
        />
      </mesh>

      {/* Outer ring - represents data flow */}
      <mesh ref={ringRef} position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.4, 0.08, 12, 48]} />
        <meshStandardMaterial
          color="#6FC3D4"
          metalness={0.4}
          roughness={0.3}
          transparent
          opacity={0.5}
        />
      </mesh>

      {/* Second ring - perpendicular */}
      <mesh position={[0, 0, 0]} rotation={[0, -Math.PI / 2, 0]}>
        <torusGeometry args={[1.7, 0.05, 8, 32]} />
        <meshStandardMaterial
          color="#048BA8"
          metalness={0.3}
          roughness={0.5}
          transparent
          opacity={0.3}
        />
      </mesh>

      {/* Particle field - represents data points */}
      <points ref={particlesRef} position={[0, 0, 0]}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particleData.positions, 3]}
          />
          <bufferAttribute
            attach="attributes-size"
            args={[particleData.sizes, 1]}
          />
          <bufferAttribute
            attach="attributes-color"
            args={[particleData.colors, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.06}
          vertexColors
          transparent
          opacity={0.7}
          sizeAttenuation
        />
      </points>

      {/* Accent particles - smaller, faster */}
      <points position={[0, 0, 0]}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[accentParticleData.positions, 3]}
          />
          <bufferAttribute
            attach="attributes-size"
            args={[accentParticleData.sizes, 1]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.04}
          color="#6FC3D4"
          transparent
          opacity={0.4}
          sizeAttenuation
        />
      </points>
    </group>
  );
}

interface ThreeHeroProps {
  className?: string;
}

export function ThreeHero({ className = "" }: ThreeHeroProps) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => {
    if (typeof window !== "undefined") {
      return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    }
    return false;
  });
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);

  // Listen for reduced motion preference changes
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const handler = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    const st = ScrollTrigger.create({
      trigger: document.body,
      start: "top top",
      end: "bottom bottom",
      scrub: 1,
      onUpdate: (self) => {
        setScrollProgress(self.progress);
      },
    });

    scrollTriggerRef.current = st;

    return () => {
      if (scrollTriggerRef.current) {
        scrollTriggerRef.current.kill();
        scrollTriggerRef.current = null;
      }
    };
  }, []);

  return (
    <div className={className} aria-hidden="true" style={{ width: "100%", height: "100%" }}>
      <ThreeCanvas
        fallback={
          <div
            className="absolute inset-0 bg-gradient-to-b from-primary/10 to-transparent"
            aria-hidden="true"
          />
        }
        camera={{ position: [0, 0, 5], fov: 45 }}
        gl={{ antialias: true, alpha: true, preserveDrawingBuffer: false }}
        shadows={false}
        dpr={[1, 2]}
      >
        <ThreeHeroScene
          scrollProgress={scrollProgress}
          prefersReducedMotion={prefersReducedMotion}
        />
      </ThreeCanvas>
    </div>
  );
}