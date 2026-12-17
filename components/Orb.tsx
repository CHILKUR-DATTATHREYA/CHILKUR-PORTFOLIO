'use client';
import { Canvas } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere, Stars } from '@react-three/drei';

function Scene() {
  return <>
    <ambientLight intensity={0.7} />
    <pointLight position={[3, 2, 4]} intensity={24} color="#ff4b35" />
    <pointLight position={[-4, -2, -3]} intensity={10} color="#8d1b12" />
    <Float speed={1.5} rotationIntensity={0.8} floatIntensity={1.2}>
      <Sphere args={[1.35, 96, 96]} scale={1.2}>
        <MeshDistortMaterial color="#b8291e" roughness={0.22} metalness={0.72} distort={0.34} speed={2.2} />
      </Sphere>
    </Float>
    <Stars radius={35} depth={25} count={500} factor={2.2} saturation={0} fade speed={0.5} />
  </>;
}

export default function Orb() {
  return <div className="orb-canvas" aria-hidden="true"><Canvas camera={{ position: [0, 0, 5.5], fov: 42 }} dpr={[1, 1.5]}><Scene /></Canvas></div>;
}
