"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState, useRef } from "react";

const hackCommands = [
  "guest@adityabhardwaj:~$ sudo ./bypass_firewall.sh --target=cu_networks",
  "[WARNING] SECURE PORTS BLOCKED. INITIATING PACKET INJECTION...",
  "[*] Spoofing IP address: 192.168.43.102 -> Chandigarh University IP Gateway",
  "[*] Injecting payload (MERN_Stack_Bypass.bin) at socket port 8080...",
  "PROGRESS: 25% | 50% | 75% | BYPASS SUCCESSFUL!",
  "guest@adityabhardwaj:~$ sudo ./decrypt_skills.py --user=aditya",
  "[*] Decrypting technical core capabilities...",
  "[*] Languages resolved: JavaScript, TypeScript, Python, HTML, CSS",
  "[*] Frameworks resolved: React, Next.js, Node.js, Express, MongoDB, Tailwind",
  "guest@adityabhardwaj:~$ fetch --statistics=leetcode --profile=Aadi0_1",
  "[*] Fetching competitive programming stats via LeetCode API...",
  "[*] Solved count matches database query: 238 problems resolved.",
  "guest@adityabhardwaj:~$ load --assets=cyber_shield --visualizer=dsa",
  "[*] Compiling CyberShield Firewall and AI-IDS engine algorithms...",
  "[*] Visualizer grid mapped successfully. Frame buffers active.",
  "guest@adityabhardwaj:~$ sudo systemctl start portfolio.service",
  "SERVICE STATUS: 100% OPERATIONAL. UPLINK IS SECURE.",
];

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);
  const [typedCommand, setTypedCommand] = useState("");
  const [hexDumpLeft, setHexDumpLeft] = useState<string[]>([]);
  const [hexDumpRight, setHexDumpRight] = useState<string[]>([]);
  const [scrambledTitle, setScrambledTitle] = useState("");
  
  // CAPTCHA States
  const [showCaptcha, setShowCaptcha] = useState(false);
  const [captchaCode, setCaptchaCode] = useState("");
  const [userInput, setUserInput] = useState("");
  const [captchaError, setCaptchaError] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const captchaCanvasRef = useRef<HTMLCanvasElement>(null);

  // 1. Matrix Digital Background Rain
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    const fontSize = 11;
    const columns = Math.floor(width / fontSize);
    const drops: number[] = Array(columns).fill(1);

    const draw = () => {
      ctx.fillStyle = "rgba(3, 5, 13, 0.08)";
      ctx.fillRect(0, 0, width, height);

      ctx.fillStyle = "rgba(0, 255, 102, 0.07)";
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const text = Math.random() > 0.5 ? "1" : "0";
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        ctx.fillText(text, x, y);

        if (y > height && Math.random() > 0.98) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };

    const interval = setInterval(draw, 35);
    return () => {
      clearInterval(interval);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // 2. Continuous Hex Dump Generation
  useEffect(() => {
    const generateHex = () => {
      const arr = [];
      for (let i = 0; i < 20; i++) {
        const addr = "0x" + Math.floor(Math.random() * 0xffffffff).toString(16).padStart(8, "0").toUpperCase();
        const bytes = Array.from({ length: 4 }, () => 
          Math.floor(Math.random() * 256).toString(16).padStart(2, "0").toUpperCase()
        ).join(" ");
        arr.push(`${addr}  ${bytes}`);
      }
      return arr;
    };

    setHexDumpLeft(generateHex());
    setHexDumpRight(generateHex());

    const interval = setInterval(() => {
      setHexDumpLeft(generateHex());
      setHexDumpRight(generateHex());
    }, 100);

    return () => clearInterval(interval);
  }, []);

  // 3. Auto Typing Prompts and Logs
  useEffect(() => {
    let logIndex = 0;
    let charIndex = 0;
    let timer: NodeJS.Timeout;

    const handleLogging = () => {
      if (logIndex < hackCommands.length) {
        const currentLine = hackCommands[logIndex];
        
        if (currentLine.startsWith("guest@adityabhardwaj")) {
          if (charIndex <= currentLine.length) {
            setTypedCommand(currentLine.substring(0, charIndex));
            charIndex++;
            timer = setTimeout(handleLogging, 15 + Math.random() * 20);
          } else {
            setLogs((prev) => [...prev, currentLine]);
            setTypedCommand("");
            charIndex = 0;
            logIndex++;
            timer = setTimeout(handleLogging, 120);
          }
        } else {
          setLogs((prev) => [...prev, currentLine]);
          logIndex++;
          timer = setTimeout(handleLogging, 80 + Math.random() * 100);
        }
      }
    };

    handleLogging();
    return () => clearTimeout(timer);
  }, []);

  // 4. Loading Progress Track up to 100% -> Trigger Captcha
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setShowCaptcha(true), 600); // Trigger Captcha once loaded
          return 100;
        }
        return prev + Math.floor(Math.random() * 4) + 1;
      });
    }, 45);

    return () => clearInterval(interval);
  }, []);

  // 5. Scrambled Text Decryption Simulation
  useEffect(() => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+{}|:<>?";
    const target = "ADITYA_BHARDWAJ_PORTFOLIO_DECRYPTED";
    let iterations = 0;

    const interval = setInterval(() => {
      setScrambledTitle(
        target
          .split("")
          .map((char, index) => {
            if (char === "_") return " ";
            if (index < iterations) return target[index];
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join("")
      );

      if (iterations >= target.length) {
        clearInterval(interval);
      }
      iterations += 0.5;
    }, 40);

    return () => clearInterval(interval);
  }, []);

  // 6. Generate and Draw CAPTCHA Image
  const generateCaptcha = () => {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // Omit confusing chars (0, O, 1, I)
    let code = "";
    for (let i = 0; i < 5; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setCaptchaCode(code);
    setUserInput("");
    setCaptchaError(false);
  };

  useEffect(() => {
    if (showCaptcha) {
      generateCaptcha();
    }
  }, [showCaptcha]);

  useEffect(() => {
    const canvas = captchaCanvasRef.current;
    if (!canvas || !captchaCode) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Reset Canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#040e09";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Grid noise lines in background
    ctx.strokeStyle = "rgba(0, 255, 102, 0.25)";
    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      ctx.moveTo(Math.random() * canvas.width, Math.random() * canvas.height);
      ctx.lineTo(Math.random() * canvas.width, Math.random() * canvas.height);
      ctx.stroke();
    }

    // Alphanumeric CAPTCHA text styling
    ctx.font = "bold 26px monospace";
    ctx.fillStyle = "#00ff66";
    ctx.textBaseline = "middle";

    // Draw characters with random angles & offsets
    const space = canvas.width / (captchaCode.length + 1);
    for (let i = 0; i < captchaCode.length; i++) {
      const char = captchaCode[i];
      const x = space * (i + 1) + (Math.random() - 0.5) * 6;
      const y = canvas.height / 2 + (Math.random() - 0.5) * 6;
      const angle = (Math.random() - 0.5) * 0.4; // random tilt

      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      // Draw with slight shadow for hacker matrix look
      ctx.shadowColor = "#00ff66";
      ctx.shadowBlur = 8;
      ctx.fillText(char, -10, 0);
      ctx.restore();
    }

    // Dot noise particles
    ctx.fillStyle = "rgba(0, 255, 102, 0.5)";
    for (let i = 0; i < 40; i++) {
      ctx.fillRect(Math.random() * canvas.width, Math.random() * canvas.height, 2, 2);
    }
  }, [captchaCode]);

  // Handle Captcha Verification
  const verifyCaptcha = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    
    if (userInput.toUpperCase() === captchaCode) {
      setIsUnlocked(true);
      
      // Trigger Web Speech API voice greeting
      if ("speechSynthesis" in window) {
        try {
          window.speechSynthesis.cancel(); // Clear any pending speech queue
          const greetingText = "Access granted. Uplink established. Welcome, user.";
          const utterance = new SpeechSynthesisUtterance(greetingText);
          utterance.rate = 0.95; // Slightly slower for futuristic tech pacing
          utterance.pitch = 0.9;  // Slightly deeper tone

          // Retrieve available voices and select a high-quality English voice
          const voices = window.speechSynthesis.getVoices();
          const preferredVoice = 
            voices.find(v => v.lang.startsWith("en") && v.name.includes("Natural")) ||
            voices.find(v => v.lang.startsWith("en") && v.name.includes("Google")) ||
            voices.find(v => v.lang.startsWith("en"));
            
          if (preferredVoice) {
            utterance.voice = preferredVoice;
          }

          window.speechSynthesis.speak(utterance);
        } catch (error) {
          console.error("Speech Synthesis failed:", error);
        }
      }

      setTimeout(onComplete, 2200); // Allow time for voice to complete before transition
    } else {
      setCaptchaError(true);
      setLogs((prev) => [...prev, "[ERROR] CAPTCHA CODE MISMATCH. BYPASS DENIED."]);
      generateCaptcha();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, filter: "brightness(2) blur(10px)" }}
      transition={{ duration: 0.8 }}
      className="fixed inset-0 z-[1000] bg-[#02040a] text-[#00ff66] flex flex-col items-center justify-between p-6 md:p-8 font-mono select-none"
    >
      {/* Matrix Background rain */}
      <canvas ref={canvasRef} className="absolute inset-0 z-0 pointer-events-none" />

      {/* CRT scanlines */}
      <div className="absolute inset-0 bg-scanlines opacity-[0.05] pointer-events-none z-10" />

      {/* Header bar: Cyber System Stats */}
      <div className="relative z-10 w-full flex justify-between items-center text-[10px] text-[#00ff66]/70 border-b border-[#00ff66]/10 pb-3">
        <div className="flex gap-4">
          <span>UPLINK: ACTIVE</span>
          <span className="hidden sm:inline">ADDR: 192.168.43.102</span>
          <span>ENCRYPTION: SHA-512</span>
        </div>
        <div className="flex gap-2 items-center">
          <span className="w-2 h-2 rounded-full bg-[#00ff66] animate-pulse" />
          <span>PORTFOLIO OS v2.04</span>
        </div>
      </div>

      {/* Main Container */}
      <div className="relative z-10 w-full flex-grow flex flex-col lg:flex-row items-center justify-center gap-8 py-6 overflow-hidden">
        
        {/* Left Side: Hex Memory Heap Scroll */}
        <div className="hidden lg:flex flex-col gap-1 w-64 text-[9px] text-[#00ff66]/25 border border-[#00ff66]/10 rounded-xl p-4 bg-[#03060f]/60 backdrop-blur-md h-[90%] overflow-hidden">
          <div className="border-b border-[#00ff66]/10 pb-1 mb-2 text-[#00ff66]/50 font-bold uppercase tracking-wider text-center">
            LIVE_STACK_HEAP_MONITOR
          </div>
          {hexDumpLeft.map((hex, idx) => (
            <div key={idx} className="truncate">{hex}</div>
          ))}
        </div>

        {/* Central Hacker Terminal Window */}
        <div className="flex-1 max-w-3xl w-full flex flex-col h-full bg-[#03060d]/90 border border-[#00ff66]/30 rounded-2xl p-5 md:p-6 shadow-[0_0_40px_rgba(0,255,102,0.15)] relative overflow-hidden">
          
          {/* Decrypting Scrambled Title Banner */}
          <div className="text-center font-bold text-sm tracking-widest text-[#00ff66]/90 bg-[#00ff66]/5 border border-[#00ff66]/20 py-2 rounded-lg mb-4">
            {scrambledTitle}
          </div>

          {/* ASCII Art Logo */}
          <pre className="text-[7px] md:text-[9px] leading-tight text-cyan-400 font-bold text-center mb-4 select-none opacity-80">
{`   _    ____  ___ _____   __ _   
  / \\  |  _ \\|_ _|_   _| / _\` |  
 / _ \\ | | | || |  | |  | (_| |  
/ ___ \\| |_| || |  | |   \\__,_|  
/_/   \\_\\____/|___| |_|          `}
          </pre>

          {/* Log Outputs Panel */}
          <div className="flex-grow overflow-y-auto text-xs space-y-2 pr-2 scrollbar-thin text-left select-text h-48 md:h-64">
            {logs.map((log, idx) => {
              const isCommand = log.startsWith("guest@adityabhardwaj");
              const isWarning = log.includes("[WARNING]") || log.includes("[ERROR]");
              const isSuccess = log.includes("[OK]") || log.includes("SUCCESSFUL") || log.includes("RESOLVED") || log.includes("GRANTED");
              return (
                <div 
                  key={idx} 
                  className={`leading-relaxed ${
                    isCommand ? "text-cyan-400 font-bold" : isWarning ? "text-red-400" : isSuccess ? "text-[#00ff66]" : "text-white/60"
                  }`}
                >
                  {log}
                </div>
              );
            })}
            
            {/* Blinking typing command line */}
            {typedCommand && (
              <div className="text-cyan-400 font-bold leading-relaxed">
                {typedCommand}
                <span className="inline-block w-2 h-4 bg-cyan-400 ml-1 animate-pulse" />
              </div>
            )}
          </div>

          {/* Progress Bar & Decrypted Status */}
          <div className="mt-4 border-t border-[#00ff66]/20 pt-4 flex flex-col gap-2">
            <div className="flex justify-between items-center text-xs font-bold tracking-widest uppercase">
              <span>DECRYPTING CORE...</span>
              <span className="text-cyan-400 animate-pulse">{progress}%</span>
            </div>

            {/* Glowing Laser Progress Line */}
            <div className="h-3 w-full bg-[#040e09] border border-[#00ff66]/30 rounded-md overflow-hidden p-[2px]">
              <motion.div 
                className="h-full bg-gradient-to-r from-[#00aa3e] to-[#00ff66] shadow-[0_0_15px_#00ff66]"
                style={{ width: `${progress}%` }}
                transition={{ ease: "easeOut" }}
              />
            </div>
          </div>

          {/* Interactive CAPTCHA Overlay (when progress hits 100%) */}
          {showCaptcha && !isUnlocked && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 bg-[#02040a]/95 flex flex-col items-center justify-center border border-[#00ff66] m-4 rounded-xl shadow-[0_0_40px_rgba(0,255,102,0.35)] z-40 p-6"
            >
              <div className="w-full max-w-xs text-center space-y-4">
                <div className="text-xs font-bold uppercase tracking-widest text-cyan-400">
                  [ HOST CHALLENGE PROTOCOL ]
                </div>
                <div className="text-[10px] text-white/60">
                  Verify human identity to establish secure uplink.
                </div>

                {/* CAPTCHA Canvas drawing */}
                <div className="flex justify-center items-center gap-3">
                  <canvas 
                    ref={captchaCanvasRef} 
                    width="180" 
                    height="50" 
                    className="border border-[#00ff66]/30 rounded-lg shadow-[0_0_10px_rgba(0,255,102,0.1)]"
                  />
                  <button 
                    type="button" 
                    onClick={generateCaptcha} 
                    className="text-[10px] border border-[#00ff66]/30 hover:border-[#00ff66] px-2 py-1 rounded bg-[#00ff66]/5 active:scale-95 transition-all text-[#00ff66]/80 hover:text-[#00ff66]"
                  >
                    REFRESH
                  </button>
                </div>

                {/* Verification Form */}
                <form onSubmit={verifyCaptcha} className="space-y-3">
                  <input
                    type="text"
                    maxLength={5}
                    value={userInput}
                    onChange={(e) => {
                      setUserInput(e.target.value.toUpperCase());
                      setCaptchaError(false);
                    }}
                    placeholder="ENTER CAPTCHA CODE"
                    className={`w-full text-center tracking-[0.3em] font-mono text-sm py-2 bg-black border ${
                      captchaError ? "border-red-500 shadow-[0_0_10px_rgba(239,68,68,0.2)] text-red-400" : "border-[#00ff66]/30 focus:border-[#00ff66] text-[#00ff66]"
                    } rounded-lg outline-none transition-all uppercase placeholder:tracking-[0.1em] placeholder:text-[10px] placeholder:text-[#00ff66]/30`}
                    autoFocus
                  />
                  
                  {captchaError && (
                    <div className="text-[9px] text-red-400 font-bold uppercase tracking-wider">
                      ACCESS DENIED: TRY AGAIN
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full bg-[#00ff66]/10 border border-[#00ff66]/40 hover:bg-[#00ff66]/20 hover:border-[#00ff66] text-[#00ff66] font-bold text-xs uppercase py-2.5 rounded-lg tracking-widest transition-all active:scale-95 shadow-[0_0_10px_rgba(0,255,102,0.15)]"
                  >
                    BYPASS GATEWAY
                  </button>
                </form>
              </div>
            </motion.div>
          )}

          {/* Access Granted Glitch Overlay (when CAPTCHA is solved) */}
          {isUnlocked && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 bg-[#02040a]/95 flex flex-col items-center justify-center border border-[#00ff66] m-4 rounded-xl shadow-[0_0_50px_rgba(0,255,102,0.4)] z-50 p-6"
            >
              <div className="text-center space-y-4">
                <motion.div
                  animate={{ scale: [1, 1.08, 1], rotate: [0, -1, 1, 0] }}
                  transition={{ duration: 0.4, repeat: Infinity }}
                  className="text-3xl font-extrabold tracking-widest text-[#00ff66] border-2 border-[#00ff66] px-8 py-4 rounded-lg bg-[#00ff66]/5 shadow-[0_0_35px_rgba(0,255,102,0.3)] font-mono"
                >
                  ACCESS GRANTED
                </motion.div>
                
                <div className="text-[10px] font-semibold tracking-[0.25em] text-cyan-400 uppercase">
                  [ SECURE SYSTEM UPLINK ESTABLISHED ]
                </div>
                
                <div className="text-[9px] text-[#00ff66]/60 uppercase tracking-widest animate-pulse">
                  INITIALIZING CORE SYSTEM INTERFACE...
                </div>
              </div>
            </motion.div>
          )}

        </div>

        {/* Right Side: Network Packet Hex Dump */}
        <div className="hidden lg:flex flex-col gap-1 w-64 text-[9px] text-[#00ff66]/25 border border-[#00ff66]/10 rounded-xl p-4 bg-[#03060f]/60 backdrop-blur-md h-[90%] overflow-hidden">
          <div className="border-b border-[#00ff66]/10 pb-1 mb-2 text-[#00ff66]/50 font-bold uppercase tracking-wider text-center">
            SYS_SOCKET_CONNECTIONS
          </div>
          {hexDumpRight.map((hex, idx) => (
            <div key={idx} className="truncate">SOCKET_PACKET_ADDR_{idx}: {hex}</div>
          ))}
        </div>

      </div>

      {/* Footer bar */}
      <div className="relative z-10 w-full text-center text-[9px] text-[#00ff66]/40 border-t border-[#00ff66]/10 pt-3">
        SECURE LINK: LOCALHOST:3000 | PRE-BYPASS CERTIFICATE ISSUED BY ADITYA BHARDWAJ
      </div>

    </motion.div>
  );
}
