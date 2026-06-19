"use client";

import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Code, TrendingUp, Target, Award } from "lucide-react";

function Counter({ from, to, duration = 2 }: { from: number; to: number; duration?: number }) {
  const [count, setCount] = useState(from);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let startTime: number;
      const step = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
        setCount(Math.floor(progress * (to - from) + from));
        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      };
      window.requestAnimationFrame(step);
    }
  }, [isInView, from, to, duration]);

  return <span ref={ref}>{count}</span>;
}

export default function LeetCode() {
  return (
    <section id="leetcode" className="py-24 relative w-full px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        <a 
          href="https://leetcode.com/u/Aadi0_1/" 
          target="_blank" 
          rel="noopener noreferrer"
          className="group flex items-center justify-center gap-4 mb-16 hover:opacity-80 transition-opacity"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-foreground flex items-center gap-4">
            <span className="text-[#ffa116] text-xl font-mono">05.</span>
            LeetCode Stats
          </h2>
          <svg className="w-6 h-6 text-muted group-hover:text-[#ffa116] transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
        </a>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {/* Total Solved */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="glass p-6 rounded-2xl border border-white/5 flex flex-col items-center justify-center text-center gap-3 relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-[#ffa116]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <Code className="text-[#ffa116] w-8 h-8" />
            <span className="text-4xl font-bold text-foreground">
              <Counter from={0} to={50} />+
            </span>
            <span className="text-sm text-muted">Problems Solved</span>
          </motion.div>

          {/* Easy */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="glass p-6 rounded-2xl border border-[#00b8a3]/20 flex flex-col items-center justify-center text-center gap-3"
          >
            <Target className="text-[#00b8a3] w-8 h-8" />
            <span className="text-4xl font-bold text-[#00b8a3]">
              <Counter from={0} to={30} />
            </span>
            <span className="text-sm text-muted">Easy</span>
          </motion.div>

          {/* Medium */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="glass p-6 rounded-2xl border border-[#ffc01e]/20 flex flex-col items-center justify-center text-center gap-3"
          >
            <TrendingUp className="text-[#ffc01e] w-8 h-8" />
            <span className="text-4xl font-bold text-[#ffc01e]">
              <Counter from={0} to={15} />
            </span>
            <span className="text-sm text-muted">Medium</span>
          </motion.div>

          {/* Hard */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="glass p-6 rounded-2xl border border-[#ff375f]/20 flex flex-col items-center justify-center text-center gap-3"
          >
            <Award className="text-[#ff375f] w-8 h-8" />
            <span className="text-4xl font-bold text-[#ff375f]">
              <Counter from={0} to={5} />
            </span>
            <span className="text-sm text-muted">Hard</span>
          </motion.div>
        </div>

        {/* Heatmap Mock */}
        <div className="glass p-8 rounded-2xl border border-white/5 w-full overflow-hidden">
          <h3 className="text-xl font-bold text-foreground mb-6">Activity Heatmap</h3>
          <div className="flex gap-1 overflow-x-auto pb-4">
            {Array.from({ length: 52 }).map((_, weekIdx) => (
              <div key={weekIdx} className="flex flex-col gap-1">
                {Array.from({ length: 7 }).map((_, dayIdx) => {
                  const intensity = Math.random();
                  let colorClass = "bg-[#2c2c2c]"; // empty
                  if (intensity > 0.9) colorClass = "bg-[#ffa116]";
                  else if (intensity > 0.7) colorClass = "bg-[#ffa116]/80";
                  else if (intensity > 0.5) colorClass = "bg-[#ffa116]/60";
                  else if (intensity > 0.3) colorClass = "bg-[#ffa116]/40";

                  return (
                    <motion.div
                      key={dayIdx}
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: (weekIdx * 0.01) + (dayIdx * 0.01) }}
                      className={`w-3 h-3 rounded-sm ${colorClass} hover:ring-2 hover:ring-white transition-all`}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </div>

      </motion.div>
    </section>
  );
}
