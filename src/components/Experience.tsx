"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";

const experienceData = [
  {
    title: "Bachelor of Engineering",
    company: "Chandigarh University",
    date: "2025 - 2028",
    desc: "Currently pursuing my Bachelor of Engineering degree, focusing on advanced computer science concepts, system design, and building scalable software solutions.",
  },
  {
    title: "Diploma in Computer Engineering",
    company: "Technical Education",
    date: "2023 - 2025",
    desc: "Graduated with a strong foundation in programming logic, hardware fundamentals, and hands-on software development experience.",
  },
  {
    title: "Data Structures & Algorithms Journey",
    company: "Self-Taught / LeetCode",
    date: "2025 - Present",
    desc: "Mastering core algorithms. Solved 50+ problems focusing on arrays, strings, dynamic programming, and graphs to write highly optimized code.",
  },
  {
    title: "Full Stack Development",
    company: "Personal Projects",
    date: "2025 - Present",
    desc: "Building complete, award-winning web applications from scratch using the MERN stack, Next.js, Framer Motion, and Three.js.",
  },
];

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start center", "end center"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <section id="experience" className="py-24 relative w-full px-6 lg:px-8 max-w-4xl mx-auto">
      <h2 className="text-3xl md:text-5xl font-bold mb-20 text-foreground flex items-center justify-center gap-4">
        <span className="text-accent text-xl font-mono">04.</span>
        My Journey
      </h2>

      <div ref={ref} className="relative w-full">
        {/* Timeline Line */}
        <motion.div 
          className="absolute left-0 md:left-1/2 top-0 bottom-0 w-[2px] bg-primary/20 origin-top"
        />
        <motion.div 
          className="absolute left-0 md:left-1/2 top-0 bottom-0 w-[2px] bg-primary origin-top"
          style={{ scaleY }}
        />

        {experienceData.map((exp, index) => (
          <div key={index} className={`mb-16 flex flex-col md:flex-row justify-between items-center w-full ${index % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
            
            {/* Timeline Dot */}
            <div className="absolute left-[-4px] md:left-[calc(50%-4px)] w-2.5 h-2.5 rounded-full bg-background border-2 border-primary z-10" />

            <div className="hidden md:block w-5/12" />
            
            <motion.div 
              initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="w-full pl-8 md:pl-0 md:w-5/12"
            >
              <div className="glass p-6 rounded-2xl border border-white/5 hover:border-primary/30 transition-colors relative group">
                <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
                <h3 className="text-xl font-bold text-foreground mb-1">{exp.title}</h3>
                <h4 className="text-primary font-medium text-sm mb-2">{exp.company}</h4>
                <p className="text-xs text-muted/70 mb-4 font-mono">{exp.date}</p>
                <p className="text-muted text-sm leading-relaxed">{exp.desc}</p>
              </div>
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  );
}
