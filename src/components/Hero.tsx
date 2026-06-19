"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Stars, Float, PerspectiveCamera, Environment, MeshDistortMaterial, Sphere } from "@react-three/drei";
import { Suspense, useRef, useState, useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import * as THREE from "three";

function FloatingObjects() {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = state.clock.elapsedTime * 0.05;
    }
  });

  return (
    <group ref={group}>
      {/* Cyan Octahedron Wireframe */}
      <Float speed={2} rotationIntensity={1.5} floatIntensity={2}>
        <mesh position={[2.2, 1.2, -4.5]}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color="#64ffda" wireframe roughness={0.1} />
        </mesh>
      </Float>

      {/* Purple Torus Knot Wireframe */}
      <Float speed={1.5} rotationIntensity={2} floatIntensity={2}>
        <mesh position={[-2.8, -0.8, -4]}>
          <torusKnotGeometry args={[0.7, 0.18, 120, 16]} />
          <meshStandardMaterial color="#7c3aed" wireframe roughness={0.1} />
        </mesh>
      </Float>

      {/* Distorted Liquid Blob */}
      <Float speed={2.5} rotationIntensity={1} floatIntensity={1.5}>
        <Sphere args={[1, 32, 32]} position={[0.5, -1.8, -5]}>
          <MeshDistortMaterial
            color="#00d4ff"
            distort={0.4}
            speed={2}
            roughness={0.2}
            metalness={0.8}
          />
        </Sphere>
      </Float>
    </group>
  );
}

function Particles() {
  const pointsRef = useRef<THREE.Points>(null);
  const count = 250;
  
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 15;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 15;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2;
    }
    return pos;
  }, []);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.015;
      const positionAttr = pointsRef.current.geometry.attributes.position;
      for (let i = 0; i < count; i++) {
        let y = positionAttr.getY(i);
        y += 0.003;
        if (y > 7.5) y = -7.5;
        positionAttr.setY(i, y);
      }
      positionAttr.needsUpdate = true;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color="#64ffda"
        size={0.05}
        sizeAttenuation
        transparent
        opacity={0.4}
      />
    </points>
  );
}

function Scene() {
  useFrame((state) => {
    // Elegant camera parallax tracking
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, state.pointer.x * 1.2, 0.05);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, state.pointer.y * 1.2, 0.05);
    state.camera.lookAt(0, 0, -5);
  });

  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1.5} />
      <pointLight position={[-10, -10, -5]} intensity={1} color="#7c3aed" />
      
      <Stars radius={100} depth={50} count={4000} factor={4} saturation={0} fade speed={1} />
      <FloatingObjects />
      <Particles />
      <Environment preset="city" />
    </>
  );
}

export default function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden" id="home">
      {/* Background Aurora & Cyber Grid Elements */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293706_1px,transparent_1px),linear-gradient(to_bottom,#1f293706_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none z-[-1]" />
      <div className="absolute top-[10%] left-[20%] w-[35rem] h-[35rem] rounded-full bg-primary/5 blur-[120px] pointer-events-none animate-pulse z-[-1]" />
      <div className="absolute bottom-[10%] right-[20%] w-[40rem] h-[40rem] rounded-full bg-accent/5 blur-[150px] pointer-events-none animate-pulse z-[-1]" style={{ animationDelay: "3s" }} />

      <div className="absolute inset-0 z-0 opacity-60">
        <Canvas>
          <PerspectiveCamera makeDefault position={[0, 0, 5]} />
          <Suspense fallback={null}>
            <Scene />
          </Suspense>
        </Canvas>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 flex flex-col items-center justify-center text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-primary font-mono mb-4 tracking-widest uppercase text-sm"
        >
          Welcome to my universe
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6 text-foreground"
        >
          Hi, I'm <span className="text-gradient">Aditya Bhardwaj</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-xl md:text-2xl text-muted font-light mb-10 h-10"
        >
          <TypewriterEffect 
            words={[
              "Software Developer",
              "DSA Enthusiast",
              "Problem Solver",
              "Web Developer",
              "Future Software Engineer"
            ]}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex flex-wrap gap-4 justify-center mb-8"
        >
          <a href="#projects" className="px-8 py-3 rounded-full bg-primary text-background font-medium hover:scale-105 transition-transform duration-300">
            View Projects
          </a>
          <a href="/result.pdf" className="px-8 py-3 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300 font-medium">
            Download Resume
          </a>
        </motion.div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="hidden md:flex justify-center gap-12 mt-12"
        >
          <div className="flex flex-col items-center">
            <span className="text-3xl font-bold text-foreground">50+</span>
            <span className="text-xs text-muted uppercase tracking-wider mt-1">LeetCode Solved</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-3xl font-bold text-foreground">15+</span>
            <span className="text-xs text-muted uppercase tracking-wider mt-1">Projects Built</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-3xl font-bold text-foreground">30+</span>
            <span className="text-xs text-muted uppercase tracking-wider mt-1">Day Streak</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function TypewriterEffect({ words }: { words: string[] }) {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);

  useEffect(() => {
    if (index === words.length) {
      setIndex(0);
      return;
    }

    if (subIndex === words[index].length + 1 && !reverse) {
      const timeout = setTimeout(() => setReverse(true), 1500);
      return () => clearTimeout(timeout);
    }

    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => prev + 1);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, Math.max(reverse ? 50 : 100, Math.random() * 150));

    return () => clearTimeout(timeout);
  }, [subIndex, index, reverse, words]);

  return (
    <span>
      {words[index]?.substring(0, subIndex)}
      <span className="animate-pulse">|</span>
    </span>
  );
}
