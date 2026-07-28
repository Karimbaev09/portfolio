import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

export function GeometricFloating({ mouseX = 0, mouseY = 0 }) {
  const groupRef = useRef();
  const mesh1 = useRef();
  const mesh2 = useRef();
  const mesh3 = useRef();
  const mesh4 = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, mouseX * 0.5, 0.05);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -mouseY * 0.5, 0.05);
    }

    if (mesh1.current) {
      mesh1.current.rotation.x = t * 0.3;
      mesh1.current.rotation.y = t * 0.2;
    }
    if (mesh2.current) {
      mesh2.current.rotation.x = -t * 0.4;
      mesh2.current.rotation.z = t * 0.3;
    }
    if (mesh3.current) {
      mesh3.current.rotation.y = t * 0.5;
    }
    if (mesh4.current) {
      mesh4.current.rotation.x = t * 0.2;
      mesh4.current.rotation.y = -t * 0.4;
    }
  });

  return (
    <group ref={groupRef}>
      {/* 1. Purple Glowing Icosahedron (Top Left) */}
      <Float speed={3} rotationIntensity={1} floatIntensity={1.5} position={[-3.2, 2.2, -1]}>
        <mesh ref={mesh1} scale={0.75}>
          <icosahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color="#7c3aed" wireframe emissive="#7c3aed" emissiveIntensity={0.8} />
        </mesh>
      </Float>

      {/* 2. Cyan Glowing TorusKnot (Top Right) */}
      <Float speed={2.5} rotationIntensity={1.2} floatIntensity={1.8} position={[3.4, 1.8, -1.5]}>
        <mesh ref={mesh2} scale={0.55}>
          <torusKnotGeometry args={[1, 0.3, 100, 16]} />
          <meshStandardMaterial color="#06b6d4" wireframe emissive="#06b6d4" emissiveIntensity={0.7} />
        </mesh>
      </Float>

      {/* 3. Blue Glowing Octahedron (Bottom Left) */}
      <Float speed={2} rotationIntensity={0.8} floatIntensity={1.2} position={[-3.5, -2, -1.2]}>
        <mesh ref={mesh3} scale={0.65}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color="#3b82f6" emissive="#3b82f6" emissiveIntensity={0.6} roughness={0.2} metalness={0.8} />
        </mesh>
      </Float>

      {/* 4. Glowing Ring (Bottom Right) */}
      <Float speed={3.5} rotationIntensity={1.5} floatIntensity={2} position={[3.2, -2.2, -1]}>
        <mesh ref={mesh4} scale={0.8}>
          <torusGeometry args={[1, 0.08, 16, 100]} />
          <meshStandardMaterial color="#ec4899" emissive="#ec4899" emissiveIntensity={0.9} />
        </mesh>
      </Float>
    </group>
  );
}
