"use client";

import { motion } from "framer-motion";
import { User, Code2, Cpu, GraduationCap, Laptop } from "lucide-react";

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const cards = [
    {
      icon: <GraduationCap size={24} className="text-primary" />,
      title: "Computer Engineering Student",
      desc: "Pursuing Bachelor of Engineering at Chandigarh University (2025-2028); completed Diploma in Computer Engineering (2023-2025).",
    },
    {
      icon: <Cpu size={24} className="text-secondary" />,
      title: "DSA Enthusiast",
      desc: "Strong interest in Data Structures and Algorithms. Continuously solving problems to optimize code efficiency.",
    },
    {
      icon: <Laptop size={24} className="text-accent" />,
      title: "Web Developer",
      desc: "Crafting beautiful, responsive, and highly interactive web experiences using modern technologies.",
    },
    {
      icon: <Code2 size={24} className="text-primary" />,
      title: "Continuous Learner",
      desc: "Always exploring new tech stacks and methodologies to stay ahead in the ever-evolving tech landscape.",
    },
  ];

  return (
    <section id="about" className="py-24 relative w-full px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
        className="flex flex-col md:flex-row gap-16 items-center"
      >
        <motion.div variants={itemVariants} className="w-full md:w-1/2">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-foreground flex items-center gap-4">
            <span className="text-primary text-xl font-mono">01.</span>
            About Me
            <div className="h-[1px] bg-muted/30 flex-grow ml-4"></div>
          </h2>
          
          <div className="text-muted space-y-4 text-lg font-light leading-relaxed">
            <p>
              Hello! I'm <span className="text-primary font-medium">Aditya Bhardwaj</span>, a passionate Bachelor of Engineering student at <span className="text-secondary font-medium">Chandigarh University</span> (2025 - 2028). I enjoy creating highly interactive and functional things that live on the internet. My journey in tech started with a diploma in Computer Engineering (2023 - 2025), which laid a strong foundation in computer science and programming.
            </p>
            <p>
              Currently, I'm focusing on strengthening my core computer science fundamentals through <span className="text-secondary font-medium">Data Structures & Algorithms</span> while simultaneously building modern, performant web applications.
            </p>
            <p>
              When I'm not writing code or tackling complex LeetCode problems, you can find me exploring new UI/UX design trends or learning about the latest developments in the JavaScript ecosystem.
            </p>
          </div>
        </motion.div>

        <motion.div variants={itemVariants} className="w-full md:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {cards.map((card, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -10, scale: 1.02 }}
              className="glass p-6 rounded-2xl flex flex-col gap-4 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-primary/10 to-transparent rounded-bl-full -z-10 transition-transform duration-500 group-hover:scale-150"></div>
              <div className="bg-background/50 w-12 h-12 rounded-xl flex items-center justify-center border border-white/5">
                {card.icon}
              </div>
              <h3 className="text-xl font-semibold text-foreground">{card.title}</h3>
              <p className="text-sm text-muted">{card.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}
