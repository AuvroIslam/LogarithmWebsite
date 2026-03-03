"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

// Individual geometry shape component
function GeometryShape({
  position,
  rotation,
  geometry,
  scale = 1,
  floatSpeed = 1,
  floatRotation = 1,
}: {
  position: [number, number, number];
  rotation: [number, number, number];
  geometry: THREE.BufferGeometry;
  scale?: number;
  floatSpeed?: number;
  floatRotation?: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.1 * floatRotation;
      meshRef.current.rotation.y += delta * 0.15 * floatRotation;
    }
  });

  return (
    <Float
      speed={floatSpeed}
      rotationIntensity={floatRotation}
      floatIntensity={floatSpeed * 2}
    >
      <mesh ref={meshRef} position={position} rotation={rotation} scale={scale}>
        <primitive object={geometry} attach="geometry" />
        <meshBasicMaterial
          color="#ffffff" // White color for wireframe in dark theme
          wireframe={true}
          transparent={true}
          opacity={0.06} // Very subtle
          side={THREE.DoubleSide}
        />
      </mesh>
    </Float>
  );
}

// Main scene with multiple geometries
function Scene() {
  const geometries = useMemo(() => {
    return [
      new THREE.IcosahedronGeometry(1.5, 0),
      new THREE.CapsuleGeometry(0.8, 1.5, 4, 8),
      new THREE.TorusGeometry(1.2, 0.4, 8, 16),
      new THREE.OctahedronGeometry(1.2, 0),
      new THREE.SphereGeometry(1.4, 8, 8),
      new THREE.TetrahedronGeometry(1.4, 0),
    ];
  }, []);

  return (
    <>
      <GeometryShape
        position={[-5, 3, -10]}
        rotation={[0.5, 0.2, 0]}
        geometry={geometries[0]} // Icosahedron
        scale={1.2}
        floatSpeed={1.5}
        floatRotation={1.2}
      />
      <GeometryShape
        position={[6, 2, -12]}
        rotation={[-0.2, 0.5, 0.1]}
        geometry={geometries[1]} // Capsule
        scale={1.5}
        floatSpeed={1.2}
        floatRotation={0.8}
      />
      <GeometryShape
        position={[-6, -4, -15]}
        rotation={[1, 0.5, 0.3]}
        geometry={geometries[2]} // Torus
        scale={1.8}
        floatSpeed={1}
        floatRotation={1.5}
      />
      <GeometryShape
        position={[5, -5, -8]}
        rotation={[0.2, -0.4, 0]}
        geometry={geometries[3]} // Octahedron
        scale={1.1}
        floatSpeed={1.8}
        floatRotation={1}
      />
      <GeometryShape
        position={[0, 6, -18]}
        rotation={[0.1, 0.1, 0.1]}
        geometry={geometries[4]} // Sphere
        scale={2}
        floatSpeed={0.8}
        floatRotation={0.5}
      />
      <GeometryShape
        position={[0, -7, -14]}
        rotation={[-0.3, 0.2, 0.4]}
        geometry={geometries[5]} // Tetrahedron
        scale={1.6}
        floatSpeed={1.3}
        floatRotation={1.1}
      />
    </>
  );
}

export function GlobalGeometryBg() {
  return (
    <div className="fixed inset-0 z-[-1] pointer-events-none bg-transparent">
      <Canvas
        camera={{ position: [0, 0, 10], fov: 45 }}
        dpr={[1, 2]} // Optimize for high-dpi screens
        gl={{ antialias: true, alpha: true }}
      >
        <Scene />
      </Canvas>
      {/* Soft dark deep-blue gradient overlay to blend shapes faintly at the edges */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(2,6,23,0.95)_100%)] pointer-events-none"></div>
    </div>
  );
}
