"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import LoadingScreen from "@/components/LoadingScreen";
import CustomCursor from "@/components/CustomCursor";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import LeetCode from "@/components/LeetCode";
import Contact from "@/components/Contact";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [transitionTarget, setTransitionTarget] = useState("");
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    setIsTouchDevice('ontouchstart' in window || navigator.maxTouchPoints > 0);
  }, []);

  const triggerTransition = (href: string) => {
    setTransitionTarget(href);
    setIsTransitioning(true);
    
    // Smooth transition delay to scroll mid-wipe
    setTimeout(() => {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
    }, 400);

    setTimeout(() => {
      setIsTransitioning(false);
    }, 900);
  };

  return (
    <>
      {!isTouchDevice && <CustomCursor />}
      <AnimatePresence mode="wait">
        {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      {/* Cyber Section Transition Curtain */}
      <AnimatePresence>
        {isTransitioning && (
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: "0%" }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.7, ease: [0.85, 0, 0.15, 1] }}
            className="fixed inset-0 z-[9999] bg-[#03050d] border-l-2 border-r-2 border-[#00ff66] text-[#00ff66] flex flex-col items-center justify-center font-mono"
          >
            {/* Background grid scanlines */}
            <div className="absolute inset-0 bg-scanlines opacity-[0.05] pointer-events-none" />
            
            <div className="flex flex-col items-center gap-3 relative z-10 px-6 text-center">
              <span className="w-4 h-4 rounded-full bg-red-500 animate-ping" />
              <div className="text-sm font-bold uppercase tracking-widest text-[#00ff66] mt-2">
                [ ROUTE_INTERCEPT_ACTIVE ]
              </div>
              <div className="text-[10px] text-cyan-400 uppercase tracking-widest">
                UPLINKING INTERFACE CORDS TO {transitionTarget}...
              </div>
              
              {/* Fake decoding code snippet */}
              <div className="text-[8px] text-white/30 max-w-xs mt-6 break-all line-clamp-2">
                0x7FFF5FBF9C08: 00 1F 2A 3E FF 88 C2 A0 0F // INJECTING_CORRESPONDING_SHADERS
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {!isLoading && (
        <main className="bg-background min-h-screen">
          <motion.div
            className="fixed top-0 left-0 right-0 h-1 bg-primary origin-left z-[100]"
            style={{ scaleX }}
          />
          <Navbar onLinkClick={triggerTransition} />
          
          {/* Main content wrapper */}
          <div className="relative w-full">
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Experience />
            <LeetCode />
            <Contact />
            
            {/* Footer */}
            <footer className="py-8 text-center text-muted text-sm border-t border-white/5">
              <p>Designed & Built by Aditya Bhardwaj</p>
              <p className="mt-2 text-xs opacity-50">&copy; {new Date().getFullYear()} All rights reserved.</p>
            </footer>
          </div>
        </main>
      )}
    </>
  );
}
