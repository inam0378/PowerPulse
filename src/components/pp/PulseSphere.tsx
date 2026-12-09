"use client";
import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { MeshDistortMaterial } from "@react-three/drei";
import type * as THREE from "three";

function Scene() {
  const ring = useRef<THREE.Mesh>(null);
  const ring2 = useRef<THREE.Mesh>(null);
  const sphere = useRef<THREE.Mesh>(null);
  useFrame((state, dt) => {
    if (ring.current) { ring.current.rotation.z += dt * 0.35; ring.current.rotation.x = 1.15 + Math.sin(state.clock.elapsedTime * 0.4) * 0.08; }
    if (ring2.current) ring2.current.rotation.z -= dt * 0.2;
    if (sphere.current) {
      sphere.current.rotation.y += dt * 0.15;
      sphere.current.position.x = state.pointer.x * 0.25;
      sphere.current.position.y = state.pointer.y * 0.2;
    }
  });
  return (
    <>
      <ambientLight intensity={0.35} />
      <pointLight position={[3, 3, 4]} intensity={45} color="#ff9a3d" />
      <pointLight position={[-4, -2, 3]} intensity={40} color="#3b82f6" />
      <mesh ref={sphere}>
        <icosahedronGeometry args={[1.25, 32]} />
        <MeshDistortMaterial color="#1d4ed8" emissive="#2563eb" emissiveIntensity={0.45} roughness={0.12} metalness={0.55} distort={0.28} speed={1.4} />
      </mesh>
      <mesh ref={ring} rotation={[1.15, 0.2, 0]}>
        <torusGeometry args={[2.2, 0.045, 24, 200]} />
        <meshStandardMaterial color="#ff6b00" emissive="#ff6b00" emissiveIntensity={1.4} toneMapped={false} />
      </mesh>
      <mesh ref={ring2} rotation={[1.35, -0.4, 0]}>
        <torusGeometry args={[2.65, 0.012, 12, 200]} />
        <meshBasicMaterial color="#ff9a3d" transparent opacity={0.5} />
      </mesh>
    </>
  );
}

/** Three.js backdrop for the hero: blue sphere inside a rotating orange ring. Loaded lazily, desktop only. */
export default function PulseSphere({ active = true }: { active?: boolean }) {
  return (
    <Canvas frameloop={active ? "always" : "never"} dpr={[1, 1.5]} camera={{ position: [0, 0, 6.2], fov: 45 }} gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }} aria-hidden="true">
      <Scene />
    </Canvas>
  );
}
