import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
// import { FloatingWaves } from '../components/FloatingWaves';
import { Terminal, Cpu, Globe, Shield, Zap, FileCode, FolderOpen, Search, Command } from 'lucide-react';

export const Presentation: React.FC = () => {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"]
  });

  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  // --- Animations ---

  // Step 1: Enter Desktop (0 - 0.25)
  const desktopScale = useTransform(smoothProgress, [0, 0.2], [0.8, 1]);
  const desktopOpacity = useTransform(smoothProgress, [0, 0.1], [0, 1]);
  const waveOpacity = useTransform(smoothProgress, [0, 0.2, 0.8], [1, 0.5, 0]);
  
  // Step 2: True Sight (0.25 - 0.5)
  const scannerOpacity = useTransform(smoothProgress, [0.2, 0.25, 0.45, 0.5], [0, 1, 1, 0]);
  const scannerY = useTransform(smoothProgress, [0.2, 0.5], ['0%', '100%']);

  // Step 3: Native Intelligence (0.5 - 0.75)
  const editorY = useTransform(smoothProgress, [0.45, 0.55], ['100%', '0%']);
  const terminalY = useTransform(smoothProgress, [0.5, 0.6], ['100%', '0%']);
  const editorOpacity = useTransform(smoothProgress, [0.45, 0.55], [0, 1]);
  
  // Step 4: Automation (0.75 - 1.0)
  const panelScale = useTransform(smoothProgress, [0.7, 0.8], [0.9, 1]);
  const panelOpacity = useTransform(smoothProgress, [0.7, 0.8], [0, 1]);
  
  // Text Opacities
  const text1Opacity = useTransform(smoothProgress, [0, 0.1, 0.2, 0.25], [0, 1, 1, 0]);
  const text2Opacity = useTransform(smoothProgress, [0.25, 0.35, 0.45, 0.5], [0, 1, 1, 0]);
  const text3Opacity = useTransform(smoothProgress, [0.5, 0.6, 0.7, 0.75], [0, 1, 1, 0]);
  const text4Opacity = useTransform(smoothProgress, [0.75, 0.85, 0.95, 1], [0, 1, 1, 0]);

  return (
    <section ref={targetRef} className="relative h-[500vh] bg-slate-950">
      <div className="sticky top-0 h-screen overflow-hidden flex items-center justify-center">
        
        {/* Background Waves (Moved from Hero) */}
        <motion.div 
          style={{ opacity: waveOpacity }}
          className="absolute top-0 left-0 right-0 h-[300px] z-0 pointer-events-none"
        >
          {/* <FloatingWaves /> */}
        </motion.div>

        {/* Text Overlays */}
        <div className="absolute inset-0 z-50 pointer-events-none flex items-center justify-center">
          <motion.div style={{ opacity: text1Opacity }} className="text-center absolute">
            <h2 className="text-5xl md:text-7xl font-bold text-white mb-4 tracking-tight">
              AURA lives on your <span className="text-primary-light">desktop</span>.
            </h2>
          </motion.div>
          
          <motion.div style={{ opacity: text2Opacity }} className="text-center absolute">
            <h2 className="text-5xl md:text-7xl font-bold text-white mb-4 tracking-tight">
              She sees what <span className="text-primary-light">you see</span>.
            </h2>
            <p className="text-xl text-slate-400">Real-time multimodal analysis.</p>
          </motion.div>

          <motion.div style={{ opacity: text3Opacity }} className="text-center absolute">
            <h2 className="text-5xl md:text-7xl font-bold text-white mb-4 tracking-tight">
              Native <span className="text-primary-light">Intelligence</span>.
            </h2>
            <p className="text-xl text-slate-400">Zero friction. Infinite possibilities.</p>
          </motion.div>

          <motion.div style={{ opacity: text4Opacity }} className="text-center absolute">
            <h2 className="text-5xl md:text-7xl font-bold text-white mb-4 tracking-tight">
              From intent to <span className="text-primary-light">action</span>.
            </h2>
            <p className="text-xl text-slate-400">Instantly.</p>
          </motion.div>
        </div>

        {/* Desktop Environment */}
        <motion.div 
          style={{ scale: desktopScale, opacity: desktopOpacity }}
          className="relative w-[90%] h-[80%] max-w-6xl bg-slate-900/50 backdrop-blur-xl rounded-2xl border border-slate-800 shadow-2xl overflow-hidden z-10"
        >
          {/* Desktop Wallpaper/Grid */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)]" />
          
          {/* Top Bar */}
          <div className="absolute top-0 left-0 right-0 h-8 bg-slate-900/80 border-b border-slate-800 flex items-center px-4 justify-between z-20 backdrop-blur-md">
            <div className="flex gap-4 items-center">
              <div className="w-4 h-4 rounded-full bg-primary/20 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-primary" />
              </div>
              <div className="text-xs text-slate-300 font-medium">Finder</div>
              <div className="text-xs text-slate-500">File</div>
              <div className="text-xs text-slate-500">Edit</div>
              <div className="text-xs text-slate-500">View</div>
            </div>
            <div className="flex gap-3 text-slate-500 items-center">
              <Zap size={14} className="text-primary-light" />
              <span className="text-xs font-mono">100%</span>
              <Globe size={14} />
              <span className="text-xs font-mono">Dec 14 10:42 AM</span>
            </div>
          </div>

          {/* AURA Core (Center) */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-96 h-96 bg-primary/5 rounded-full blur-[100px] animate-pulse" />
            <div className="w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
            <Cpu className="text-primary/50 w-24 h-24 animate-pulse drop-shadow-[0_0_15px_rgba(0,138,127,0.5)]" />
          </div>

          {/* Step 2: Scanner Overlay */}
          <motion.div 
            style={{ opacity: scannerOpacity }}
            className="absolute inset-0 z-30 pointer-events-none"
          >
            <div className="absolute inset-0 border-[1px] border-primary/30 rounded-2xl m-4 shadow-[inset_0_0_50px_rgba(0,138,127,0.1)]" />
            <motion.div 
              style={{ top: scannerY }}
              className="absolute left-4 right-4 h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent shadow-[0_0_20px_rgba(0,138,127,0.8)]" 
            />
            <div className="absolute top-12 right-8 bg-slate-900/90 border border-primary/30 text-primary-light px-4 py-1.5 rounded-full text-xs font-mono flex items-center gap-2 shadow-lg shadow-primary/10">
              <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(239,68,68,0.5)]" />
              ANALYZING SCREEN CONTEXT...
            </div>
          </motion.div>

          {/* Step 3: Code Editor & Terminal */}
          <div className="absolute inset-0 p-12 pt-24 flex gap-6">
            {/* Code Editor */}
            <motion.div 
              style={{ y: editorY, opacity: editorOpacity }}
              className="flex-1 bg-[#1e1e1e]/95 backdrop-blur-xl rounded-xl border border-slate-700/50 overflow-hidden flex flex-col shadow-2xl shadow-black/50"
            >
              <div className="h-9 bg-[#252526] border-b border-slate-800 flex items-center px-4 gap-2 justify-between">
                <div className="flex items-center gap-2">
                  <FileCode size={14} className="text-blue-400" />
                  <span className="text-xs text-slate-300">aura_engine.tsx</span>
                </div>
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/20" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/20" />
                  <div className="w-3 h-3 rounded-full bg-green-500/20" />
                </div>
              </div>
              <div className="p-6 font-mono text-sm text-slate-300 space-y-3 opacity-90 leading-relaxed">
                <div className="flex gap-4"><span className="text-slate-600 select-none">1</span> <span>import <span className="text-purple-400">React</span> from 'react';</span></div>
                <div className="flex gap-4"><span className="text-slate-600 select-none">2</span> <span></span></div>
                <div className="flex gap-4"><span className="text-slate-600 select-none">3</span> <span>export const <span className="text-yellow-400">AuraEngine</span> = () ={'>'} {'{'}</span></div>
                <div className="flex gap-4"><span className="text-slate-600 select-none">4</span> <span className="pl-4"><span className="text-purple-400">const</span> intelligence = <span className="text-blue-400">useAI</span>();</span></div>
                <div className="flex gap-4"><span className="text-slate-600 select-none">5</span> <span className="pl-4">return (</span></div>
                <div className="flex gap-4"><span className="text-slate-600 select-none">6</span> <span className="pl-8">{'<'}div className="<span className="text-green-400">neural-link</span>"{'>'}</span></div>
                <div className="flex gap-4"><span className="text-slate-600 select-none">7</span> <span className="pl-12">{'<'}Core processing={'{'}<span className="text-blue-400">true</span>{'}'} /{' >'}</span></div>
                <div className="flex gap-4"><span className="text-slate-600 select-none">8</span> <span className="pl-8">{'<'}/div{'>'}</span></div>
                <div className="flex gap-4"><span className="text-slate-600 select-none">9</span> <span className="pl-4">);</span></div>
                <div className="flex gap-4"><span className="text-slate-600 select-none">10</span> <span>{'}'}</span></div>
              </div>
              
              {/* Floating Command Card */}
              <div className="absolute bottom-8 right-8 bg-slate-800/90 backdrop-blur-md border border-slate-600/50 p-4 rounded-xl shadow-2xl flex items-center gap-4 animate-bounce-subtle">
                <div className="w-10 h-10 bg-primary/20 rounded-full flex items-center justify-center border border-primary/20">
                   <Zap size={20} className="text-primary-light" />
                </div>
                <div>
                  <div className="text-xs text-slate-400 font-medium uppercase tracking-wider">Aura Insight</div>
                  <div className="text-sm font-semibold text-white">Refactoring for 2x performance...</div>
                </div>
              </div>
            </motion.div>

            {/* Terminal */}
            <motion.div 
              style={{ y: terminalY, opacity: editorOpacity }}
              className="w-1/3 bg-[#0c0c0c]/95 backdrop-blur-xl rounded-xl border border-slate-700/50 overflow-hidden flex flex-col shadow-2xl shadow-black/50"
            >
              <div className="h-9 bg-[#1e1e1e] border-b border-slate-800 flex items-center px-4 gap-2">
                <Terminal size={14} className="text-green-400" />
                <span className="text-xs text-slate-300">terminal — zsh</span>
              </div>
              <div className="p-4 font-mono text-xs space-y-3">
                <div className="flex gap-2">
                  <span className="text-green-400">➜</span>
                  <span className="text-cyan-400">~</span>
                  <span className="text-slate-300">aura init --verbose</span>
                </div>
                <div className="text-slate-400 pl-4">Initializing neural pathways...</div>
                <div className="text-slate-400 pl-4">Loading context modules... <span className="text-green-500">DONE</span></div>
                <div className="text-slate-400 pl-4">Syncing with cloud core... <span className="text-green-500">OK</span></div>
                <div className="text-slate-400 pl-4">Optimizing local runtime...</div>
                <div className="flex gap-2 pt-2">
                  <span className="text-green-400">➜</span>
                  <span className="text-cyan-400">~</span>
                  <span className="text-slate-300 animate-pulse">_</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Step 4: Automation Panels */}
          <motion.div 
            style={{ scale: panelScale, opacity: panelOpacity }}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-md z-40 flex items-center justify-center p-12"
          >
             <div className="grid grid-cols-2 gap-6 w-full max-w-3xl">
                {[
                  { icon: FolderOpen, title: "File Organizer", desc: "Sorted 1,240 files into context-aware folders." },
                  { icon: Shield, title: "Security Audit", desc: "No vulnerabilities detected in current session." },
                  { icon: Search, title: "Smart Search", desc: "Found 3 relevant documents for 'Q3 Report'." },
                  { icon: Command, title: "Quick Actions", desc: "Executed 'Deploy to Production' workflow." }
                ].map((item, i) => (
                  <div key={i} className="bg-slate-800/80 backdrop-blur-xl border border-slate-700/50 p-6 rounded-2xl hover:border-primary/50 hover:bg-slate-800 transition-all group cursor-pointer hover:shadow-[0_0_30px_rgba(0,138,127,0.1)]">
                    <div className="w-12 h-12 bg-slate-900 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform border border-slate-700 group-hover:border-primary/30">
                      <item.icon className="text-primary-light" size={24} />
                    </div>
                    <h3 className="text-white font-bold mb-2 text-lg">{item.title}</h3>
                    <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
             </div>
          </motion.div>

          {/* Dock */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 h-16 bg-slate-900/40 backdrop-blur-2xl border border-white/10 rounded-2xl flex items-center gap-2 px-4 shadow-2xl z-50 hover:scale-105 transition-transform duration-300">
            {[
              { icon: <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white"><Globe size={20} /></div> },
              { icon: <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center text-white"><Terminal size={20} /></div> },
              { icon: <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white"><FileCode size={20} /></div> },
              { separator: true },
              { icon: <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-dark to-primary flex items-center justify-center text-white shadow-[0_0_15px_rgba(0,138,127,0.4)]"><Cpu size={20} /></div> },
            ].map((item, i) => (
              item.separator ? (
                <div key={i} className="w-[1px] h-8 bg-white/10 mx-1" />
              ) : (
                <div key={i} className="p-1 hover:-translate-y-2 transition-transform duration-200 cursor-pointer">
                  {item.icon}
                </div>
              )
            ))}
          </div>

        </motion.div>
      </div>
    </section>
  );
};
