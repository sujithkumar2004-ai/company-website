import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer, Sparkles, Stars } from '@react-three/drei';
import * as THREE from 'three';

interface StudioExperienceProps {
  scrollProgressRef: React.MutableRefObject<number>;
}

interface FloatingModule {
  id: string;
  basePos: [number, number, number];
  baseRot: [number, number, number];
  size: [number, number, number];
  shape: 'box' | 'cylinder' | 'sphere' | 'octahedron';
  color: string;
  kind: 'code-screen' | 'analytics-screen' | 'phone-screen' | 'cobalt' | 'glass' | 'aluminum';
  helixAngle: number;
  helixRadius: number;
  helixY: number;
  wreathAngle: number;
  wreathRadius: number;
}

function makeTexture(width: number, height: number) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d')!;
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return { canvas, ctx, texture };
}

const CODE_LINES = [
  { text: 'import { Nexova3D } from "@chennai/studio";', color: '#7dd3fc' },
  { text: 'const site = buildWebsite({ pages: 5, seo: true });', color: '#e2e8f0' },
  { text: 'await whatsapp.connect("+91-94443-67345");', color: '#86efac' },
  { text: 'const db = supabase.from("orders").realtime();', color: '#fde047' },
  { text: 'n8n.workflow("auto-followup", { active: true });', color: '#c4b5fd' },
  { text: 'deploy.edge("chennai-in", { uptime: "99.9%" });', color: '#38bdf8' },
  { text: 'export default function GrowthEngine() {', color: '#93c5fd' },
  { text: '  return <Interactive3D speed="instant" />;', color: '#f8fafc' },
  { text: '}', color: '#93c5fd' },
];

/**
 * Floating 3D Tech & Coding Sculpture (No House Walls):
 * - Ultrawide live-typing code monitor, floating 3D smartphone, live n8n analytics tablet,
 *   sleek keyboard, and orbiting cobalt-blue (#2e3bff) & amber-gold (#e0aa10) geometric rings/nodes.
 * - Smooth 4-stage scroll choreography:
 *   Hero cluster -> Vertical 3D helix stream -> Kinetic isometric orbit -> Perimeter wreath.
 */
function TechSculptureRig({ scrollProgressRef }: StudioExperienceProps) {
  const rootRef = useRef<THREE.Group>(null);
  const ringGroupRef = useRef<THREE.Group>(null);
  const moduleRefs = useRef<(THREE.Mesh | null)[]>([]);
  const smoothScroll = useRef(0);
  const lastDraw = useRef(0);

  const codeScreen = useMemo(() => makeTexture(512, 320), []);
  const analyticsScreen = useMemo(() => makeTexture(384, 256), []);
  const phoneScreen = useMemo(() => makeTexture(256, 480), []);
  const pulseLeftRef = useRef<THREE.Mesh>(null);
  const pulseRightRef = useRef<THREE.Mesh>(null);
  const shockwaveRefs = useRef<(THREE.Mesh | null)[]>([]);
  const burstRef = useRef(0);
  const shockProgressRef = useRef(2);

  // Trigger an amazing 3D radial burst + glowing shockwave ring on click or touch in the hero!
  useEffect(() => {
    const triggerBurst = () => {
      if (scrollProgressRef.current < 0.22) {
        burstRef.current = 1.0;
        shockProgressRef.current = 0.0;
      }
    };
    window.addEventListener('pointerdown', triggerBurst, { passive: true });
    return () => window.removeEventListener('pointerdown', triggerBurst);
  }, [scrollProgressRef]);

  // Curved fiber-optic connection arcs linking Tablet -> Monitor -> Smartphone
  const { leftArcGeo, rightArcGeo, leftCurve, rightCurve } = useMemo(() => {
    const lCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.35, 0.18, 0.28),
      new THREE.Vector3(-0.95, 0.55, 0.12),
      new THREE.Vector3(-0.55, 0.25, 0.02),
    ]);
    const rCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.55, 0.25, 0.02),
      new THREE.Vector3(1.12, 0.58, 0.22),
      new THREE.Vector3(1.52, 0.16, 0.42),
    ]);
    return {
      leftCurve: lCurve,
      rightCurve: rCurve,
      leftArcGeo: new THREE.TubeGeometry(lCurve, 32, 0.012, 8, false),
      rightArcGeo: new THREE.TubeGeometry(rCurve, 32, 0.012, 8, false),
    };
  }, []);

  const modules = useMemo<FloatingModule[]>(() => {
    const aluminumLight = '#f1f5f9';
    const aluminumMid = '#cbd5e1';
    const cobalt = '#2e3bff';
    const skyGlass = '#bfdbfe';

    const items: Omit<
      FloatingModule,
      'helixAngle' | 'helixRadius' | 'helixY' | 'wreathAngle' | 'wreathRadius'
    >[] = [
      // Centerpiece Brushed-Aluminum Ultrawide Display (live code screen)
      { id: 'main-monitor', basePos: [0, 0.25, 0], baseRot: [0, 0, 0], size: [2.45, 1.42, 0.08], shape: 'box', color: '#0b1020', kind: 'code-screen' },
      { id: 'monitor-stand', basePos: [0, -0.68, -0.05], baseRot: [0, 0, 0], size: [0.22, 0.52, 0.06], shape: 'box', color: aluminumMid, kind: 'aluminum' },
      { id: 'monitor-base', basePos: [0, -0.94, 0.05], baseRot: [0, 0, 0], size: [0.95, 0.05, 0.42], shape: 'box', color: aluminumLight, kind: 'aluminum' },

      // Floating 3D Smartphone on Right (WhatsApp & Mobile App UI)
      { id: 'mobile-phone', basePos: [1.85, 0.12, 0.48], baseRot: [0.06, -0.36, -0.04], size: [0.68, 1.32, 0.07], shape: 'box', color: '#0b1020', kind: 'phone-screen' },

      // Floating 3D Analytics / Automation Tablet on Left (Live n8n waveform)
      { id: 'analytics-tablet', basePos: [-1.92, 0.18, 0.35], baseRot: [0.05, 0.34, 0.03], size: [1.18, 0.82, 0.06], shape: 'box', color: '#0b1020', kind: 'analytics-screen' },

      // Sleek Brushed-Aluminum Keyboard & Trackpad
      { id: 'keyboard', basePos: [-0.12, -0.82, 0.85], baseRot: [0.18, 0, 0], size: [1.28, 0.045, 0.44], shape: 'box', color: aluminumLight, kind: 'aluminum' },
      { id: 'trackpad', basePos: [0.85, -0.82, 0.85], baseRot: [0.18, 0, 0], size: [0.36, 0.035, 0.38], shape: 'box', color: aluminumMid, kind: 'aluminum' },

      // Frosted Sky-Glass & Cobalt Graphic-Design Accents (zero yellow!)
      { id: 'node-cobalt-1', basePos: [-1.45, 1.15, -0.35], baseRot: [0.4, 0.6, 0], size: [0.24, 0.24, 0.24], shape: 'octahedron', color: cobalt, kind: 'cobalt' },
      { id: 'node-cobalt-2', basePos: [1.55, -0.78, -0.25], baseRot: [0.2, 0.8, 0], size: [0.22, 0.22, 0.22], shape: 'sphere', color: cobalt, kind: 'cobalt' },
      { id: 'node-glass-1', basePos: [1.45, 1.05, 0.25], baseRot: [0.3, 0.5, 0], size: [0.28, 0.28, 0.28], shape: 'sphere', color: skyGlass, kind: 'glass' },
      { id: 'node-glass-2', basePos: [-1.52, -0.72, 0.45], baseRot: [0.5, 0.2, 0], size: [0.26, 0.26, 0.26], shape: 'octahedron', color: skyGlass, kind: 'glass' },
      { id: 'node-glass-3', basePos: [-0.65, 1.32, -0.45], baseRot: [0.2, 0.4, 0], size: [0.24, 0.24, 0.24], shape: 'sphere', color: '#ffffff', kind: 'glass' },

      // Brushed Silver Minimalist Sculptural Blocks
      { id: 'alum-1', basePos: [-2.45, -0.45, -0.55], baseRot: [0.2, 0.4, 0.1], size: [0.3, 0.3, 0.3], shape: 'box', color: aluminumLight, kind: 'aluminum' },
      { id: 'alum-2', basePos: [2.45, 0.55, -0.45], baseRot: [0.3, -0.3, 0.2], size: [0.26, 0.26, 0.26], shape: 'box', color: aluminumMid, kind: 'aluminum' },
      { id: 'alum-3', basePos: [-0.95, -1.05, -0.65], baseRot: [0, 0, 0], size: [0.26, 0.26, 0.26], shape: 'sphere', color: aluminumLight, kind: 'aluminum' },
      { id: 'alum-4', basePos: [0.75, -1.02, -0.75], baseRot: [0.4, 0.2, 0], size: [0.32, 0.1, 0.32], shape: 'cylinder', color: aluminumMid, kind: 'aluminum' },
    ];

    return items.map((item, idx) => {
      const ratio = idx / items.length;
      return {
        ...item,
        helixAngle: ratio * Math.PI * 4.2,
        helixRadius: 1.65 + (idx % 3) * 0.45,
        helixY: (ratio - 0.5) * 4.6,
        wreathAngle: ratio * Math.PI * 2,
        wreathRadius: 2.95 + (idx % 3) * 0.35,
      };
    });
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;

    // Live-animated screens (~15 fps)
    if (t - lastDraw.current > 0.065) {
      lastDraw.current = t;

      // 1. Main Ultrawide Monitor — Live VS Code Editor
      const cCtx = codeScreen.ctx;
      cCtx.fillStyle = '#0b1020';
      cCtx.fillRect(0, 0, 512, 320);
      cCtx.fillStyle = '#151c32';
      cCtx.fillRect(0, 0, 512, 30);
      ['#f87171', '#fbbf24', '#4ade80'].forEach((c, i) => {
        cCtx.fillStyle = c;
        cCtx.beginPath();
        cCtx.arc(18 + i * 16, 15, 4.5, 0, Math.PI * 2);
        cCtx.fill();
      });
      cCtx.fillStyle = '#94a3b8';
      cCtx.font = '600 12px monospace';
      cCtx.fillText('nexova-studio.tsx — Live Build', 74, 19);

      // Always keep at least 5 lines visible so the screen looks rich and alive immediately
      let remaining = 185 + (Math.floor(t * 26) % 210);
      cCtx.font = '500 14.5px monospace';
      CODE_LINES.forEach((line, idx) => {
        const y = 56 + idx * 27;
        cCtx.fillStyle = '#475569';
        cCtx.fillText(String(idx + 1).padStart(2, '0'), 14, y);
        const visibleLen = Math.max(0, Math.min(line.text.length, remaining));
        remaining -= line.text.length + 4;
        cCtx.fillStyle = line.color;
        cCtx.fillText(line.text.slice(0, visibleLen), 44, y);
        if (visibleLen > 0 && visibleLen < line.text.length && Math.floor(t * 4) % 2 === 0) {
          const w = cCtx.measureText(line.text.slice(0, visibleLen)).width;
          cCtx.fillStyle = '#38bdf8';
          cCtx.fillRect(46 + w, y - 13, 8, 16);
        }
      });
      cCtx.fillStyle = '#2e3bff';
      cCtx.fillRect(0, 296, 512, 24);
      cCtx.fillStyle = '#ffffff';
      cCtx.font = '600 11px monospace';
      cCtx.fillText('● CHENNAI EDGE   REACT + THREE.JS   WHATSAPP API READY', 14, 312);
      codeScreen.texture.needsUpdate = true;

      // 2. Left Tablet — Live n8n Automation Waveform & Telemetry
      const aCtx = analyticsScreen.ctx;
      aCtx.fillStyle = '#0b1020';
      aCtx.fillRect(0, 0, 384, 256);
      aCtx.fillStyle = '#151c32';
      aCtx.fillRect(0, 0, 384, 28);
      aCtx.fillStyle = '#7dd3fc';
      aCtx.font = '600 11px monospace';
      aCtx.fillText('N8N AUTOMATION • LIVE FLOW', 12, 18);

      aCtx.strokeStyle = '#38bdf8';
      aCtx.lineWidth = 3;
      aCtx.beginPath();
      for (let x = 16; x <= 368; x += 6) {
        const y = 110 + Math.sin(x * 0.035 + t * 3.2) * 30 + Math.cos(x * 0.08 - t * 2) * 14;
        if (x === 16) aCtx.moveTo(x, y);
        else aCtx.lineTo(x, y);
      }
      aCtx.stroke();

      for (let i = 0; i < 8; i++) {
        const h = 24 + Math.abs(Math.sin(t * 2.4 + i * 0.7)) * 46;
        aCtx.fillStyle = i % 2 === 0 ? '#2e3bff' : '#38bdf8';
        aCtx.fillRect(24 + i * 44, 234 - h, 26, h);
      }
      analyticsScreen.texture.needsUpdate = true;

      // 3. Right Smartphone — Live WhatsApp & Mobile App UI
      const pCtx = phoneScreen.ctx;
      pCtx.fillStyle = '#0f172a';
      pCtx.fillRect(0, 0, 256, 480);
      pCtx.fillStyle = '#2e3bff';
      pCtx.fillRect(0, 0, 256, 74);
      pCtx.fillStyle = '#ffffff';
      pCtx.font = '700 18px sans-serif';
      pCtx.fillText('NEXOVA APP', 20, 46);

      // Animated notification bubbles
      const pulse = Math.sin(t * 2.5) * 4;
      pCtx.fillStyle = '#1e293b';
      pCtx.beginPath();
      pCtx.roundRect(18, 98 + pulse, 220, 74, 14);
      pCtx.fill();
      pCtx.fillStyle = '#4ade80';
      pCtx.font = '700 13px monospace';
      pCtx.fillText('● WHATSAPP LEAD', 32, 126 + pulse);
      pCtx.fillStyle = '#e2e8f0';
      pCtx.font = '500 13px sans-serif';
      pCtx.fillText('Auto-replied in 1.2s', 32, 152 + pulse);

      pCtx.fillStyle = '#1e293b';
      pCtx.beginPath();
      pCtx.roundRect(18, 192 - pulse * 0.6, 220, 82, 14);
      pCtx.fill();
      pCtx.fillStyle = '#fde047';
      pCtx.font = '700 13px monospace';
      pCtx.fillText('★ ORDER CONFIRMED', 32, 222 - pulse * 0.6);
      pCtx.fillStyle = '#ffffff';
      pCtx.font = '700 22px sans-serif';
      pCtx.fillText('₹19,999', 32, 254 - pulse * 0.6);

      // Bottom animated progress bars
      for (let i = 0; i < 3; i++) {
        const barW = 90 + Math.abs(Math.sin(t * 1.8 + i)) * 110;
        pCtx.fillStyle = '#1e293b';
        pCtx.fillRect(20, 315 + i * 42, 216, 16);
        pCtx.fillStyle = i === 1 ? '#e0aa10' : '#2e3bff';
        pCtx.fillRect(20, 315 + i * 42, barW, 16);
      }
      phoneScreen.texture.needsUpdate = true;
    }

    // Smoothly damp scroll progress (0 -> 1)
    smoothScroll.current = THREE.MathUtils.lerp(
      smoothScroll.current,
      scrollProgressRef.current,
      Math.min(1, delta * 5.5)
    );
    const s = smoothScroll.current;

    const heroToHelix = THREE.MathUtils.smoothstep(s, 0.08, 0.28);
    const helixToDark = THREE.MathUtils.smoothstep(s, 0.52, 0.68);
    const darkToWreath = THREE.MathUtils.smoothstep(s, 0.82, 0.95);

    // Smoothly decay interactive touch/click break-and-join burst & animate 1 clean ripple circle
    burstRef.current = THREE.MathUtils.lerp(burstRef.current, 0, Math.min(1, delta * 2.4));
    if (shockProgressRef.current < 1.0) {
      shockProgressRef.current = Math.min(1.0, shockProgressRef.current + delta * 1.15);
    }
    shockwaveRefs.current.forEach((mesh) => {
      if (!mesh) return;
      const p = shockProgressRef.current;
      const mat = mesh.material as THREE.MeshBasicMaterial;
      if (p <= 0 || p >= 1) {
        mat.opacity = 0;
        return;
      }
      const scale = 0.35 + p * 7.8;
      mesh.scale.setScalar(scale);
      mat.opacity = (1 - p) * 0.7;
    });

    if (rootRef.current) {
      const mouseX = state.pointer.x * 0.28;
      const mouseY = state.pointer.y * 0.16;
      const baseRotY = 0.14 + Math.sin(t * 0.35) * 0.05 + heroToHelix * 0.45 + helixToDark * 0.5 - darkToWreath * 0.35;
      const baseRotX = 0.06 - heroToHelix * 0.06 + helixToDark * 0.12 - darkToWreath * 0.1;

      rootRef.current.rotation.y = THREE.MathUtils.lerp(rootRef.current.rotation.y, baseRotY + mouseX, 0.08);
      rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, baseRotX - mouseY, 0.08);

      // Big full-screen 3D sculpture: sits cleanly right below the top text on mobile (no awkward gap!), shifted right on desktop!
      const viewportW = state.size.width;
      const baseScale = viewportW < 480 ? 0.68 : viewportW < 768 ? 0.84 : viewportW < 1024 ? 1.15 : 1.38;
      const targetX = viewportW >= 1024 ? 1.15 * (1 - heroToHelix) : 0;
      const mobileHeroY = viewportW < 768 ? -0.58 * (1 - heroToHelix) : -0.05;
      const targetY = mobileHeroY + heroToHelix * 0.14;
      const targetScale = baseScale - heroToHelix * 0.28 + burstRef.current * 0.08;
      rootRef.current.position.x = THREE.MathUtils.lerp(rootRef.current.position.x, targetX, 0.06);
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, targetY, 0.06);
      rootRef.current.scale.setScalar(THREE.MathUtils.lerp(rootRef.current.scale.x, targetScale, 0.1));
    }

    if (ringGroupRef.current) {
      ringGroupRef.current.rotation.z = t * 0.22 + burstRef.current * 1.1;
      ringGroupRef.current.rotation.y = Math.sin(t * 0.25) * 0.25 + burstRef.current * 0.6;
      const ringScale = Math.max(0.01, 1 - heroToHelix * 0.28 + darkToWreath * 0.42 + burstRef.current * 0.18);
      ringGroupRef.current.scale.setScalar(ringScale);
    }

    // Animate glowing data pulses zipping between Tablet <-> Monitor <-> Smartphone
    if (pulseLeftRef.current) {
      const u = (t * 0.55) % 1;
      pulseLeftRef.current.position.copy(leftCurve.getPointAt(u));
      pulseLeftRef.current.visible = heroToHelix < 0.35;
    }
    if (pulseRightRef.current) {
      const u = (t * 0.55 + 0.5) % 1;
      pulseRightRef.current.position.copy(rightCurve.getPointAt(u));
      pulseRightRef.current.visible = heroToHelix < 0.35;
    }

    modules.forEach((m, idx) => {
      const mesh = moduleRefs.current[idx];
      if (!mesh) return;

      // Gentle ambient float + dramatic break-apart & reassemble animation for EVERY piece (including the computer!)
      const floatY = Math.sin(t * 1.4 + idx * 0.7) * (1 - heroToHelix) * 0.06;
      const b = burstRef.current;
      const scatterAngle = idx * 1.37;
      const scatterX = Math.cos(scatterAngle) * b * 1.45;
      const scatterY = Math.sin(scatterAngle * 1.2) * b * 1.15;
      const scatterZ = Math.sin(idx * 2.1) * b * 1.35;
      const heroPos = new THREE.Vector3(
        m.basePos[0] + scatterX,
        m.basePos[1] + floatY + scatterY,
        m.basePos[2] + scatterZ
      );

      const hAngle = m.helixAngle + t * 0.28 + s * 6.5;
      const helixPos = new THREE.Vector3(
        Math.cos(hAngle) * m.helixRadius + 0.3,
        m.helixY + Math.sin(t * 0.6 + idx) * 0.18,
        Math.sin(hAngle) * m.helixRadius * 0.75
      );

      const dAngle = m.wreathAngle + t * 0.38;
      const dRad = m.kind === 'cobalt' || m.kind === 'glass' ? 1.85 : 2.35;
      const darkPos = new THREE.Vector3(
        Math.cos(dAngle) * dRad,
        (m.kind === 'glass' ? 0.35 : -0.25) + Math.sin(t * 1.1 + idx) * 0.24,
        Math.sin(dAngle) * dRad * 0.8
      );

      const wAngle = m.wreathAngle + t * 0.14;
      const wreathPos = new THREE.Vector3(
        Math.cos(wAngle) * (m.wreathRadius * 1.18),
        Math.sin(wAngle) * (m.wreathRadius * 0.68),
        Math.sin(wAngle * 2) * 0.45 - 0.5
      );

      const pos = heroPos
        .clone()
        .lerp(helixPos, heroToHelix)
        .lerp(darkPos, helixToDark)
        .lerp(wreathPos, darkToWreath);

      mesh.position.copy(pos);

      const tumble = heroToHelix * 0.85;
      const breakSpin = burstRef.current * 1.8;
      mesh.rotation.set(
        m.baseRot[0] + tumble * Math.sin(t * 0.45 + idx) * 0.7 + breakSpin * Math.sin(idx * 1.9),
        m.baseRot[1] + tumble * (t * 0.32 + idx * 0.4) + breakSpin * Math.cos(idx * 1.4),
        m.baseRot[2] + tumble * Math.cos(t * 0.35 + idx) * 0.45 + breakSpin * Math.sin(idx * 2.3)
      );
    });
  });

  return (
    <group ref={rootRef} position={[0, 0.18, 0]}>
      {/* Animated Solar-System Orbital Rings cleanly BEHIND the devices (zero top clipping) */}
      <group ref={ringGroupRef} position={[0, -0.05, -1.15]}>
        <mesh rotation={[Math.PI / 2.2, 0.12, 0]}>
          <torusGeometry args={[2.35, 0.014, 16, 96]} />
          <meshBasicMaterial color="#2e3bff" transparent opacity={0.48} />
        </mesh>
        {/* Orbiting cobalt planet on outer ring */}
        <mesh position={[2.35, 0, 0]}>
          <sphereGeometry args={[0.09, 20, 20]} />
          <meshBasicMaterial color="#60a5fa" />
        </mesh>
        <mesh position={[-2.35, 0.18, 0]}>
          <sphereGeometry args={[0.055, 16, 16]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>

        <mesh rotation={[-Math.PI / 3.4, -0.25, 0.32]}>
          <torusGeometry args={[1.98, 0.01, 16, 96]} />
          <meshBasicMaterial color="#38bdf8" transparent opacity={0.45} />
        </mesh>
        {/* Orbiting cyan moon on inner ring */}
        <mesh position={[0, 1.98, 0]}>
          <sphereGeometry args={[0.075, 20, 20]} />
          <meshBasicMaterial color="#7dd3fc" />
        </mesh>
        <mesh position={[1.4, -1.4, 0]}>
          <sphereGeometry args={[0.048, 16, 16]} />
          <meshBasicMaterial color="#a5b4fc" />
        </mesh>
      </group>

      {/* Interactive Touch/Click Single Full-Screen Ripple Border Circle */}
      <mesh
        ref={(el) => {
          shockwaveRefs.current[0] = el;
        }}
        position={[0, 0.15, -0.35]}
      >
        <ringGeometry args={[0.985, 1.0, 96]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0} side={THREE.DoubleSide} />
      </mesh>

      {/* Luminous Fiber-Optic Connection Arcs & Traveling Data Pulses */}
      <mesh geometry={leftArcGeo}>
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.42} />
      </mesh>
      <mesh geometry={rightArcGeo}>
        <meshBasicMaterial color="#6366f1" transparent opacity={0.48} />
      </mesh>
      <mesh ref={pulseLeftRef}>
        <sphereGeometry args={[0.048, 14, 14]} />
        <meshBasicMaterial color="#7dd3fc" />
      </mesh>
      <mesh ref={pulseRightRef}>
        <sphereGeometry args={[0.048, 14, 14]} />
        <meshBasicMaterial color="#a5b4fc" />
      </mesh>

      {/* Floating 3D Monitors, Phone, Tablet & Graphic-Design Nodes */}
      {modules.map((m, idx) => (
        <mesh
          key={m.id}
          ref={(el) => {
            moduleRefs.current[idx] = el;
          }}
          castShadow
          receiveShadow
        >
          {m.shape === 'box' && <boxGeometry args={m.size} />}
          {m.shape === 'cylinder' && <cylinderGeometry args={[m.size[0] * 0.5, m.size[0] * 0.5, m.size[1], 24]} />}
          {m.shape === 'sphere' && <sphereGeometry args={[m.size[0] * 0.65, 24, 24]} />}
          {m.shape === 'octahedron' && <octahedronGeometry args={[m.size[0] * 0.75, 0]} />}

          {m.kind === 'code-screen' ? (
            <meshStandardMaterial
              map={codeScreen.texture}
              emissive="#1e3a8a"
              emissiveMap={codeScreen.texture}
              emissiveIntensity={0.65}
              roughness={0.18}
              metalness={0.2}
            />
          ) : m.kind === 'analytics-screen' ? (
            <meshStandardMaterial
              map={analyticsScreen.texture}
              emissive="#1e3a8a"
              emissiveMap={analyticsScreen.texture}
              emissiveIntensity={0.65}
              roughness={0.18}
              metalness={0.2}
            />
          ) : m.kind === 'phone-screen' ? (
            <meshStandardMaterial
              map={phoneScreen.texture}
              emissive="#1e3a8a"
              emissiveMap={phoneScreen.texture}
              emissiveIntensity={0.65}
              roughness={0.18}
              metalness={0.2}
            />
          ) : m.kind === 'glass' ? (
            <meshPhysicalMaterial
              color={m.color}
              roughness={0.08}
              metalness={0.1}
              transmission={0.75}
              thickness={0.6}
              clearcoat={1}
            />
          ) : (
            <meshPhysicalMaterial
              color={m.color}
              roughness={m.kind === 'aluminum' ? 0.22 : 0.18}
              metalness={m.kind === 'aluminum' ? 0.82 : 0.35}
              clearcoat={1}
              clearcoatRoughness={0.12}
            />
          )}
        </mesh>
      ))}
    </group>
  );
}

export function StudioExperience({ scrollProgressRef }: StudioExperienceProps) {
  return (
    <div className="pointer-events-none fixed inset-0 z-10">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [0, 0.15, 8.4], fov: 35 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={1.15} color="#f8fafc" />
        <directionalLight position={[-4, 7, 5]} intensity={2.0} color="#ffffff" castShadow />
        <directionalLight position={[5, 3, -3]} intensity={1.1} color="#c7d2fe" />
        <pointLight position={[-2.8, 1.5, 3.2]} intensity={1.6} color="#38bdf8" />
        <pointLight position={[2.8, -1.2, 3.5]} intensity={1.4} color="#6366f1" />

        <Environment resolution={256}>
          <Lightformer form="rect" intensity={1.8} position={[-4, 5, 4]} scale={[8, 6, 1]} color="#ffffff" />
          <Lightformer form="rect" intensity={1.2} position={[5, 2, -2]} scale={[6, 6, 1]} color="#dbeafe" />
        </Environment>

        <TechSculptureRig scrollProgressRef={scrollProgressRef} />

        <ContactShadows
          position={[0, -1.35, 0]}
          opacity={0.22}
          scale={11}
          blur={2.6}
          far={4}
          color="#1e293b"
        />

        <Stars
          radius={28}
          depth={40}
          count={900}
          factor={2.6}
          saturation={0.2}
          fade
          speed={1.2}
        />

        <Sparkles
          count={45}
          scale={[9, 5.2, 4]}
          size={1.6}
          speed={0.4}
          opacity={0.55}
          color="#93c5fd"
        />
      </Canvas>
    </div>
  );
}
