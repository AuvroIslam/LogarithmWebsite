"use client";

import { useRef, useMemo, useCallback, useEffect, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

// ————————————————————————————————————————————————————
// PARTICLE NETWORK — Connected dots + lines that react
// to scroll position and mouse hover. Professional look.
// ————————————————————————————————————————————————————

const PARTICLE_COUNT = 120;
const CONNECTION_DISTANCE = 2.2;
const MOUSE_RADIUS = 3;

function ParticleNetwork() {
  const pointsRef = useRef<THREE.Points>(null);
  const linesRef = useRef<THREE.LineSegments>(null);
  const mouse = useRef(new THREE.Vector2(0, 0));
  const scrollY = useRef(0);
  const { viewport } = useThree();

  // Generate initial particle positions
  const { positions, velocities, basePositions } = useMemo(() => {
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const velocities = new Float32Array(PARTICLE_COUNT * 3);
    const basePositions = new Float32Array(PARTICLE_COUNT * 3);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;
      const x = (Math.random() - 0.5) * 14;
      const y = (Math.random() - 0.5) * 8;
      const z = (Math.random() - 0.5) * 4 - 1;

      positions[i3] = x;
      positions[i3 + 1] = y;
      positions[i3 + 2] = z;

      basePositions[i3] = x;
      basePositions[i3 + 1] = y;
      basePositions[i3 + 2] = z;

      velocities[i3] = (Math.random() - 0.5) * 0.003;
      velocities[i3 + 1] = (Math.random() - 0.5) * 0.003;
      velocities[i3 + 2] = (Math.random() - 0.5) * 0.001;
    }
    return { positions, velocities, basePositions };
  }, []);

  // Line geometry for connections
  const linePositions = useMemo(
    () => new Float32Array(PARTICLE_COUNT * PARTICLE_COUNT * 6),
    [],
  );
  const lineColors = useMemo(
    () => new Float32Array(PARTICLE_COUNT * PARTICLE_COUNT * 6),
    [],
  );

  // Track mouse in normalized device coordinates
  const handlePointerMove = useCallback(
    (e: THREE.Event & { point?: THREE.Vector3 }) => {
      // R3F pointer events give us world coords
    },
    [],
  );

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    const onScroll = () => {
      scrollY.current = window.scrollY;
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useFrame((state, delta) => {
    if (!pointsRef.current || !linesRef.current) return;

    const posArr = pointsRef.current.geometry.attributes.position
      .array as Float32Array;
    const time = state.clock.elapsedTime;

    // Scroll-based rotation offset
    const scrollOffset = scrollY.current * 0.0003;

    // Mouse world position (approximate)
    const mouseWorldX = mouse.current.x * (viewport.width / 2);
    const mouseWorldY = mouse.current.y * (viewport.height / 2);

    // Update particle positions — gentle drift + scroll influence
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;

      // Base oscillation
      posArr[i3] =
        basePositions[i3] +
        Math.sin(time * 0.3 + i * 0.5) * 0.15 +
        velocities[i3] * time * 60;
      posArr[i3 + 1] =
        basePositions[i3 + 1] +
        Math.cos(time * 0.25 + i * 0.3) * 0.12 +
        scrollOffset * (i % 3 === 0 ? 1 : -0.5);
      posArr[i3 + 2] =
        basePositions[i3 + 2] + Math.sin(time * 0.2 + i * 0.7) * 0.08;

      // Mouse repulsion
      const dx = posArr[i3] - mouseWorldX;
      const dy = posArr[i3 + 1] - mouseWorldY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < MOUSE_RADIUS && dist > 0) {
        const force = (1 - dist / MOUSE_RADIUS) * 0.5;
        posArr[i3] += (dx / dist) * force;
        posArr[i3 + 1] += (dy / dist) * force;
      }

      // Wrap around boundaries  
      if (posArr[i3] > 8) posArr[i3] = -8;
      if (posArr[i3] < -8) posArr[i3] = 8;
      if (posArr[i3 + 1] > 5) posArr[i3 + 1] = -5;
      if (posArr[i3 + 1] < -5) posArr[i3 + 1] = 5;
    }

    pointsRef.current.geometry.attributes.position.needsUpdate = true;

    // Update connections
    let lineIdx = 0;
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      for (let j = i + 1; j < PARTICLE_COUNT; j++) {
        const i3 = i * 3;
        const j3 = j * 3;
        const dx = posArr[i3] - posArr[j3];
        const dy = posArr[i3 + 1] - posArr[j3 + 1];
        const dz = posArr[i3 + 2] - posArr[j3 + 2];
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

        if (dist < CONNECTION_DISTANCE) {
          const alpha = 1 - dist / CONNECTION_DISTANCE;
          const idx = lineIdx * 6;

          linePositions[idx] = posArr[i3];
          linePositions[idx + 1] = posArr[i3 + 1];
          linePositions[idx + 2] = posArr[i3 + 2];
          linePositions[idx + 3] = posArr[j3];
          linePositions[idx + 4] = posArr[j3 + 1];
          linePositions[idx + 5] = posArr[j3 + 2];

          // Neon pink color with distance-based opacity
          const c = 0.5 * alpha;
          lineColors[idx] = c * 1.0; // R
          lineColors[idx + 1] = c * 0.0; // G
          lineColors[idx + 2] = c * 0.5; // B
          lineColors[idx + 3] = c * 1.0;
          lineColors[idx + 4] = c * 0.0;
          lineColors[idx + 5] = c * 0.5;

          lineIdx++;
        }
      }
    }

    // Zero out remaining line positions
    for (let i = lineIdx * 6; i < linePositions.length; i++) {
      linePositions[i] = 0;
      lineColors[i] = 0;
    }

    linesRef.current.geometry.attributes.position.needsUpdate = true;
    linesRef.current.geometry.attributes.color.needsUpdate = true;
    linesRef.current.geometry.setDrawRange(0, lineIdx * 2);
  });

  return (
    <group>
      {/* Particles (dots) */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.04}
          color="#00e5ff"
          transparent
          opacity={0.6}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      {/* Connection lines */}
      <lineSegments ref={linesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[linePositions, 3]}
          />
          <bufferAttribute
            attach="attributes-color"
            args={[lineColors, 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial
          vertexColors
          transparent
          opacity={0.35}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>
    </group>
  );
}

export function ParticleFieldCanvas() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="pointer-events-none absolute inset-0 z-[1]" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 60 }}
        dpr={[1, 1.5]}
        gl={{
          antialias: false,
          alpha: true,
          powerPreference: "high-performance",
        }}
        style={{ background: "transparent" }}
      >
        <ParticleNetwork />
      </Canvas>
    </div>
  );
}
