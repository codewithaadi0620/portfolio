"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Navbar({ onLinkClick }: { onLinkClick?: (href: string) => void }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "LeetCode", href: "#leetcode" },
    { name: "Contact", href: "#contact" },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (onLinkClick && href.startsWith("#")) {
      e.preventDefault();
      onLinkClick(href);
    }
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "py-4 bg-background/80 backdrop-blur-md border-b border-white/5" : "py-6 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex justify-between items-center">
        <a href="#" className="flex items-center gap-3 group">
          {/* Company Brand Logo Crest */}
          <div className="relative w-10 h-10 flex items-center justify-center">
            {/* Hexagonal double outer rings */}
            <div className="absolute inset-0 border border-primary/40 rounded-xl group-hover:rotate-45 group-hover:border-primary transition-all duration-700 shadow-[0_0_10px_rgba(100,255,218,0.15)] group-hover:shadow-[0_0_20px_rgba(100,255,218,0.3)]" />
            <div className="absolute inset-[2px] border border-dashed border-secondary/30 rounded-lg group-hover:-rotate-45 transition-all duration-700" />
            
            {/* Inner Brand mark */}
            <span className="text-sm font-extrabold font-mono text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent relative z-10">
              AB
            </span>
          </div>

          {/* Company Text Branding */}
          <div className="flex flex-col text-left">
            <span className="font-extrabold text-sm tracking-[0.2em] leading-none text-foreground group-hover:text-primary transition-colors">
              ADITYA
            </span>
            <span className="text-[7px] font-semibold tracking-[0.35em] text-[#00ff66]/70 uppercase mt-1 font-mono">
              SYSTEMS_CORP
            </span>
          </div>
        </a>

        <nav className="hidden md:flex gap-8">
          {navLinks.map((link, idx) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="text-sm font-medium text-muted hover:text-primary transition-colors flex items-center gap-1 group"
            >
              <span className="text-primary opacity-0 group-hover:opacity-100 transition-opacity font-mono text-xs">
                0{idx + 1}.
              </span>
              {link.name}
            </a>
          ))}
        </nav>

        <button className="md:hidden text-foreground">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
        </button>
      </div>
    </motion.header>
  );
}
