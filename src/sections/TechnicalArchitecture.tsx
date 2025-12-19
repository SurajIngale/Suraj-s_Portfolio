import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Cpu, Zap, Globe, Mic, Shield, Server, Share2 } from 'lucide-react';

export const TechnicalArchitecture: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  const y1 = useTransform(smoothProgress, [0, 1], [0, -100]);
  const y2 = useTransform(smoothProgress, [0, 1], [0, -50]);
  const opacity = useTransform(smoothProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const scale = useTransform(smoothProgress, [0, 0.2], [0.9, 1]);

  const techStack = [
    { icon: <Globe className="w-5 h-5" />, label: 'Frontend', value: 'Electron', color: 'text-blue-400' },
    { icon: <Cpu className="w-5 h-5" />, label: 'LLM Core', value: 'Gemini Live', color: 'text-primary-light' },
    { icon: <Mic className="w-5 h-5" />, label: 'Audio', value: 'Web Audio API', color: 'text-green-400' },
    { icon: <Share2 className="w-5 h-5" />, label: 'TTS', value: 'ElevenLabs', color: 'text-purple-400' },
    { icon: <Server className="w-5 h-5" />, label: 'Execution', value: 'MCP Server', color: 'text-orange-400' },
    { icon: <Zap className="w-5 h-5" />, label: 'Transport', value: 'WebSocket', color: 'text-yellow-400' },
  ];

  return (
    <section 
      id="architecture"
      ref={containerRef}
      className="relative py-32 bg-black overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(0,212,200,0.05)_0%,transparent_70%)]" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
           style={{ opacity, scale }}
           className="flex flex-col items-center"
        >
          {/* Header */}
          <div className="text-center mb-20 max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full border border-primary/20 mb-6"
            >
              <Shield size={14} className="text-primary-light" />
              <span className="text-xs font-bold text-primary-light uppercase tracking-widest">Technical Excellence</span>
            </motion.div>
            
            <h2 className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tighter">
              Engineered for <span className="text-primary-light italic">Real-Time</span> Intelligence
            </h2>
            <p className="text-lg text-slate-400 leading-relaxed">
              Architecture, data flow, and decisions that make Aura fast, safe, and scalable.
            </p>
          </div>

          {/* Tech Stack Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 w-full mb-20">
            {techStack.map((tech, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-6 rounded-2xl bg-slate-900/40 border border-white/5 backdrop-blur-xl hover:border-primary/30 transition-all group"
              >
                <div className={`${tech.color} mb-4 group-hover:scale-110 transition-transform`}>
                  {tech.icon}
                </div>
                <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-1">{tech.label}</div>
                <div className="text-sm font-bold text-white whitespace-nowrap">{tech.value}</div>
              </motion.div>
            ))}
          </div>

          {/* Architecture Title */}
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl md:text-3xl font-bold text-white mb-20 tracking-tight"
          >
            Technical <span className="text-primary-light italic">Architecture</span>
          </motion.h3>

          {/* Architecture Image with Parallax */}
          <motion.div 
            style={{ y: y1 }}
            className="relative group w-full max-w-6xl pointer-events-none"
          >
            {/* Ambient Glow Surround */}
            <div className="absolute -inset-10 bg-primary/10 blur-[120px] rounded-full opacity-50 group-hover:opacity-100 transition duration-1000" />
            
            <motion.div
              style={{ y: y2 }}
              className="relative p-1 rounded-[2.5rem] bg-gradient-to-b from-white/10 to-transparent border border-white/10 shadow-2xl"
            >
              <img 
                src="public/assets/technical-architecture.png" 
                alt="Technical Architecture" 
                className="w-full h-auto rounded-[2.3rem] shadow-[0_0_100px_rgba(0,0,0,0.9)]"
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Criterion Label */}
      <div className="sticky bottom-4 z-[9999] group cursor-pointer ml-auto mr-5 w-fit">
        <div className="flex items-center gap-2 px-4 py-1 rounded-full bg-slate-900/60 backdrop-blur-xl border border-slate-700/50 shadow-[0_0_15px_rgba(0,138,127,0.1)] transition-all duration-500 ease-out group-hover:scale-105 group-hover:bg-slate-900/80 group-hover:border-primary/50 group-hover:shadow-[0_0_30px_rgba(0,138,127,0.4)]">
          <div className="transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110">
            <Cpu className="w-6 h-6 text-primary-light drop-shadow-[0_0_8px_rgba(0,138,127,0.5)]" />
          </div>
          <span className="text-lg font-bold tracking-[0.2em] bg-gradient-to-r from-white via-primary-light to-slate-300 bg-clip-text text-transparent drop-shadow-[0_0_5px_rgba(0,138,127,0.5)] transition-all duration-500 group-hover:drop-shadow-[0_0_12px_rgba(0,138,127,0.8)] group-hover:tracking-[0.25em]">
            Technical Excellence
          </span>
        </div>
      </div>
    </section>
  );
};

