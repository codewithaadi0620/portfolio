"use client";

import { motion } from "framer-motion";
import { 
  SiJavascript, SiReact, SiNextdotjs, SiTailwindcss, SiFramer,
  SiNodedotjs, SiExpress, SiMysql, SiMongodb,
  SiCplusplus, SiPython,
  SiGit, SiGithub, SiPostman
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { DiHtml5, DiCss3 } from "react-icons/di";

const skills = [
  { 
    category: "Frontend", 
    items: [
      { name: "HTML", icon: DiHtml5, color: "#E34F26" }, 
      { name: "CSS", icon: DiCss3, color: "#1572B6" }, 
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" }, 
      { name: "React", icon: SiReact, color: "#61DAFB" }, 
      { name: "Next.js", icon: SiNextdotjs, color: "#ffffff" }, 
      { name: "Tailwind", icon: SiTailwindcss, color: "#06B6D4" }, 
      { name: "Framer", icon: SiFramer, color: "#0055FF" }
    ] 
  },
  { 
    category: "Backend & DB", 
    items: [
      { name: "Node.js", icon: SiNodedotjs, color: "#339933" }, 
      { name: "Express", icon: SiExpress, color: "#ffffff" }, 
      { name: "MySQL", icon: SiMysql, color: "#4479A1" }, 
      { name: "MongoDB", icon: SiMongodb, color: "#47A248" }
    ] 
  },
  { 
    category: "Programming", 
    items: [
      { name: "C++", icon: SiCplusplus, color: "#00599C" }, 
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" }, 
      { name: "Python", icon: SiPython, color: "#3776AB" }
    ] 
  },
  { 
    category: "Tools", 
    items: [
      { name: "Git", icon: SiGit, color: "#F05032" }, 
      { name: "GitHub", icon: SiGithub, color: "#ffffff" }, 
      { name: "VS Code", icon: VscVscode, color: "#007ACC" }, 
      { name: "Postman", icon: SiPostman, color: "#FF6C37" }
    ] 
  },
];

const orbitingTech = [
  { name: "React", icon: SiReact, color: "#61DAFB" },
  { name: "Next.js", icon: SiNextdotjs, color: "#ffffff" },
  { name: "C++", icon: SiCplusplus, color: "#00599C" },
  { name: "Node.js", icon: SiNodedotjs, color: "#339933" },
  { name: "MongoDB", icon: SiMongodb, color: "#47A248" }
];

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative w-full px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl md:text-5xl font-bold mb-16 text-foreground flex items-center justify-center gap-4">
          <span className="text-secondary text-xl font-mono">02.</span>
          Technical Arsenal
        </h2>

        <div className="flex flex-col lg:flex-row gap-12 items-center justify-center">
          
          <div className="w-full lg:w-1/2 relative min-h-[400px] flex items-center justify-center">
            {/* Orbiting Animation */}
            <div className="absolute w-64 h-64 border border-primary/20 rounded-full animate-[spin_20s_linear_infinite]" />
            <div className="absolute w-96 h-96 border border-secondary/20 rounded-full animate-[spin_30s_linear_infinite_reverse]" />
            <div className="absolute w-[30rem] h-[30rem] border border-accent/20 rounded-full animate-[spin_40s_linear_infinite]" />
            
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-[0_0_50px_rgba(100,255,218,0.3)] z-10">
              <span className="text-background font-bold text-xl">DSA</span>
            </div>

            {/* Orbiting items */}
            {orbitingTech.map((tech, i) => {
              const angle = (i * 360) / 5;
              const radius = 140; 
              const Icon = tech.icon;
              return (
                <motion.div
                  key={tech.name}
                  className="absolute glass px-4 py-3 rounded-full flex items-center gap-2 text-sm font-medium text-foreground whitespace-nowrap z-20"
                  animate={{
                    x: [
                      Math.cos((angle * Math.PI) / 180) * radius,
                      Math.cos(((angle + 360) * Math.PI) / 180) * radius,
                    ],
                    y: [
                      Math.sin((angle * Math.PI) / 180) * radius,
                      Math.sin(((angle + 360) * Math.PI) / 180) * radius,
                    ],
                  }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                >
                  <Icon size={20} style={{ color: tech.color }} />
                  <span className="hidden sm:inline">{tech.name}</span>
                </motion.div>
              );
            })}
          </div>

          <div className="w-full lg:w-1/2 grid grid-cols-1 md:grid-cols-2 gap-6">
            {skills.map((skillGroup, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass p-6 rounded-2xl border border-white/5 hover:border-primary/30 transition-colors"
              >
                <h3 className="text-lg font-semibold text-primary mb-4">{skillGroup.category}</h3>
                <div className="flex flex-wrap gap-3">
                  {skillGroup.items.map((item) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={item.name}
                        className="flex items-center gap-2 px-3 py-2 text-xs font-medium bg-background/50 rounded-lg text-muted border border-white/5 hover:border-secondary transition-colors group cursor-default"
                      >
                        <Icon size={18} className="group-hover:scale-110 transition-transform" style={{ color: item.color }} />
                        <span className="group-hover:text-foreground transition-colors">{item.name}</span>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </motion.div>
    </section>
  );
}
