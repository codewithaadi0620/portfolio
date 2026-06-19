"use client";

import { useRef, useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ExternalLink, Terminal } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { 
  SiReact, SiTypescript, SiTailwindcss, SiFramer, 
  SiNextdotjs, SiNodedotjs, SiMongodb, SiExpress,
  SiFirebase, SiRedux, SiThreedotjs, SiGreensock,
  SiPython, SiJavascript, SiJupyter, SiTensorflow
} from "react-icons/si";
import { DiHtml5, DiCss3 } from "react-icons/di";
import { Brain, ShieldAlert } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const techIcons: Record<string, any> = {
  "React": SiReact,
  "TypeScript": SiTypescript,
  "Tailwind": SiTailwindcss,
  "Framer Motion": SiFramer,
  "Next.js": SiNextdotjs,
  "Node.js": SiNodedotjs,
  "MongoDB": SiMongodb,
  "Express": SiExpress,
  "Firebase": SiFirebase,
  "Redux": SiRedux,
  "Three.js": SiThreedotjs,
  "GSAP": SiGreensock,
  "Python": SiPython,
  "JavaScript": SiJavascript,
  "Jupyter": SiJupyter,
  "HTML": DiHtml5,
  "CSS": DiCss3,
  "TensorFlow": SiTensorflow,
  "NLP": Brain,
  "Cybersecurity": ShieldAlert,
};

const projects = [
  {
    title: "AI-IDS",
    desc: "An intelligent Intrusion Detection System (IDS) leveraging Artificial Intelligence and Machine Learning to monitor network traffic and detect malicious activities or security threats in real-time.",
    tech: ["Python", "TensorFlow", "Cybersecurity"],
    github: "https://github.com/codewithaadi0620/AI-IDS",
    live: "https://github.com/codewithaadi0620/AI-IDS",
  },
  {
    title: "Fake-News-Detection-System",
    desc: "An AI-powered system designed to classify news articles as real or fake. Implements TF-IDF feature extraction alongside multiple machine learning classifiers (Logistic Regression, Naive Bayes, SVM) for robust NLP analytics.",
    tech: ["Python", "Jupyter", "NLP"],
    github: "https://github.com/codewithaadi0620/Fake-News-Detection-System",
    live: "https://github.com/codewithaadi0620/Fake-News-Detection-System",
  },
  {
    title: "CyberShield_Project",
    desc: "An AI-driven cybersecurity firewall application built to safeguard smart home and IoT devices from potential exploitation and rogue network attacks.",
    tech: ["Python", "Cybersecurity", "TensorFlow"],
    github: "https://github.com/codewithaadi0620/CyberShield_Project",
    live: "https://github.com/codewithaadi0620/CyberShield_Project",
  },
  {
    title: "Library-Management-System",
    desc: "A classical software management utility representing my first development milestone. Built to manage book inventories, issues, and student tracking database operations.",
    tech: ["JavaScript", "HTML", "CSS"],
    github: "https://github.com/codewithaadi0620",
    live: "https://github.com/codewithaadi0620",
  },
  {
    title: "Portfolio",
    desc: "My personal developer portfolio. Built with a futuristic glassmorphic UI, Three.js 3D ambient renders, and dynamic page sections detailing my engineering statistics.",
    tech: ["Next.js", "Three.js", "GSAP", "Tailwind"],
    github: "https://github.com/codewithaadi0620/portfolio",
    live: "https://github.com/codewithaadi0620/portfolio",
  },
];

function ProjectCard({ project, index }: { project: any; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    
    const width = rect.width;
    const height = rect.height;
    
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateY,
        rotateX,
        transformStyle: "preserve-3d",
      }}
      className="project-card relative glass p-8 rounded-3xl h-full flex flex-col justify-between group overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <div style={{ transform: "translateZ(50px)" }}>
        <h3 className="text-2xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors">{project.title}</h3>
        <p className="text-muted mb-6 leading-relaxed text-sm md:text-base">{project.desc}</p>
      </div>

      <div style={{ transform: "translateZ(30px)" }}>
        <div className="flex flex-wrap gap-2 mb-8">
          {project.tech.map((t: string) => {
            const Icon = techIcons[t];
            return (
              <span key={t} className="flex items-center gap-1.5 text-xs font-mono text-secondary bg-secondary/10 px-2 py-1 rounded-md">
                {Icon && <Icon size={12} />}
                {t}
              </span>
            );
          })}
        </div>

        <div className="flex gap-4">
          <a href={project.live} className="flex items-center gap-2 text-sm font-medium text-background bg-primary px-4 py-2 rounded-full hover:bg-primary/90 transition-colors">
            <ExternalLink size={16} /> Live Demo
          </a>
          <a href={project.github} className="flex items-center gap-2 text-sm font-medium text-foreground bg-white/5 hover:bg-white/10 px-4 py-2 rounded-full transition-colors border border-white/10">
            <Terminal size={16} /> GitHub
          </a>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".project-card", {
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
        },
        y: 100,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="projects" className="py-24 relative w-full px-6 lg:px-8 max-w-7xl mx-auto" ref={containerRef}>
      <h2 className="text-3xl md:text-5xl font-bold mb-16 text-foreground flex items-center gap-4">
        <span className="text-primary text-xl font-mono">03.</span>
        Featured Projects
        <div className="h-[1px] bg-muted/30 flex-grow ml-4"></div>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 perspective-1000">
        {projects.map((p, i) => (
          <ProjectCard key={p.title} project={p} index={i} />
        ))}
      </div>
    </section>
  );
}

