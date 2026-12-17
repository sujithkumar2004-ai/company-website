import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, Lightformer, Sparkles, Stars } from '@react-three/drei';
import * as THREE from 'three';

interface StudioExperienceProps {
  scrollProgressRef: React.MutableRefObject<number>;
}

interface CubeMeta {
  basePos: [number, number, number];
  isCore: boolean;
  isAccent: boolean;
  isGold: boolean;
  phase: number;
}

const ORBIT_CUBES = [
  { pos: [-2.15, 1.15, 0.35] as [number, number, number], size: 0.34, color: '#ea580c', speed: 2.1 },
  { pos: [2.2, 0.95, -0.15] as [number, number, number], size: 0.28, color: '#fde6c4', speed: 2.5 },
  { pos: [1.85, -1.25, 0.45] as [number, number, number], size: 0.38, color: '#1c120d', speed: 1.9 },
  { pos: [-1.85, -1.1, 0.25] as [number, number, number], size: 0.24, color: '#f59e0b', speed: 2.8 },
  { pos: [0.25, 2.05, -0.35] as [number, number, number], size: 0.22, color: '#c2410c', speed: 2.3 },
  { pos: [-0.35, -2.0, -0.2] as [number, number, number], size: 0.26, color: '#fde6c4', speed: 2.0 },
];

/**
 * 3D Kinetic Cube Matrix:
 * - 3x3x3 interlocking matte espresso, terracotta copper & champagne gold cubes that breathe & twist
 * - Glowing molten copper core cube visible inside as the matrix expands
 * - Crisp champagne-gold wireframe outer cage + 3-axis precision orbital rings + 6 floating mini-cubes
 * - Interactive mouse 3D tilt, click-to-overdrive pulse, and responsive Hero / Contact framing
 */
function KineticCubeRig({ scrollProgressRef }: StudioExperienceProps) {
  const rootRef = useRef<THREE.Group>(null);
  const clusterRef = useRef<THREE.Group>(null);
  const cageRef = useRef<THREE.LineSegments>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const shockRef = useRef<THREE.Mesh>(null);
  const cubeRefs = useRef<(THREE.Mesh | null)[]>([]);
  const orbitRefs = useRef<(THREE.Mesh | null)[]>([]);

  const smoothScroll = useRef(0);
  const overdriveRef = useRef(0);
  const shockP = useRef(1);

  // Build 3x3x3 cube grid metadata
  const cubes = useMemo<CubeMeta[]>(() => {
    const list: CubeMeta[] = [];
    const spacing = 0.62;
    let idx = 0;
    for (let x = -1; x <= 1; x++) {
      for (let y = -1; y <= 1; y++) {
        for (let z = -1; z <= 1; z++) {
          const isCore = x === 0 && y === 0 && z === 0;
          const distSum = Math.abs(x) + Math.abs(y) + Math.abs(z);
          list.push({
            basePos: [x * spacing, y * spacing, z * spacing],
            isCore,
            isAccent: !isCore && (idx % 5 === 0 || (distSum === 3 && (x + y + z) % 2 !== 0)),
            isGold: !isCore && distSum === 2 && idx % 3 === 0,
            phase: (x * 0.7 + y * 1.1 + z * 0.9) * 1.15,
          });
          idx++;
        }
      }
    }
    return list;
  }, []);

  const cageEdgesGeo = useMemo(() => {
    const box = new THREE.BoxGeometry(2.35, 2.35, 2.35);
    return new THREE.EdgesGeometry(box);
  }, []);

  useEffect(() => {
    const onPointerDown = () => {
      if (scrollProgressRef.current < 0.26) {
        overdriveRef.current = 1.0;
        shockP.current = 0;
      }
    };
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    return () => window.removeEventListener('pointerdown', onPointerDown);
  }, [scrollProgressRef]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;

    // 1. Smooth scroll & overdrive pulse
    smoothScroll.current = THREE.MathUtils.lerp(
      smoothScroll.current,
      scrollProgressRef.current,
      Math.min(1, delta * 5)
    );
    const s = smoothScroll.current;

    overdriveRef.current = THREE.MathUtils.lerp(overdriveRef.current, 0, Math.min(1, delta * 2.5));
    const boost = 1 + overdriveRef.current * 4.2;

    if (shockP.current < 1) {
      shockP.current = Math.min(1, shockP.current + delta * 1.2);
    }
    if (shockRef.current) {
      const p = shockP.current;
      shockRef.current.scale.setScalar(0.4 + p * 6.8);
      const mat = shockRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = p < 1 ? (1 - p) * 0.65 : 0;
    }

    // 2. Kinetic 3x3x3 Cube breathing & slow architectural rotation
    if (clusterRef.current) {
      clusterRef.current.rotation.y += delta * 0.28 * boost;
      clusterRef.current.rotation.x = 0.42 + Math.sin(t * 0.45) * 0.14;
      clusterRef.current.rotation.z = Math.cos(t * 0.35) * 0.08;
    }

    const globalBreath = 1 + (Math.sin(t * 1.1) * 0.5 + 0.5) * 0.16 + overdriveRef.current * 0.28;
    cubeRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const meta = cubes[i];
      if (meta.isCore) return;
      const localWave = 1 + Math.sin(t * 1.6 + meta.phase) * 0.06;
      const expand = globalBreath * localWave;
      mesh.position.set(
        meta.basePos[0] * expand,
        meta.basePos[1] * expand,
        meta.basePos[2] * expand
      );
      mesh.rotation.x = Math.sin(t * 0.7 + meta.phase) * 0.12;
      mesh.rotation.y = Math.cos(t * 0.6 + meta.phase) * 0.12;
    });

    if (coreRef.current) {
      coreRef.current.rotation.x = t * 0.9;
      coreRef.current.rotation.y = t * 1.2;
      const pulse = 1 + Math.sin(t * 2.6) * 0.12;
      coreRef.current.scale.setScalar(pulse);
    }

    if (cageRef.current) {
      cageRef.current.rotation.y -= delta * 0.18 * boost;
      cageRef.current.rotation.x += delta * 0.11 * boost;
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * 0.32 * boost;
      ring1Ref.current.rotation.x = Math.PI / 2.3 + Math.sin(t * 0.4) * 0.14;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y -= delta * 0.38 * boost;
      ring2Ref.current.rotation.z = Math.cos(t * 0.35) * 0.18;
    }

    orbitRefs.current.forEach((mesh, idx) => {
      if (!mesh) return;
      mesh.rotation.x = t * (0.45 + idx * 0.08);
      mesh.rotation.y = t * (0.55 + idx * 0.06);
    });

    // 3. Responsive framing (desktop shifted right on Hero & Contact; mobile cleanly below top text)
    if (rootRef.current) {
      const vw = state.size.width;
      const isMobile = vw < 768;
      const baseScale = vw < 480 ? 0.62 : vw < 768 ? 0.76 : vw < 1024 ? 0.92 : 1.08;

      const contactPull = THREE.MathUtils.smoothstep(s, 0.62, 0.92);
      const targetX = isMobile ? 0 : 1.15 * (1 - s * 0.95) + contactPull * 1.45;
      const targetY = isMobile ? -0.62 * (1 - s) : -0.05 + s * 0.2 - contactPull * 0.12;
      const targetScale =
        baseScale * (1 - s * 0.18 + contactPull * 0.16) + overdriveRef.current * 0.08;

      rootRef.current.position.x = THREE.MathUtils.lerp(rootRef.current.position.x, targetX, 0.06);
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, targetY, 0.06);
      rootRef.current.scale.setScalar(THREE.MathUtils.lerp(rootRef.current.scale.x, targetScale, 0.08));

      const mouseX = state.pointer.x * 0.26;
      const mouseY = state.pointer.y * 0.14;
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        -0.14 + mouseX + s * 0.75,
        0.06
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        0.08 - mouseY,
        0.06
      );
    }
  });

  return (
    <group ref={rootRef}>
      {/* Precision Gyroscopic Orbital Rings — Warm Copper & Champagne Gold */}
      <mesh ref={ring1Ref} position={[0, 0.05, -0.2]}>
        <torusGeometry args={[2.35, 0.015, 16, 96]} />
        <meshBasicMaterial color="#ea580c" transparent opacity={0.55} />
      </mesh>
      <mesh ref={ring2Ref} position={[0, 0.05, -0.2]}>
        <torusGeometry args={[1.95, 0.011, 16, 96]} />
        <meshBasicMaterial color="#fde6c4" transparent opacity={0.48} />
      </mesh>

      {/* Outer Champagne-Gold Wireframe Cube Cage */}
      <lineSegments ref={cageRef} geometry={cageEdgesGeo} position={[0, 0.05, 0]}>
        <lineBasicMaterial color="#fde6c4" transparent opacity={0.38} />
      </lineSegments>

      {/* Centerpiece 3x3x3 Kinetic Cube Matrix */}
      <Float speed={1.6} rotationIntensity={0.08} floatIntensity={0.22}>
        <group ref={clusterRef} position={[0, 0.05, 0]}>
          {/* Molten Copper-Gold Inner Core Cube */}
          <mesh ref={coreRef}>
            <boxGeometry args={[0.56, 0.56, 0.56]} />
            <meshPhysicalMaterial
              color="#f59e0b"
              emissive="#ea580c"
              emissiveIntensity={1.6}
              roughness={0.12}
              metalness={0.4}
              clearcoat={1}
            />
          </mesh>

          {/* 26 Interlocking Kinetic Cubes */}
          {cubes.map((meta, i) => {
            if (meta.isCore) return null;
            return (
              <mesh
                key={i}
                ref={(el) => {
                  cubeRefs.current[i] = el;
                }}
                position={meta.basePos}
              >
                <boxGeometry args={[0.5, 0.5, 0.5]} />
                {meta.isAccent ? (
                  <meshPhysicalMaterial
                    color="#c2410c"
                    emissive="#9a3412"
                    emissiveIntensity={0.45}
                    roughness={0.18}
                    metalness={0.72}
                    clearcoat={1}
                  />
                ) : meta.isGold ? (
                  <meshPhysicalMaterial
                    color="#f59e0b"
                    emissive="#b45309"
                    emissiveIntensity={0.28}
                    roughness={0.16}
                    metalness={0.82}
                    clearcoat={1}
                  />
                ) : (
                  <meshPhysicalMaterial
                    color="#1b110c"
                    roughness={0.22}
                    metalness={0.85}
                    clearcoat={0.9}
                  />
                )}
              </mesh>
            );
          })}
        </group>
      </Float>

      {/* 6 Floating Orbiting Mini-Cubes */}
      {ORBIT_CUBES.map((item, idx) => (
        <Float key={idx} speed={item.speed} rotationIntensity={0.25} floatIntensity={0.35}>
          <mesh
            ref={(el) => {
              orbitRefs.current[idx] = el;
            }}
            position={item.pos}
          >
            <boxGeometry args={[item.size, item.size, item.size]} />
            <meshPhysicalMaterial
              color={item.color}
              emissive={item.color === '#1c120d' ? '#000000' : item.color}
              emissiveIntensity={item.color === '#1c120d' ? 0 : 0.25}
              roughness={0.18}
              metalness={0.78}
              clearcoat={1}
            />
          </mesh>
        </Float>
      ))}

      {/* Click-to-Overdrive Expanding Shockwave Ring */}
      <mesh ref={shockRef} position={[0, 0.05, -0.3]}>
        <ringGeometry args={[0.985, 1.0, 96]} />
        <meshBasicMaterial color="#fde6c4" transparent opacity={0} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

export function StudioExperience({ scrollProgressRef }: StudioExperienceProps) {
  return (
    <div className="pointer-events-none fixed inset-0 z-10">
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0.15, 7.6], fov: 36 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.95} color="#ffedd5" />
        <directionalLight position={[-5, 7, 5]} intensity={2.0} color="#fff7ed" />
        <pointLight position={[-3, 2, 3]} intensity={1.8} color="#f59e0b" />
        <pointLight position={[3, -2, 3]} intensity={1.8} color="#ea580c" />

        <Environment resolution={256}>
          <Lightformer form="rect" intensity={2.2} position={[-4, 5, 4]} scale={[8, 4, 1]} color="#fde6c4" />
          <Lightformer form="rect" intensity={1.8} position={[5, -3, 3]} scale={[6, 6, 1]} color="#c2410c" />
        </Environment>

        <KineticCubeRig scrollProgressRef={scrollProgressRef} />

        <Stars radius={26} depth={38} count={750} factor={2.4} saturation={0.2} fade speed={1.1} />
        <Sparkles count={40} scale={[9, 5.5, 4]} size={1.6} speed={0.4} opacity={0.5} color="#fde6c4" />
      </Canvas>
    </div>
  );
}
