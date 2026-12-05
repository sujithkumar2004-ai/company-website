import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import {
  Float,
  Grid,
  Lightformer,
  OrbitControls,
  Sparkles,
  Environment,
  Text,
  useTexture,
} from '@react-three/drei';
import * as THREE from 'three';
import {
  ShowcaseMode,
  createFrontMonitorTexture,
  createHeaderBannerTexture,
  createLeftKioskTexture,
  createMainBackdropTexture,
  createRightKioskTexture,
} from './screenTextures';

/**
 * Builds a smooth, sculptural 3D ribbon sweeping under the floating tablet
 * and curving up into a dramatic electric-blue-to-cyan crest on the right —
 * directly inspired by the user's reference image.
 */
function buildSculpturalRibbonGeometry(
  curve: THREE.CatmullRomCurve3,
  segments = 160,
  widthFn: (t: number) => number,
  thickness = 0.08
): THREE.BufferGeometry {
  const frames = curve.computeFrenetFrames(segments, false);
  const positions: number[] = [];
  const normals: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  // Create a thin rectangular-ribbon cross section (4 vertices per ring: top-L, top-R, bot-R, bot-L)
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const p = curve.getPointAt(t);
    const w = widthFn(t) * 0.5;
    const h = thickness * 0.5;

    // Blend frenet normal with global up/forward twist for graceful sculptural sweep
    const tangent = frames.tangents[i].clone().normalize();
    const twistAngle = -0.35 + t * 1.15;
    const upRef = new THREE.Vector3(0, 1, 0);
    let side = new THREE.Vector3().crossVectors(tangent, upRef);
    if (side.lengthSq() < 0.001) side = new THREE.Vector3(0, 0, 1);
    side.normalize();
    let up = new THREE.Vector3().crossVectors(side, tangent).normalize();

    const cosT = Math.cos(twistAngle);
    const sinT = Math.sin(twistAngle);
    const rSide = side.clone().multiplyScalar(cosT).add(up.clone().multiplyScalar(sinT));
    const rUp = up.clone().multiplyScalar(cosT).sub(side.clone().multiplyScalar(sinT));

    const corners = [
      p.clone().addScaledVector(rSide, -w).addScaledVector(rUp, h),
      p.clone().addScaledVector(rSide, w).addScaledVector(rUp, h),
      p.clone().addScaledVector(rSide, w).addScaledVector(rUp, -h),
      p.clone().addScaledVector(rSide, -w).addScaledVector(rUp, -h),
    ];

    const cornerNormals = [
      rUp.clone(),
      rUp.clone(),
      rUp.clone().negate(),
      rUp.clone().negate(),
    ];

    for (let c = 0; c < 4; c++) {
      positions.push(corners[c].x, corners[c].y, corners[c].z);
      normals.push(cornerNormals[c].x, cornerNormals[c].y, cornerNormals[c].z);
      uvs.push(t, c === 0 || c === 3 ? 0 : 1);
    }
  }

  for (let i = 0; i < segments; i++) {
    const base = i * 4;
    const next = (i + 1) * 4;
    // Top face (0-1)
    indices.push(base + 0, next + 0, base + 1, base + 1, next + 0, next + 1);
    // Right edge (1-2)
    indices.push(base + 1, next + 1, base + 2, base + 2, next + 1, next + 2);
    // Bottom face (2-3)
    indices.push(base + 2, next + 2, base + 3, base + 3, next + 2, next + 3);
    // Left edge (3-0)
    indices.push(base + 3, next + 3, base + 0, base + 0, next + 3, next + 0);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function SculpturalRibbon() {
  const outerRef = useRef<THREE.Group>(null);

  const { outerGeo, innerGeo } = useMemo(() => {
    const outerCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-2.35, -0.78, 0.55),
      new THREE.Vector3(-1.55, -1.62, 0.72),
      new THREE.Vector3(-0.15, -2.02, 0.42),
      new THREE.Vector3(1.42, -1.52, 0.12),
      new THREE.Vector3(2.38, -0.22, -0.22),
      new THREE.Vector3(2.42, 1.02, -0.1),
      new THREE.Vector3(1.65, 1.15, 0.38),
    ]);

    const innerCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-2.3, -0.68, 0.48),
      new THREE.Vector3(-1.45, -1.48, 0.62),
      new THREE.Vector3(-0.1, -1.84, 0.34),
      new THREE.Vector3(1.32, -1.36, 0.05),
      new THREE.Vector3(2.22, -0.14, -0.28),
      new THREE.Vector3(2.26, 0.94, -0.15),
      new THREE.Vector3(1.62, 1.06, 0.32),
    ]);

    const widthFn = (t: number) => 0.78 + Math.sin(t * Math.PI) * 0.78 + t * 0.28;

    return {
      outerGeo: buildSculpturalRibbonGeometry(outerCurve, 150, widthFn, 0.09),
      innerGeo: buildSculpturalRibbonGeometry(innerCurve, 150, (t) => widthFn(t) * 0.88, 0.045),
    };
  }, []);

  useFrame((state) => {
    if (outerRef.current) {
      outerRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.9) * 0.05;
    }
  });

  return (
    <group ref={outerRef} position={[0.15, -0.12, 0]}>
      {/* Deep royal electric blue outer sculptural ribbon */}
      <mesh geometry={outerGeo} castShadow receiveShadow>
        <meshPhysicalMaterial
          color="#1d4ed8"
          emissive="#1e40af"
          emissiveIntensity={0.48}
          roughness={0.22}
          metalness={0.18}
          clearcoat={1}
          clearcoatRoughness={0.14}
        />
      </mesh>
      {/* Luminous cyan-turquoise inner glow surface */}
      <mesh geometry={innerGeo}>
        <meshPhysicalMaterial
          color="#38bdf8"
          emissive="#22d3ee"
          emissiveIntensity={0.65}
          roughness={0.18}
          metalness={0.1}
          clearcoat={0.8}
        />
      </mesh>
    </group>
  );
}

function FloatingTablet() {
  const tabletGeo = useMemo(() => {
    const shape = new THREE.Shape();
    const w = 3.85;
    const d = 2.05;
    const r = 0.24;
    shape.moveTo(-w / 2 + r, -d / 2);
    shape.lineTo(w / 2 - r, -d / 2);
    shape.quadraticCurveTo(w / 2, -d / 2, w / 2, -d / 2 + r);
    shape.lineTo(w / 2, d / 2 - r);
    shape.quadraticCurveTo(w / 2, d / 2, w / 2 - r, d / 2);
    shape.lineTo(-w / 2 + r, d / 2);
    shape.quadraticCurveTo(-w / 2, d / 2, -w / 2, d / 2 - r);
    shape.lineTo(-w / 2, -d / 2 + r);
    shape.quadraticCurveTo(-w / 2, -d / 2, -w / 2 + r, -d / 2);

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.11,
      bevelEnabled: true,
      bevelThickness: 0.045,
      bevelSize: 0.045,
      bevelSegments: 6,
    });
    geo.rotateX(Math.PI / 2);
    geo.center();
    return geo;
  }, []);

  return (
    <group position={[-0.35, -0.58, 0.12]}>
      {/* Main white architectural slab/tablet */}
      <mesh geometry={tabletGeo} castShadow receiveShadow>
        <meshPhysicalMaterial
          color="#f8fafc"
          roughness={0.16}
          metalness={0.12}
          clearcoat={1}
          clearcoatRoughness={0.08}
        />
      </mesh>
      {/* Subtle reflective glass top screen */}
      <mesh position={[0, 0.095, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[3.48, 1.72]} />
        <meshPhysicalMaterial
          color="#e0f2fe"
          emissive="#0284c7"
          emissiveIntensity={0.22}
          roughness={0.12}
          metalness={0.2}
          transparent
          opacity={0.78}
        />
      </mesh>
      {/* Left holographic projector emitter strip */}
      <mesh position={[-1.58, 0.105, 0.25]}>
        <boxGeometry args={[0.38, 0.028, 0.42]} />
        <meshBasicMaterial color="#67e8f9" />
      </mesh>
      <pointLight position={[-1.55, 0.32, 0.25]} intensity={3.2} distance={3.5} color="#22d3ee" />
    </group>
  );
}

function HologramBeams() {
  const matRef = useRef<THREE.ShaderMaterial>(null);

  const shaderMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      uniforms: {
        uTime: { value: 0 },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform float uTime;
        varying vec2 vUv;
        void main() {
          // Ray fan pattern originating from bottom (vUv.y == 0)
          float rays = 0.55 + 0.45 * sin(vUv.x * 36.0 + uTime * 1.6) * cos(vUv.x * 19.0 - uTime * 0.9);
          float verticalFade = smoothstep(1.0, 0.08, vUv.y) * smoothstep(0.0, 0.08, vUv.y);
          float edgeFade = smoothstep(0.0, 0.22, vUv.x) * smoothstep(1.0, 0.78, vUv.x);
          float alpha = verticalFade * edgeFade * (0.28 + 0.42 * rays);
          vec3 col = mix(vec3(0.06, 0.52, 0.98), vec3(0.45, 0.96, 1.0), 1.0 - vUv.y * 0.7);
          gl_FragColor = vec4(col, alpha * 0.65);
        }
      `,
    });
  }, []);

  useFrame((state) => {
    if (matRef.current) {
      matRef.current.uniforms.uTime.value = state.clock.elapsedTime;
    }
  });

  // Trapezoid fan mesh projecting from left emitter toward the floating stage
  const fanGeo = useMemo(() => {
    const geo = new THREE.PlaneGeometry(2.7, 1.45, 1, 1);
    const pos = geo.attributes.position;
    // Narrow the bottom edge into the projector emitter
    pos.setX(2, -0.22);
    pos.setX(3, 0.22);
    // Widen the top edge across the holographic booth
    pos.setX(0, -1.05);
    pos.setX(1, 2.25);
    pos.needsUpdate = true;
    return geo;
  }, []);

  return (
    <group position={[-1.78, 0.2, 0.32]} rotation={[0.08, 0.12, -0.18]}>
      <mesh geometry={fanGeo}>
        <primitive object={shaderMaterial} ref={matRef} attach="material" />
      </mesh>
      <mesh geometry={fanGeo} rotation={[0, 0.35, 0]} position={[0.08, 0, -0.12]}>
        <primitive object={shaderMaterial} attach="material" />
      </mesh>
    </group>
  );
}

function HolographicStage({ mode }: { mode: ShowcaseMode }) {
  const stageRef = useRef<THREE.Group>(null);

  const headerTex = useMemo(() => createHeaderBannerTexture(), []);
  const heroArtTex = useTexture('/hero-stage-art.jpg');
  heroArtTex.colorSpace = THREE.SRGBColorSpace;
  const mainTex = useMemo(() => createMainBackdropTexture(mode), [mode]);
  const rightKioskTex = useMemo(() => createRightKioskTexture(), []);
  const leftKioskTex = useMemo(() => createLeftKioskTexture(), []);
  const frontMonitorTex = useMemo(() => createFrontMonitorTexture(), []);

  useFrame((state) => {
    if (stageRef.current) {
      stageRef.current.position.y = 0.56 + Math.sin(state.clock.elapsedTime * 1.4) * 0.045;
    }
  });

  return (
    <group ref={stageRef} position={[-0.38, 0.56, -0.05]} scale={0.94}>
      {/* Top Fascia Header Beam (blue-to-white architectural banner) */}
      <mesh position={[0, 0.96, 0.16]}>
        <boxGeometry args={[2.86, 0.24, 0.08]} />
        <meshStandardMaterial map={headerTex} emissive="#1d4ed8" emissiveIntensity={0.22} roughness={0.25} />
      </mesh>
      {/* Top roof frame depth */}
      <mesh position={[0, 1.07, -0.24]}>
        <boxGeometry args={[2.86, 0.04, 0.88]} />
        <meshStandardMaterial color="#f1f5f9" roughness={0.3} metalness={0.2} />
      </mesh>

      {/* Left & Right slim architectural support pillars */}
      <mesh position={[-1.39, 0.14, 0.16]}>
        <boxGeometry args={[0.05, 1.66, 0.05]} />
        <meshStandardMaterial color="#e2e8f0" metalness={0.4} roughness={0.25} />
      </mesh>
      <mesh position={[1.39, 0.14, 0.16]}>
        <boxGeometry args={[0.05, 1.66, 0.05]} />
        <meshStandardMaterial color="#e2e8f0" metalness={0.4} roughness={0.25} />
      </mesh>

      {/* Main Holographic Backdrop Wall — Studio 3D Render on Websites mode, live dynamic screens on Apps/Automation */}
      <mesh position={[0, 0.14, -0.58]}>
        <boxGeometry args={[2.74, 1.56, 0.06]} />
        <meshStandardMaterial
          map={mode === 'websites' ? heroArtTex : mainTex}
          emissive="#1d4ed8"
          emissiveIntensity={0.1}
          roughness={0.2}
        />
      </mesh>

      {/* Sleek Translucent Stage Floor Deck */}
      <mesh position={[0, -0.66, -0.18]}>
        <boxGeometry args={[2.86, 0.045, 0.96]} />
        <meshPhysicalMaterial
          color="#cbd5e1"
          roughness={0.15}
          metalness={0.25}
          transparent
          opacity={0.86}
        />
      </mesh>

      {/* Left Freestanding Vertical Digital Kiosk */}
      <group position={[-1.78, 0.06, 0.08]} rotation={[0, 0.22, 0]}>
        <mesh>
          <boxGeometry args={[0.52, 1.24, 0.08]} />
          <meshStandardMaterial color="#e2e8f0" metalness={0.35} roughness={0.25} />
        </mesh>
        <mesh position={[0, 0.06, 0.045]}>
          <planeGeometry args={[0.44, 0.94]} />
          <meshBasicMaterial map={leftKioskTex} />
        </mesh>
        {/* Glowing cyan edge accent */}
        <mesh position={[0, -0.62, 0]}>
          <boxGeometry args={[0.58, 0.04, 0.24]} />
          <meshStandardMaterial color="#38bdf8" emissive="#22d3ee" emissiveIntensity={0.8} />
        </mesh>
      </group>

      {/* Right Freestanding Resource / Pricing Specs Kiosk */}
      <group position={[1.82, 0.02, 0.08]} rotation={[0, -0.24, 0]}>
        <mesh>
          <boxGeometry args={[0.68, 1.18, 0.06]} />
          <meshStandardMaterial color="#334155" metalness={0.5} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0, 0.035]}>
          <planeGeometry args={[0.62, 1.1]} />
          <meshBasicMaterial map={rightKioskTex} />
        </mesh>
        {/* Dual legs */}
        <mesh position={[-0.22, -0.68, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 0.26, 12]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.6} roughness={0.2} />
        </mesh>
        <mesh position={[0.22, -0.68, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 0.26, 12]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.6} roughness={0.2} />
        </mesh>
      </group>

      {/* Front-Center Interactive Monitor Stand */}
      <group position={[0.14, -0.44, 0.42]} rotation={[-0.08, -0.05, 0]}>
        <mesh>
          <boxGeometry args={[0.92, 0.56, 0.04]} />
          <meshStandardMaterial color="#0f172a" metalness={0.6} roughness={0.25} />
        </mesh>
        <mesh position={[0, 0, 0.024]}>
          <planeGeometry args={[0.86, 0.5]} />
          <meshBasicMaterial map={frontMonitorTex} />
        </mesh>
        <mesh position={[0, -0.34, -0.02]}>
          <boxGeometry args={[0.16, 0.2, 0.06]} />
          <meshStandardMaterial color="#0f172a" metalness={0.7} roughness={0.3} />
        </mesh>
        <mesh position={[0, -0.44, 0]}>
          <boxGeometry args={[0.42, 0.03, 0.24]} />
          <meshStandardMaterial color="#1e293b" metalness={0.6} roughness={0.3} />
        </mesh>
      </group>

      {/* Floating 3D Geometric Emblem above left-center plinth */}
      <group position={[-0.78, -0.34, 0.14]}>
        <mesh position={[0, -0.22, 0]}>
          <cylinderGeometry args={[0.22, 0.26, 0.2, 24]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.2} metalness={0.15} />
        </mesh>
        <Float speed={3} rotationIntensity={0.8} floatIntensity={0.4}>
          <mesh position={[0, 0.14, 0]}>
            <torusKnotGeometry args={[0.14, 0.045, 72, 14]} />
            <meshPhysicalMaterial
              color="#2563eb"
              emissive="#22d3ee"
              emissiveIntensity={0.9}
              roughness={0.1}
              metalness={0.3}
              clearcoat={1}
            />
          </mesh>
        </Float>
      </group>
    </group>
  );
}

function ConnectedNetworkSign() {
  const globeRef = useRef<THREE.Group>(null);
  const pulseRefs = useRef<(THREE.Mesh | null)[]>([]);

  // Satellite nodes connected to the central hub & stage ("connected everywhere")
  const nodes = useMemo(
    () => [
      new THREE.Vector3(-2.35, 1.35, 0.35),
      new THREE.Vector3(2.15, 1.55, 0.2),
      new THREE.Vector3(-1.85, -1.15, 1.05),
      new THREE.Vector3(1.95, -0.75, 0.95),
      new THREE.Vector3(0.05, 2.05, -0.25),
    ],
    []
  );

  const hubPos = useMemo(() => new THREE.Vector3(1.55, 1.48, 0.25), []);

  const curves = useMemo(() => {
    return nodes.map((target) => {
      const mid = hubPos.clone().lerp(target, 0.5);
      mid.y += 0.35;
      mid.z += 0.25;
      return new THREE.CatmullRomCurve3([hubPos, mid, target]);
    });
  }, [hubPos, nodes]);

  const tubeGeos = useMemo(
    () => curves.map((c) => new THREE.TubeGeometry(c, 36, 0.012, 8, false)),
    [curves]
  );

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (globeRef.current) {
      globeRef.current.rotation.y = t * 0.45;
      globeRef.current.rotation.x = Math.sin(t * 0.5) * 0.15;
    }
    pulseRefs.current.forEach((mesh, idx) => {
      if (!mesh) return;
      const u = (t * 0.38 + idx * 0.21) % 1;
      const pos = curves[idx].getPointAt(u);
      mesh.position.copy(pos);
    });
  });

  return (
    <group>
      {/* Glowing 3D Connected-Everywhere Globe Hub */}
      <group ref={globeRef} position={hubPos}>
        <mesh>
          <icosahedronGeometry args={[0.38, 2]} />
          <meshBasicMaterial color="#38bdf8" wireframe transparent opacity={0.65} />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.22, 24, 24]} />
          <meshPhysicalMaterial
            color="#2563eb"
            emissive="#22d3ee"
            emissiveIntensity={1.2}
            roughness={0.1}
            metalness={0.2}
            clearcoat={1}
          />
        </mesh>
        {/* Dual orbital signal rings */}
        <mesh rotation={[Math.PI / 3, 0.3, 0]}>
          <torusGeometry args={[0.52, 0.014, 12, 64]} />
          <meshBasicMaterial color="#67e8f9" transparent opacity={0.8} />
        </mesh>
        <mesh rotation={[-Math.PI / 4, -0.5, 0.4]}>
          <torusGeometry args={[0.64, 0.01, 12, 64]} />
          <meshBasicMaterial color="#3b82f6" transparent opacity={0.6} />
        </mesh>
      </group>

      {/* Luminous connection arcs radiating everywhere */}
      {tubeGeos.map((geo, idx) => (
        <group key={idx}>
          <mesh geometry={geo}>
            <meshBasicMaterial color="#38bdf8" transparent opacity={0.42} />
          </mesh>
          {/* Traveling data pulse orb */}
          <mesh
            ref={(el) => {
              pulseRefs.current[idx] = el;
            }}
          >
            <sphereGeometry args={[0.045, 12, 12]} />
            <meshBasicMaterial color="#a5f3fc" />
          </mesh>
          {/* Endpoint satellite node */}
          <Float speed={2.2 + idx * 0.3} floatIntensity={0.25} rotationIntensity={0.6}>
            <mesh position={nodes[idx]}>
              <octahedronGeometry args={[0.09, 0]} />
              <meshPhysicalMaterial
                color="#38bdf8"
                emissive="#22d3ee"
                emissiveIntensity={1.1}
                roughness={0.15}
                metalness={0.3}
              />
            </mesh>
          </Float>
        </group>
      ))}

      {/* Subtle 3D Holographic Radar Ring beneath the stage */}
      <mesh position={[-0.25, -1.75, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.1, 2.16, 72]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.25} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[-0.25, -1.75, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.75, 2.79, 72]} />
        <meshBasicMaterial color="#2563eb" transparent opacity={0.2} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

function Floating3DAccents() {
  const orbitGroupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (orbitGroupRef.current) {
      orbitGroupRef.current.rotation.y = state.clock.elapsedTime * 0.22;
    }
  });

  return (
    <group>
      {/* Floating 3D Extruded-Look Holographic Title above the Stage */}
      <Float speed={2.2} rotationIntensity={0.18} floatIntensity={0.35}>
        <group position={[-0.25, 2.02, 0.15]}>
          {/* Back shadow layer for true 3D thickness */}
          <Text
            position={[0.02, -0.02, -0.07]}
            fontSize={0.28}
            letterSpacing={0.12}
            color="#1d4ed8"
            anchorX="center"
            anchorY="middle"
          >
            WEB • APPS • AUTOMATION
          </Text>
          {/* Mid neon cyan layer */}
          <Text
            position={[0.01, -0.01, -0.035]}
            fontSize={0.28}
            letterSpacing={0.12}
            color="#22d3ee"
            anchorX="center"
            anchorY="middle"
          >
            WEB • APPS • AUTOMATION
          </Text>
          {/* Crisp pure white front face */}
          <Text
            position={[0, 0, 0]}
            fontSize={0.28}
            letterSpacing={0.12}
            color="#ffffff"
            anchorX="center"
            anchorY="middle"
          >
            WEB • APPS • AUTOMATION
          </Text>
        </group>
      </Float>

      {/* Orbiting 3D Metallic Spheres, Glass Cubes & Crystal Rings */}
      <group ref={orbitGroupRef} position={[-0.1, 0.25, 0]}>
        <Float speed={2.8} floatIntensity={0.5} rotationIntensity={1.2}>
          <mesh position={[-2.65, 0.65, 0.85]}>
            <boxGeometry args={[0.34, 0.34, 0.34]} />
            <meshPhysicalMaterial
              color="#38bdf8"
              emissive="#0284c7"
              emissiveIntensity={0.6}
              roughness={0.08}
              metalness={0.2}
              transmission={0.65}
              thickness={0.6}
              clearcoat={1}
            />
          </mesh>
        </Float>

        <Float speed={3.2} floatIntensity={0.6} rotationIntensity={1.0}>
          <mesh position={[2.65, -0.45, 0.95]}>
            <sphereGeometry args={[0.24, 32, 32]} />
            <meshPhysicalMaterial
              color="#2563eb"
              emissive="#1d4ed8"
              emissiveIntensity={0.7}
              roughness={0.08}
              metalness={0.85}
              clearcoat={1}
            />
          </mesh>
        </Float>

        <Float speed={2.5} floatIntensity={0.45} rotationIntensity={1.4}>
          <mesh position={[-1.95, 1.75, -0.65]}>
            <torusGeometry args={[0.26, 0.065, 16, 48]} />
            <meshPhysicalMaterial
              color="#67e8f9"
              emissive="#22d3ee"
              emissiveIntensity={0.9}
              roughness={0.1}
              metalness={0.6}
            />
          </mesh>
        </Float>

        <Float speed={2.9} floatIntensity={0.55} rotationIntensity={1.1}>
          <mesh position={[2.35, 1.35, -0.85]}>
            <octahedronGeometry args={[0.26, 0]} />
            <meshPhysicalMaterial
              color="#60a5fa"
              emissive="#2563eb"
              emissiveIntensity={0.85}
              roughness={0.12}
              metalness={0.7}
              clearcoat={1}
            />
          </mesh>
        </Float>
      </group>

      {/* 3D Perspective Cyber-Grid Floor for Deep Spatial Depth */}
      <Grid
        position={[0, -2.18, 0]}
        args={[14, 14]}
        cellSize={0.55}
        cellThickness={0.7}
        cellColor="#1d4ed8"
        sectionSize={2.2}
        sectionThickness={1.2}
        sectionColor="#22d3ee"
        fadeDistance={11}
        fadeStrength={1.6}
      />
    </group>
  );
}

function InteractiveRig({ mode }: { mode: ShowcaseMode }) {
  const rigRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!rigRef.current) return;
    const targetRotY = state.pointer.x * 0.28 + (mode === 'websites' ? -0.06 : mode === 'apps' ? 0.14 : -0.22);
    const targetRotX = -state.pointer.y * 0.14;
    rigRef.current.rotation.y = THREE.MathUtils.lerp(rigRef.current.rotation.y, targetRotY, 0.05);
    rigRef.current.rotation.x = THREE.MathUtils.lerp(rigRef.current.rotation.x, targetRotX, 0.05);
  });

  return (
    <group ref={rigRef} position={[-0.1, 0.08, 0]} scale={0.94}>
      <SculpturalRibbon />
      <FloatingTablet />
      <HologramBeams />
      <HolographicStage mode={mode} />
      <ConnectedNetworkSign />
      <Floating3DAccents />
    </group>
  );
}

export function HeroScene({ mode }: { mode: ShowcaseMode }) {
  return (
    <div className="relative h-full w-full cursor-grab active:cursor-grabbing">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [0.15, 0.6, 7.1], fov: 38 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.8} color="#dbeafe" />
        <directionalLight position={[4, 6, 5]} intensity={2.0} color="#ffffff" castShadow />
        <directionalLight position={[-5, 2, 3]} intensity={1.5} color="#38bdf8" />
        <pointLight position={[2.6, -1.2, 2.2]} intensity={3.8} color="#2563eb" />
        <pointLight position={[-2.2, 1.4, 2.0]} intensity={2.4} color="#22d3ee" />

        {/* Procedural studio environment — instant load with zero external HDRI fetches */}
        <Environment resolution={256}>
          <Lightformer form="rect" intensity={2.4} position={[0, 5, 3]} scale={[10, 4, 1]} color="#e0f2fe" />
          <Lightformer form="ring" intensity={2.0} position={[-6, 2, 2]} scale={5} color="#38bdf8" />
          <Lightformer form="rect" intensity={2.2} position={[6, -2, 3]} scale={[6, 6, 1]} color="#2563eb" />
        </Environment>

        <InteractiveRig mode={mode} />

        <Sparkles
          count={55}
          scale={[6.5, 4.2, 4.0]}
          size={2.6}
          speed={0.45}
          opacity={0.7}
          color="#38bdf8"
        />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          minPolarAngle={Math.PI / 2.6}
          maxPolarAngle={Math.PI / 1.85}
          minAzimuthAngle={-Math.PI / 4}
          maxAzimuthAngle={Math.PI / 4}
          rotateSpeed={0.55}
        />
      </Canvas>
    </div>
  );
}
