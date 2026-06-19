"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false);
  const [isClicked, setIsClicked] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(true);

  // Exact mouse tracking
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Smooth lagging spring config
  const springConfig = { stiffness: 400, damping: 28, mass: 0.6 };
  const outerX = useSpring(cursorX, springConfig);
  const outerY = useSpring(cursorY, springConfig);

  useEffect(() => {
    // Disable on touch screens
    const checkMobile = () => {
      setIsMobile(
        window.matchMedia("(max-width: 768px)").matches ||
          "ontouchstart" in window ||
          navigator.maxTouchPoints > 0
      );
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isInteractive =
        target.tagName.toLowerCase() === "a" ||
        target.tagName.toLowerCase() === "button" ||
        target.closest("a") ||
        target.closest("button") ||
        target.closest("[role='button']") ||
        target.classList.contains("hover-target");
      
      setIsHovering(!!isInteractive);
    };

    const handleMouseDown = () => setIsClicked(true);
    const handleMouseUp = () => setIsClicked(false);

    window.addEventListener("mousemove", moveCursor);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);
    window.addEventListener("mouseover", handleMouseOver);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener("resize", checkMobile);
      window.removeEventListener("mousemove", moveCursor);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      window.removeEventListener("mouseover", handleMouseOver);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [cursorX, cursorY, isVisible]);

  if (isMobile || !isVisible) return null;

  return (
    <>
      {/* 1. Center Laser Dot */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 bg-primary rounded-full pointer-events-none z-[9999] shadow-[0_0_8px_#64ffda]"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: isClicked ? 0.6 : isHovering ? 1.5 : 1,
        }}
        transition={{ type: "spring", stiffness: 600, damping: 20 }}
      />

      {/* 2. Sleek Crosshair CAD Scope */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 pointer-events-none z-[9998] flex items-center justify-center"
        style={{
          x: outerX,
          y: outerY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: isClicked ? 0.8 : isHovering ? 1.5 : 1,
          rotate: isHovering ? 45 : 0, // Rotates to 'x' on hover
        }}
        transition={{
          type: "spring",
          stiffness: 200,
          damping: 20,
          rotate: { duration: 0.4, ease: "easeOut" }
        }}
      >
        <svg
          viewBox="0 0 40 40"
          className={`w-full h-full transition-colors duration-300 ${
            isHovering ? "text-accent" : "text-primary"
          } opacity-70`}
        >
          {/* Circular bounding dots */}
          <circle cx="20" cy="6" r="1.5" fill="currentColor" />
          <circle cx="20" cy="34" r="1.5" fill="currentColor" />
          <circle cx="6" cy="20" r="1.5" fill="currentColor" />
          <circle cx="34" cy="20" r="1.5" fill="currentColor" />

          {/* Thin Crosshair Lines */}
          <line
            x1="20"
            y1="10"
            x2="20"
            y2="30"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="2 2"
          />
          <line
            x1="10"
            y1="20"
            x2="30"
            y2="20"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="2 2"
          />
        </svg>
      </motion.div>
    </>
  );
}
