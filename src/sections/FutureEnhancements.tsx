import React, { useRef, useState } from 'react';
import { motion, useScroll } from 'framer-motion';
import { 
  MousePointer, Repeat, History, ShieldAlert,
  Bell, Share2, UserCheck, Eye, ShieldCheck,
  ChevronRight, Sparkles
} from 'lucide-react';

const enhancements = [
  { 
    id: 1,
    icon: MousePointer, 
    title: "Visual Click & Interaction", 
    desc: "Aura will click, scroll, select, and type on screen like a human using advanced vision models.",
    size: "large" // Spans 2 cols
  },
  { 
    id: 2,
    icon: Repeat, 
    title: "Multi-Step Automation", 
    desc: "Perform complete workflows: search → select → fill → submit without interruption.",
    size: "medium"
  },
  { 
    id: 3,
    icon: History, 
    title: "Context Memory", 
    desc: "Remembers what's on screen and continues tasks naturally.",
    size: "medium"
  },
  { 
    id: 4,
    icon: ShieldAlert, 
    title: "Safe Action Mode", 
    desc: "Asks for explicit confirmation before sensitive actions like payments or deletes.",
    size: "small"
  },
  { 
    id: 5,
    icon: Bell, 
    title: "Background Monitoring", 
    desc: "Watches the screen and notifies you only when something critical happens.",
    size: "medium"
  },
  { 
    id: 6,
    icon: Share2, 
    title: "Cross-App Intelligence", 
    desc: "Moves data between applications automatically.",
    size: "small"
  },
  { 
    id: 7,
    icon: UserCheck, 
    title: "Personal Behavior Learning", 
    desc: "Learns your preferences and shortcuts over time.",
    size: "medium"
  },
  { 
    id: 8,
    icon: Eye, 
    title: "Voice + Vision Fusion", 
    desc: "Understands both spoken intent and visual context simultaneously.",
    size: "large"
  },
  { 
    id: 9,
    icon: ShieldCheck, 
    title: "Enterprise Policy Control", 
    desc: "Admin-defined limits and permissions.",
    size: "medium"
  }
];

const SpotlightCard: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = "" }) => {
  const divRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!divRef.current) return;
    
    const div = divRef.current;
    const rect = div.getBoundingClientRect();

    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handleMouseEnter = () => {
    setOpacity(1);
  };

  const handleMouseLeave = () => {
    setOpacity(0);
  };

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`relative rounded-3xl border border-slate-800 bg-slate-900/50 overflow-hidden ${className}`}
    >
      <div
        className="pointer-events-none absolute -inset-px opacity-0 transition duration-300"
        style={{
          opacity,
          background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(0,212,200,0.1), transparent 40%)`,
        }}
      />
      <div className="relative h-full">{children}</div>
    </div>
  );
};

export const FutureEnhancements = () => {
  const containerRef = useRef<HTMLElement>(null);
  useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  return (
    <section ref={containerRef} className="py-32 bg-slate-950 relative overflow-hidden">
      
      {/* Background Grids */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_800px_at_100%_200px,#00d4c81a,transparent)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1"
          >
            <div className="flex items-center gap-2 mb-4">
               <Sparkles className="w-5 h-5 text-primary animate-pulse" />
               <h2 className="text-primary font-mono text-sm tracking-wider uppercase">Roadmap 2.0</h2>
            </div>
            <h3 className="text-4xl md:text-5xl font-bold text-white mb-4">
              What's Coming <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-500">Next</span>
            </h3>
            <p className="text-slate-400 text-lg max-w-xl">
              Aura is evolving rapidly. Here is a glimpse into the future capabilities of your intelligent operating layer.
            </p>
          </motion.div>

          <motion.div
             initial={{ opacity: 0, x: 20 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
          >
             {/* Optional extra header content or stats could go here */}
          </motion.div>
        </div>

        {/* Bento Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[minmax(180px,auto)]">
            {enhancements.map((item, index) => (
                <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                    className={`
                        ${item.size === 'large' ? 'md:col-span-2' : ''}
                        ${item.size === 'medium' ? 'md:col-span-1' : ''}
                        ${item.size === 'small' ? 'md:col-span-1' : ''}
                    `}
                >
                    <SpotlightCard className="h-full group hover:border-slate-600/50 transition-colors">
                        <div className="p-8 h-full flex flex-col items-start">
                            <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-primary group-hover:scale-110 group-hover:bg-primary group-hover:text-black transition-all duration-300 mb-6">
                                <item.icon className="w-6 h-6" />
                            </div>
                            
                            <h4 className="text-xl font-bold text-white mb-3 group-hover:text-primary transition-colors">
                                {item.title}
                            </h4>
                            
                            <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-1">
                                {item.desc}
                            </p>

                            <div className="flex items-center text-xs font-mono text-slate-500 group-hover:text-white transition-colors">
                                <span>IN DEVELOPMENT</span>
                                <ChevronRight className="w-3 h-3 ml-1 opacity-0 group-hover:opacity-100 transform -translate-x-2 group-hover:translate-x-0 transition-all" />
                            </div>
                        </div>
                    </SpotlightCard>
                </motion.div>
            ))}
        </div>

      </div>
    </section>
  );
};
