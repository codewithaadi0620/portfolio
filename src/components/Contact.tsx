"use client";

import { motion } from "framer-motion";
import { Terminal, Link, Mail, Send } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      alert("Message sent successfully!");
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 relative w-full px-6 lg:px-8 max-w-4xl mx-auto mb-20">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h2 className="text-3xl md:text-5xl font-bold mb-6 text-foreground flex items-center justify-center gap-4">
          <span className="text-primary text-xl font-mono">06.</span>
          Get In Touch
        </h2>
        <p className="text-muted max-w-xl mx-auto">
          Whether you have a question, a project idea, or just want to say hi, I'll try my best to get back to you!
        </p>
      </motion.div>

      <div className="flex flex-col md:flex-row gap-12">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="w-full md:w-1/3 flex flex-col gap-6"
        >
          <a href="mailto:adityabhardwaj125044@gmail.com" className="glass p-6 rounded-2xl flex flex-col items-center gap-4 hover:border-primary/50 transition-colors group cursor-none">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Mail className="text-primary" />
            </div>
            <span className="text-foreground font-medium">Email Me</span>
          </a>
          <a href="https://linkedin.com/in/aditya-bhardwaj0620" target="_blank" rel="noopener noreferrer" className="glass p-6 rounded-2xl flex flex-col items-center gap-4 hover:border-secondary/50 transition-colors group cursor-none">
            <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Link className="text-secondary" />
            </div>
            <span className="text-foreground font-medium">LinkedIn</span>
          </a>
          <a href="https://github.com/codewithaadi0620" target="_blank" rel="noopener noreferrer" className="glass p-6 rounded-2xl flex flex-col items-center gap-4 hover:border-accent/50 transition-colors group cursor-none">
            <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Terminal className="text-accent" />
            </div>
            <span className="text-foreground font-medium">GitHub</span>
          </a>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="w-full md:w-2/3"
        >
          <form onSubmit={handleSubmit} className="glass p-8 rounded-2xl flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="text-sm font-medium text-muted">Name</label>
              <input 
                type="text" 
                id="name" 
                required
                className="w-full bg-background/50 border border-white/10 rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-primary transition-colors"
                placeholder="John Doe"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-sm font-medium text-muted">Email</label>
              <input 
                type="email" 
                id="email" 
                required
                className="w-full bg-background/50 border border-white/10 rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-primary transition-colors"
                placeholder="john@example.com"
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="message" className="text-sm font-medium text-muted">Message</label>
              <textarea 
                id="message" 
                required
                rows={5}
                className="w-full bg-background/50 border border-white/10 rounded-lg px-4 py-3 text-foreground focus:outline-none focus:border-primary transition-colors resize-none"
                placeholder="Hello Aditya..."
              />
            </div>
            <button 
              type="submit" 
              disabled={isSubmitting}
              className="w-full bg-primary text-background font-bold py-4 rounded-lg flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors disabled:opacity-70"
            >
              {isSubmitting ? (
                <motion.div 
                  animate={{ rotate: 360 }} 
                  transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                  className="w-5 h-5 border-2 border-background border-t-transparent rounded-full"
                />
              ) : (
                <>
                  Send Message <Send size={18} />
                </>
              )}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
