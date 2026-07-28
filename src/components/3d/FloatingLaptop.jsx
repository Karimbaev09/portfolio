import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html, Float } from '@react-three/drei';
import * as THREE from 'three';

export function FloatingLaptop({ mouseX = 0, mouseY = 0 }) {
  const laptopGroupRef = useRef();

  useFrame((state) => {
    if (!laptopGroupRef.current) return;
    const t = state.clock.getElapsedTime();
    // Smooth tilt reaction to mouse position & floating oscillation
    laptopGroupRef.current.rotation.x = THREE.MathUtils.lerp(
      laptopGroupRef.current.rotation.x,
      -mouseY * 0.35 + 0.15 + Math.sin(t * 0.8) * 0.05,
      0.08
    );
    laptopGroupRef.current.rotation.y = THREE.MathUtils.lerp(
      laptopGroupRef.current.rotation.y,
      mouseX * 0.45 + Math.sin(t * 0.5) * 0.08,
      0.08
    );
  });

  return (
    <Float speed={2} rotationIntensity={0.4} floatIntensity={0.6}>
      <group ref={laptopGroupRef} position={[0, -0.2, 0]} scale={1.25}>
        
        {/* LAPTOP BASE / LOWER BODY */}
        <mesh position={[0, -0.05, 0]}>
          <boxGeometry args={[3.4, 0.1, 2.3]} />
          <meshStandardMaterial color="#0f172a" metalness={0.9} roughness={0.2} />
        </mesh>

        {/* KEYBOARD RECESS */}
        <mesh position={[0, 0.005, 0.2]}>
          <boxGeometry args={[2.9, 0.02, 1.3]} />
          <meshStandardMaterial color="#020617" roughness={0.6} />
        </mesh>

        {/* KEYBOARD GLOW & KEYS REPRESENTATION */}
        <mesh position={[0, 0.02, 0.2]}>
          <boxGeometry args={[2.8, 0.01, 1.2]} />
          <meshStandardMaterial color="#3b82f6" emissive="#7c3aed" emissiveIntensity={0.6} wireframe />
        </mesh>

        {/* TOUCHPAD */}
        <mesh position={[0, 0.005, 0.95]}>
          <boxGeometry args={[0.9, 0.01, 0.6]} />
          <meshStandardMaterial color="#1e293b" metalness={0.7} roughness={0.3} />
        </mesh>

        {/* HINGE */}
        <mesh position={[0, 0.02, -1.1]}>
          <cylinderGeometry args={[0.06, 0.06, 3.2, 16]} rotation={[0, 0, Math.PI / 2]} />
          <meshStandardMaterial color="#334155" metalness={0.9} />
        </mesh>

        {/* SCREEN HINGED TOP COVER */}
        <group position={[0, 0.02, -1.1]} rotation={[-0.25, 0, 0]}>
          
          {/* SCREEN BACK LID */}
          <mesh position={[0, 1.15, 0]}>
            <boxGeometry args={[3.4, 2.3, 0.08]} />
            <meshStandardMaterial color="#0b0f19" metalness={0.95} roughness={0.1} />
          </mesh>

          {/* GLOWING LOGO ON BACK LID */}
          <mesh position={[0, 1.15, -0.045]}>
            <circleGeometry args={[0.2, 32]} />
            <meshStandardMaterial color="#06b6d4" emissive="#3b82f6" emissiveIntensity={1.5} />
          </mesh>

          {/* SCREEN BEZEL */}
          <mesh position={[0, 1.15, 0.041]}>
            <boxGeometry args={[3.3, 2.2, 0.01]} />
            <meshStandardMaterial color="#020617" roughness={0.9} />
          </mesh>

          {/* LIVE ANIMATED CODE TERMINAL HTML OVERLAY ON SCREEN */}
          <Html
            transform
            wrapperClass="laptop-screen-wrapper"
            distanceFactor={1.4}
            position={[0, 1.15, 0.05]}
            className="w-[520px] h-[340px] bg-slate-950/95 rounded-lg border border-purple-500/30 p-4 font-code text-[11px] leading-relaxed text-slate-200 overflow-hidden shadow-2xl backdrop-blur-md select-none pointer-events-none"
          >
            <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-800 text-slate-400 text-xs">
              <div className="flex space-x-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/80 inline-block"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80 inline-block"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-green-500/80 inline-block"></span>
              </div>
              <span className="text-[10px] text-cyan-400 font-mono">portfolio-3d.tsx — React 18</span>
              <span className="text-[9px] bg-purple-500/20 text-purple-300 px-1.5 py-0.5 rounded">60 FPS</span>
            </div>

            <div className="space-y-1">
              <div><span className="text-purple-400">import</span> React, &#123; <span className="text-yellow-300">useState</span> &#125; <span className="text-purple-400">from</span> <span className="text-emerald-400">'react'</span>;</div>
              <div><span className="text-purple-400">import</span> &#123; <span className="text-cyan-300">Canvas</span> &#125; <span className="text-purple-400">from</span> <span className="text-emerald-400">'@react-three/fiber'</span>;</div>
              <div className="text-slate-500">// Initialize Developer Portfolio Core</div>
              <div>
                <span className="text-blue-400">const</span> <span className="text-yellow-300">Developer</span> = () =&gt; &#123;
              </div>
              <div className="pl-4">
                <span className="text-blue-400">const</span> [<span className="text-cyan-300">skills</span>] = <span className="text-yellow-300">useState</span>([
                <span className="text-emerald-300">'React'</span>, <span className="text-emerald-300">'TypeScript'</span>, <span className="text-emerald-300">'Three.js'</span>, <span className="text-emerald-300">'Node.js'</span>
                ]);
              </div>
              <div className="pl-4">
                <span className="text-purple-400">return</span> (
              </div>
              <div className="pl-8 text-slate-300">
                &lt;<span className="text-blue-400">Portfolio</span> <span className="text-cyan-300">theme</span>=<span className="text-emerald-400">"glass-dark"</span> <span className="text-cyan-300">fps</span>=&#123;<span className="text-yellow-300">60</span>&#125;&gt;
              </div>
              <div className="pl-12 text-purple-300">
                &lt;<span className="text-yellow-300">Hero3D</span> <span className="text-cyan-300">floatingLaptop</span>=&#123;<span className="text-blue-400">true</span>&#125; /&gt;
              </div>
              <div className="pl-12 text-purple-300">
                &lt;<span className="text-yellow-300">InteractiveProjects</span> <span className="text-cyan-300">tilt</span>=&#123;<span className="text-blue-400">true</span>&#125; /&gt;
              </div>
              <div className="pl-8 text-slate-300">
                &lt;/<span className="text-blue-400">Portfolio</span>&gt;
              </div>
              <div className="pl-4">);</div>
              <div>&#125;;</div>
              <div className="pt-2 flex items-center gap-2 text-emerald-400 animate-pulse">
                <span>⚡ System Status: Operational</span>
                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full"></span>
              </div>
            </div>
          </Html>

        </group>
      </group>
    </Float>
  );
}
