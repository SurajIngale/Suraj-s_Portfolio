import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { 
  MousePointer, Repeat, History, ShieldAlert,
  Bell, Share2, UserCheck, Eye, ShieldCheck,
  Sparkles, Rocket, Zap
} from 'lucide-react';

const enhancements = [
  { 
    id: 1,
    icon: MousePointer, 
    title: "Visual Click & Interaction", 
    desc: "Aura will click, scroll, select, and type on screen like a human using advanced vision models.",
    size: "large",
    color: "primary"
  },
  { 
    id: 2,
    icon: Repeat, 
    title: "Multi-Step Automation", 
    desc: "Perform complete workflows: search → select → fill → submit without interruption.",
    size: "medium",
    color: "blue"
  },
  { 
    id: 3,
    icon: History, 
    title: "Context Memory", 
    desc: "Remembers what's on screen and continues tasks naturally.",
    size: "medium",
    color: "purple"
  },
  { 
    id: 4,
    icon: ShieldAlert, 
    title: "Safe Action Mode", 
    desc: "Asks for explicit confirmation before sensitive actions like payments or deletes.",
    size: "small",
    color: "orange"
  },
  { 
    id: 5,
    icon: Bell, 
    title: "Background Monitoring", 
    desc: "Watches the screen and notifies you only when something critical happens.",
    size: "medium",
    color: "green"
  },
  { 
    id: 6,
    icon: Share2, 
    title: "Cross-App Intelligence", 
    desc: "Moves data between applications automatically.",
    size: "small",
    color: "primary"
  },
  { 
    id: 7,
    icon: UserCheck, 
    title: "Ecosystem Stickiness", 
    desc: "Aura learns your behavioral patterns over time, becoming indispensable to your daily workflow.",
    size: "medium",
    color: "blue"
  },
  { 
    id: 8,
    icon: Eye, 
    title: "Voice + Vision Fusion", 
    desc: "Understands both spoken intent and visual context simultaneously.",
    size: "large",
    color: "purple"
  },
  { 
    id: 9,
    icon: ShieldCheck, 
    title: "Enterprise Policy Control", 
    desc: "Admin-defined limits and permissions for secure deployment.",
    size: "medium",
    color: "green"
  }
];

const colorMap: Record<string, { bg: string; text: string; border: string; glow: string }> = {
  primary: { bg: 'bg-primary/10', text: 'text-primary-light', border: 'border-primary/30', glow: 'rgba(0,212,200,0.4)' },
  blue: { bg: 'bg-blue-500/10', text: 'text-blue-400', border: 'border-blue-500/30', glow: 'rgba(59,130,246,0.4)' },
  purple: { bg: 'bg-purple-500/10', text: 'text-purple-400', border: 'border-purple-500/30', glow: 'rgba(168,85,247,0.4)' },
  orange: { bg: 'bg-orange-500/10', text: 'text-orange-400', border: 'border-orange-500/30', glow: 'rgba(249,115,22,0.4)' },
  green: { bg: 'bg-green-500/10', text: 'text-green-400', border: 'border-green-500/30', glow: 'rgba(34,197,94,0.4)' },
};

const SpotlightCard: React.FC<{
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
}> = ({ children, className = "", glowColor = "rgba(0,212,200,0.15)" }) => {
  const divRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!divRef.current) return;
    const div = divRef.current;
    const rect = div.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className={`relative rounded-3xl border border-white/5 bg-slate-900/40 backdrop-blur-xl overflow-hidden transition-all duration-500 hover:border-white/10 hover:bg-slate-900/60 ${className}`}
    >
      {/* Spotlight gradient effect */}
      <div
        className="pointer-events-none absolute -inset-px opacity-0 transition duration-500"
        style={{
          opacity,
          background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, ${glowColor}, transparent 40%)`,
        }}
      />
      <div className="relative h-full">{children}</div>
    </div>
  );
};

export const FutureEnhancements = () => {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0, 1, 1, 0]);

  return (
    <section id="future" ref={containerRef} className="relative py-32 bg-black overflow-hidden">
      
      {/* Background ambient effects */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(0,212,200,0.08)_0%,transparent_50%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_70%,rgba(168,85,247,0.06)_0%,transparent_50%)] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_100%,rgba(59,130,246,0.05)_0%,transparent_40%)] pointer-events-none" />

      <motion.div style={{ opacity }} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full border border-primary/20 mb-8"
          >
            <Rocket size={14} className="text-primary-light" />
            <span className="text-xs font-bold text-primary-light uppercase tracking-widest">Roadmap 2.0</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tighter"
          >
            What's Coming{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-light via-blue-400 to-purple-500">
              Next
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-slate-400 max-w-3xl mx-auto leading-relaxed"
          >
            Aura is evolving rapidly. Here's a glimpse into the future capabilities of your intelligent operating layer.
          </motion.p>
        </div>

        {/* Bento Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[minmax(200px,auto)]">
          {enhancements.map((item, index) => {
            const colors = colorMap[item.color] || colorMap.primary;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className={`
                  ${item.size === 'large' ? 'md:col-span-2' : ''}
                `}
              >
                <SpotlightCard className="h-full group" glowColor={colors.glow}>
                  <div className="p-8 h-full flex flex-col">
                    {/* Icon with glow */}
                    <div className="relative mb-6">
                      <div className={`w-14 h-14 rounded-2xl ${colors.bg} border ${colors.border} flex items-center justify-center ${colors.text} group-hover:scale-110 transition-all duration-500 shadow-lg`}>
                        <item.icon className="w-7 h-7" />
                      </div>
                      {/* Ambient glow behind icon on hover */}
                      <div 
                        className="absolute inset-0 rounded-2xl blur-2xl opacity-0 group-hover:opacity-60 transition-opacity duration-500 -z-10"
                        style={{ backgroundColor: colors.glow }}
                      />
                    </div>
                    
                    {/* Title */}
                    <h4 className={`text-xl font-bold text-white mb-3 group-hover:${colors.text} transition-colors duration-300`}>
                      {item.title}
                    </h4>
                    
                    {/* Description */}
                    <p className="text-slate-400 text-sm leading-relaxed flex-1 mb-6">
                      {item.desc}
                    </p>

                    {/* Status Badge */}
                    <div className="flex items-center justify-between">
                      <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full ${colors.bg} border ${colors.border}`}>
                        <Zap size={10} className={colors.text} />
                        <span className={`text-[10px] font-bold uppercase tracking-wider ${colors.text}`}>
                          In Development
                        </span>
                      </div>
                      <Sparkles size={16} className="text-slate-600 group-hover:text-primary-light transition-colors opacity-0 group-hover:opacity-100" />
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>

      </motion.div>

      {/* Criterion Label */}
      <div className="sticky bottom-4 z-[9999] group cursor-pointer ml-auto mr-5 w-fit">
        <div className="flex items-center gap-2 px-4 py-1 rounded-full bg-slate-900/60 backdrop-blur-xl border border-slate-700/50 shadow-[0_0_15px_rgba(0,138,127,0.1)] transition-all duration-500 ease-out group-hover:scale-105 group-hover:bg-slate-900/80 group-hover:border-primary/50 group-hover:shadow-[0_0_30px_rgba(0,138,127,0.4)]">
          <div className="transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110">
            <Rocket className="w-6 h-6 text-primary-light drop-shadow-[0_0_8px_rgba(0,138,127,0.5)]" />
          </div>
          <span className="text-lg font-bold tracking-[0.2em] bg-gradient-to-r from-white via-primary-light to-slate-300 bg-clip-text text-transparent drop-shadow-[0_0_5px_rgba(0,138,127,0.5)] transition-all duration-500 group-hover:drop-shadow-[0_0_12px_rgba(0,138,127,0.8)] group-hover:tracking-[0.25em]">
            Viability
          </span>
        </div>
      </div>
    </section>
  );
};
