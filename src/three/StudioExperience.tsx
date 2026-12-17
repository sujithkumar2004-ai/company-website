import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, Lightformer, Sparkles, Stars } from '@react-three/drei';
import * as THREE from 'three';

interface StudioExperienceProps {
  scrollProgressRef: React.MutableRefObject<number>;
}

function makeCanvasTexture(width: number, height: number) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return { canvas, ctx, texture };
}

const TERMINAL_LOGS = [
  { prefix: '$', text: ' hencebuilt init --client=growth', color: '#38bdf8' },
  { prefix: '✓', text: ' 3D responsive web built (180ms)', color: '#4ade80' },
  { prefix: '✓', text: ' Mobile app + Supabase synced', color: '#4ade80' },
  { prefix: '⚡', text: ' WhatsApp API & n8n flows active', color: '#facc15' },
  { prefix: '→', text: ' Deploying to hencebuilt.in edge...', color: '#93c5fd' },
  { prefix: '●', text: ' LIVE • 99.98% UPTIME • 24H SHIP', color: '#a5b4fc' },
];

/**
 * Brand-New 3D Design: "The HenceBuilt Engineering Core"
 * - 3-Axis Precision Gyroscopic Rings spinning around a floating 3D Live-Coding Holographic Terminal
 * - 3 Connected Glass Satellites (Web Browser, Mobile App, AI/n8n Neural Core) linked by live data beams
 * - Interactive mouse 3D tilt, click-to-overdrive pulse, and smooth scroll choreography
 */
function EngineeringCoreRig({ scrollProgressRef }: StudioExperienceProps) {
  const rootRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);
  const neuralCoreRef = useRef<THREE.Mesh>(null);
  const shockRef = useRef<THREE.Mesh>(null);
  const pulseRefs = useRef<(THREE.Mesh | null)[]>([]);

  const smoothScroll = useRef(0);
  const overdriveRef = useRef(0);
  const shockP = useRef(1);
  const lastDraw = useRef(0);

  const terminalTex = useMemo(() => makeCanvasTexture(640, 380), []);
  const webCardTex = useMemo(() => makeCanvasTexture(320, 220), []);
  const appCardTex = useMemo(() => makeCanvasTexture(220, 380), []);

  // Live fiber-optic curves linking Center Terminal to the 3 Satellites
  const { beamGeos, curves } = useMemo(() => {
    const c1 = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.75, 0.2, 0.1),
      new THREE.Vector3(-1.35, 0.95, 0.25),
      new THREE.Vector3(-1.85, 1.15, 0.15),
    ]);
    const c2 = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.75, 0.2, 0.1),
      new THREE.Vector3(1.42, 0.85, 0.3),
      new THREE.Vector3(1.92, 0.92, 0.25),
    ]);
    const c3 = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.45, -0.45, 0.2),
      new THREE.Vector3(1.15, -0.95, 0.45),
      new THREE.Vector3(1.58, -1.08, 0.35),
    ]);
    return {
      curves: [c1, c2, c3],
      beamGeos: [c1, c2, c3].map((c) => new THREE.TubeGeometry(c, 32, 0.011, 8, false)),
    };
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

    // 1. Live-animated Terminal, Web & App textures (~14 fps)
    if (t - lastDraw.current > 0.07) {
      lastDraw.current = t;

      // Center Live Holographic Terminal
      const ctx = terminalTex.ctx;
      ctx.fillStyle = '#050816';
      ctx.fillRect(0, 0, 640, 380);

      // Subtle glowing top header bar — Warm Copper & Champagne Gold
      const barGrad = ctx.createLinearGradient(0, 0, 640, 0);
      barGrad.addColorStop(0, '#9a3412');
      barGrad.addColorStop(0.5, '#c2410c');
      barGrad.addColorStop(1, '#d97706');
      ctx.fillStyle = barGrad;
      ctx.fillRect(0, 0, 640, 36);

      ctx.fillStyle = '#ffffff';
      ctx.font = '700 13px monospace';
      ctx.fillText('HENCEBUILT // LIVE ENGINEERING CORE v2.6', 18, 23);

      // Live typing terminal output
      let charsLeft = 110 + (Math.floor(t * 28) % 210);
      ctx.font = '500 16px monospace';
      TERMINAL_LOGS.forEach((line, idx) => {
        const y = 76 + idx * 42;
        ctx.fillStyle = line.color;
        const full = line.prefix + line.text;
        const vis = Math.max(0, Math.min(full.length, charsLeft));
        charsLeft -= full.length + 6;
        ctx.fillText(full.slice(0, vis), 22, y);
        if (vis > 0 && vis < full.length && Math.floor(t * 5) % 2 === 0) {
          const w = ctx.measureText(full.slice(0, vis)).width;
          ctx.fillStyle = '#38bdf8';
          ctx.fillRect(24 + w, y - 14, 9, 18);
        }
      });

      // Live bottom telemetry waveform
      ctx.strokeStyle = '#fbbf24';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      for (let x = 22; x <= 618; x += 8) {
        const y = 342 + Math.sin(x * 0.03 + t * 4) * 14 + Math.cos(x * 0.07 - t * 2.5) * 6;
        if (x === 22) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      terminalTex.texture.needsUpdate = true;

      // Top-Left Web Browser Satellite
      const wCtx = webCardTex.ctx;
      wCtx.fillStyle = '#140c09';
      wCtx.fillRect(0, 0, 320, 220);
      wCtx.fillStyle = '#291811';
      wCtx.fillRect(0, 0, 320, 26);
      wCtx.fillStyle = '#fde6c4';
      wCtx.font = '700 11px monospace';
      wCtx.fillText('WEB • hencebuilt.in', 14, 17);
      for (let i = 0; i < 4; i++) {
        const bw = 90 + Math.abs(Math.sin(t * 1.6 + i)) * 160;
        wCtx.fillStyle = i === 0 ? '#ea580c' : '#f59e0b';
        wCtx.fillRect(18, 48 + i * 38, bw, 18);
      }
      webCardTex.texture.needsUpdate = true;

      // Top-Right Mobile App Satellite
      const aCtx = appCardTex.ctx;
      aCtx.fillStyle = '#140c09';
      aCtx.fillRect(0, 0, 220, 380);
      aCtx.fillStyle = '#c2410c';
      aCtx.fillRect(0, 0, 220, 58);
      aCtx.fillStyle = '#ffffff';
      aCtx.font = '700 15px monospace';
      aCtx.fillText('MOBILE APP', 18, 36);
      for (let i = 0; i < 3; i++) {
        const shift = Math.sin(t * 2 + i) * 3;
        aCtx.fillStyle = '#261710';
        aCtx.fillRect(16, 84 + i * 86 + shift, 188, 66);
        aCtx.fillStyle = i === 0 ? '#fde6c4' : '#f59e0b';
        aCtx.fillRect(28, 102 + i * 86 + shift, 74, 8);
        aCtx.fillStyle = '#fef3c7';
        aCtx.fillRect(28, 122 + i * 86 + shift, 140, 8);
      }
      appCardTex.texture.needsUpdate = true;
    }

    // 2. Smooth scroll, overdrive pulse & gyroscope spin
    smoothScroll.current = THREE.MathUtils.lerp(
      smoothScroll.current,
      scrollProgressRef.current,
      Math.min(1, delta * 5)
    );
    const s = smoothScroll.current;

    overdriveRef.current = THREE.MathUtils.lerp(overdriveRef.current, 0, Math.min(1, delta * 2.5));
    const boost = 1 + overdriveRef.current * 4.5;

    if (shockP.current < 1) {
      shockP.current = Math.min(1, shockP.current + delta * 1.2);
    }
    if (shockRef.current) {
      const p = shockP.current;
      shockRef.current.scale.setScalar(0.4 + p * 6.8);
      const mat = shockRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = p < 1 ? (1 - p) * 0.65 : 0;
    }

    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * 0.35 * boost;
      ring1Ref.current.rotation.x = Math.PI / 2.3 + Math.sin(t * 0.4) * 0.15;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y -= delta * 0.42 * boost;
      ring2Ref.current.rotation.z = Math.cos(t * 0.35) * 0.2;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.x += delta * 0.28 * boost;
      ring3Ref.current.rotation.y += delta * 0.22 * boost;
    }
    if (neuralCoreRef.current) {
      neuralCoreRef.current.rotation.x = t * 0.8;
      neuralCoreRef.current.rotation.y = t * 1.1;
    }

    // Traveling glowing data pulses along the 3 fiber-optic beams
    pulseRefs.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const u = (t * 0.65 + idx * 0.33) % 1;
      mesh.position.copy(curves[idx].getPointAt(u));
    });

    // Responsive framing (desktop shifted right beside left hero text; mobile cleanly below top text)
    if (rootRef.current) {
      const vw = state.size.width;
      const isMobile = vw < 768;
      const baseScale = vw < 480 ? 0.58 : vw < 768 ? 0.74 : vw < 1024 ? 0.92 : 1.12;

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
      {/* 3-Axis Precision Gyroscopic Orbital Rings — Warm Copper & Champagne Gold */}
      <mesh ref={ring1Ref} position={[0, 0.05, -0.35]}>
        <torusGeometry args={[2.35, 0.016, 16, 96]} />
        <meshBasicMaterial color="#ea580c" transparent opacity={0.6} />
      </mesh>
      <mesh ref={ring2Ref} position={[0, 0.05, -0.35]}>
        <torusGeometry args={[1.98, 0.012, 16, 96]} />
        <meshBasicMaterial color="#fde6c4" transparent opacity={0.55} />
      </mesh>
      <mesh ref={ring3Ref} position={[0, 0.05, -0.35]}>
        <torusGeometry args={[1.65, 0.009, 16, 96]} />
        <meshBasicMaterial color="#f59e0b" transparent opacity={0.48} />
      </mesh>

      {/* Centerpiece Floating 3D Holographic Live-Coding Terminal */}
      <Float speed={1.8} rotationIntensity={0.08} floatIntensity={0.22}>
        <group position={[0, 0.05, 0.1]}>
          {/* Dark Titanium Outer Chassis */}
          <mesh>
            <boxGeometry args={[2.38, 1.44, 0.07]} />
            <meshPhysicalMaterial
              color="#0f172a"
              roughness={0.2}
              metalness={0.85}
              clearcoat={1}
            />
          </mesh>
          {/* Glowing Live Terminal Screen */}
          <mesh position={[0, 0, 0.04]}>
            <planeGeometry args={[2.28, 1.34]} />
            <meshStandardMaterial
              map={terminalTex.texture}
              emissive="#1e3a8a"
              emissiveMap={terminalTex.texture}
              emissiveIntensity={0.7}
              roughness={0.18}
            />
          </mesh>
          {/* Angled Metallic Keyboard Deck */}
          <mesh position={[0, -0.84, 0.42]} rotation={[0.32, 0, 0]}>
            <boxGeometry args={[2.2, 0.05, 0.85]} />
            <meshPhysicalMaterial color="#1e293b" roughness={0.25} metalness={0.8} clearcoat={0.8} />
          </mesh>
        </group>
      </Float>

      {/* Satellite 1 (Top-Left): Floating Web Browser Card */}
      <Float speed={2.2} rotationIntensity={0.12} floatIntensity={0.3}>
        <mesh position={[-1.92, 1.15, 0.12]} rotation={[0.06, 0.32, 0.04]}>
          <boxGeometry args={[1.05, 0.72, 0.05]} />
          <meshStandardMaterial
            map={webCardTex.texture}
            emissive="#1d4ed8"
            emissiveMap={webCardTex.texture}
            emissiveIntensity={0.6}
            roughness={0.2}
          />
        </mesh>
      </Float>

      {/* Satellite 2 (Top-Right): Floating Mobile App Glass Slab */}
      <Float speed={2.4} rotationIntensity={0.12} floatIntensity={0.32}>
        <mesh position={[1.95, 0.92, 0.22]} rotation={[0.05, -0.34, -0.04]}>
          <boxGeometry args={[0.64, 1.12, 0.05]} />
          <meshStandardMaterial
            map={appCardTex.texture}
            emissive="#1d4ed8"
            emissiveMap={appCardTex.texture}
            emissiveIntensity={0.6}
            roughness={0.2}
          />
        </mesh>
      </Float>

      {/* Satellite 3 (Bottom-Right): Glowing Copper-Gold Neural Automation Core */}
      <Float speed={2.6} rotationIntensity={0.4} floatIntensity={0.35}>
        <group position={[1.6, -1.08, 0.35]}>
          <mesh ref={neuralCoreRef}>
            <octahedronGeometry args={[0.32, 0]} />
            <meshPhysicalMaterial
              color="#f59e0b"
              emissive="#c2410c"
              emissiveIntensity={1.1}
              roughness={0.1}
              metalness={0.45}
              clearcoat={1}
            />
          </mesh>
          <mesh scale={1.45}>
            <icosahedronGeometry args={[0.32, 1]} />
            <meshBasicMaterial color="#fde6c4" wireframe transparent opacity={0.5} />
          </mesh>
        </group>
      </Float>

      {/* Live Fiber-Optic Connection Beams + Zipping Data Orbs */}
      {beamGeos.map((geo, idx) => (
        <group key={`beam-${idx}`}>
          <mesh geometry={geo}>
            <meshBasicMaterial color={idx === 1 ? '#ea580c' : '#fbbf24'} transparent opacity={0.5} />
          </mesh>
          <mesh
            ref={(el) => {
              pulseRefs.current[idx] = el;
            }}
          >
            <sphereGeometry args={[0.048, 12, 12]} />
            <meshBasicMaterial color="#fef3c7" />
          </mesh>
        </group>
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

        <EngineeringCoreRig scrollProgressRef={scrollProgressRef} />

        <Stars radius={26} depth={38} count={750} factor={2.4} saturation={0.2} fade speed={1.1} />
        <Sparkles count={40} scale={[9, 5.5, 4]} size={1.6} speed={0.4} opacity={0.5} color="#fde6c4" />
      </Canvas>
    </div>
  );
}
