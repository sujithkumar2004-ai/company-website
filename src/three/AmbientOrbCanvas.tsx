import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

function FloatingHoloRing() {
  const wireRef = useRef<THREE.Mesh>(null);
  const outerWireRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (wireRef.current) {
      wireRef.current.rotation.z -= delta * 0.1;
      wireRef.current.rotation.y += delta * 0.08;
    }
    if (outerWireRef.current) {
      outerWireRef.current.rotation.x += delta * 0.05;
      outerWireRef.current.rotation.y -= delta * 0.06;
    }
  });

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.4}>
      <group>
        <mesh ref={wireRef} scale={1.45}>
          <icosahedronGeometry args={[1.65, 1]} />
          <meshBasicMaterial color="#38bdf8" wireframe transparent opacity={0.18} />
        </mesh>
        <mesh ref={outerWireRef} scale={2.15}>
          <icosahedronGeometry args={[1.85, 1]} />
          <meshBasicMaterial color="#2563eb" wireframe transparent opacity={0.1} />
        </mesh>
      </group>
    </Float>
  );
}

export function AmbientOrbCanvas() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 opacity-65">
      <Canvas camera={{ position: [0, 0, 6.2], fov: 42 }} dpr={[1, 1.5]} gl={{ alpha: true }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[4, 4, 4]} intensity={1.8} color="#38bdf8" />
        <pointLight position={[-4, -3, 2]} intensity={2.4} color="#2563eb" />
        <FloatingHoloRing />
        <Sparkles count={40} scale={[8, 5, 4]} size={2} speed={0.35} color="#7dd3fc" opacity={0.5} />
      </Canvas>
    </div>
  );
}
