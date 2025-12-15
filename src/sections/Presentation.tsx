import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { ThreeDWave } from '../components/ThreeDWave';
import { Terminal, Cpu, Globe, Shield, Zap, FileCode, FolderOpen, Search, Command, Sparkles, Monitor } from 'lucide-react';

export const Presentation: React.FC = () => {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"]
  });

  // Smooth spring animation
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  // --- Intro Content (0 - 0.12) ---
  // Show IMMEDIATELY when section starts, then fade out
  const introOpacity = useTransform(smoothProgress, [0, 0.01, 0.1, 0.12], [1, 1, 1, 0]);
  const introScale = useTransform(smoothProgress, [0, 0.02], [0.95, 1]);
  const introY = useTransform(smoothProgress, [0.1, 0.12], [0, -50]);

  // --- Desktop Entry (0.12 - 0.22) ---
  const desktopOpacity = useTransform(smoothProgress, [0.12, 0.22], [0, 1]);
  const desktopScale = useTransform(smoothProgress, [0.12, 0.22], [0.85, 1]);
  const desktopRotateX = useTransform(smoothProgress, [0.12, 0.22], [15, 0]); // 3D perspective
  const desktopY = useTransform(smoothProgress, [0.12, 0.22], [100, 0]);

  // --- Step 1 Text (0.22 - 0.32) ---
  const text1Opacity = useTransform(smoothProgress, [0.22, 0.27, 0.3, 0.32], [0, 1, 1, 0]);

  // --- Scanner Effect (0.32 - 0.47) ---
  const scannerOpacity = useTransform(smoothProgress, [0.32, 0.35, 0.45, 0.47], [0, 1, 1, 0]);
  const scannerY = useTransform(smoothProgress, [0.32, 0.47], ['0%', '100%']);
  const text2Opacity = useTransform(smoothProgress, [0.35, 0.39, 0.45, 0.47], [0, 1, 1, 0]);

  // --- Code Editor & Terminal (0.47 - 0.62) ---
  const editorY = useTransform(smoothProgress, [0.47, 0.55], ['100%', '0%']);
  const terminalY = useTransform(smoothProgress, [0.5, 0.58], ['100%', '0%']);
  const editorOpacity = useTransform(smoothProgress, [0.47, 0.55], [0, 1]);
  const text3Opacity = useTransform(smoothProgress, [0.49, 0.54, 0.59, 0.62], [0, 1, 1, 0]);

  // --- Automation Panels (0.62 - 0.77) ---
  const panelScale = useTransform(smoothProgress, [0.62, 0.7], [0.85, 1]);
  const panelOpacity = useTransform(smoothProgress, [0.62, 0.7], [0, 1]);
  const text4Opacity = useTransform(smoothProgress, [0.65, 0.7, 0.75, 0.77], [0, 1, 1, 0]);

  // --- Final Fade Out (0.82 - 1.0) ---
  const desktopFadeOut = useTransform(smoothProgress, [0.82, 0.92], [1, 0]);

  return (
    // Increased height to 400vh for smoother, more gradual animations
    <section ref={targetRef} className="relative h-[400vh] bg-black">
      <div className="sticky top-0 h-screen overflow-hidden flex items-center justify-center">
        
        {/* Voice Waves Background - Always visible */}
        <div className="absolute inset-0 z-0">
          <ThreeDWave />
        </div>

        {/* Intro Content - Shows before desktop */}
        <motion.div 
          style={{ opacity: introOpacity, scale: introScale, y: introY }}
          className="absolute inset-0 z-40 flex flex-col items-center justify-center pointer-events-none"
        >
          <div className="relative">
            {/* Glowing orb effect */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-64 h-64 bg-primary/20 rounded-full blur-[120px] animate-pulse" />
            </div>
            
            <div className="relative z-10 text-center space-y-8">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className="flex items-center justify-center"
              >
                <div className="relative">
                  <Monitor className="w-24 h-24 text-primary-light drop-shadow-[0_0_30px_rgba(0,138,127,0.6)]" />
                  <Sparkles className="w-12 h-12 text-primary absolute -top-2 -right-2 animate-pulse" />
                </div>
              </motion.div>
              
              <div className="space-y-4">
                <h2 className="text-6xl md:text-8xl font-bold text-white tracking-tight">
                  Experience
                </h2>
                <h3 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-primary-light via-primary to-primary-dark bg-clip-text text-transparent">
                  Desktop Intelligence
                </h3>
                <p className="text-xl md:text-2xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
                  AURA seamlessly integrates into your workflow, transforming how you interact with your desktop
                </p>
              </div>

              {/* Animated dots */}
              <div className="flex gap-3 items-center justify-center pt-8">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    className="w-3 h-3 rounded-full bg-primary"
                    animate={{
                      scale: [1, 1.5, 1],
                      opacity: [0.5, 1, 0.5],
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      delay: i * 0.2,
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Text Overlays */}
        <div className="absolute inset-0 z-50 pointer-events-none flex items-center justify-center">
          <motion.div style={{ opacity: text1Opacity }} className="text-center absolute px-4">
            <h2 className="text-5xl md:text-7xl font-bold text-white mb-4 tracking-tight">
              AURA lives on your <span className="text-primary-light">desktop</span>.
            </h2>
            <p className="text-xl md:text-2xl text-slate-400">Native. Powerful. Always there.</p>
          </motion.div>
          
          <motion.div style={{ opacity: text2Opacity }} className="text-center absolute px-4">
            <h2 className="text-5xl md:text-7xl font-bold text-white mb-4 tracking-tight">
              She sees what <span className="text-primary-light">you see</span>.
            </h2>
            <p className="text-xl md:text-2xl text-slate-400">Real-time multimodal analysis.</p>
          </motion.div>

          <motion.div style={{ opacity: text3Opacity }} className="text-center absolute px-4">
            <h2 className="text-5xl md:text-7xl font-bold text-white mb-4 tracking-tight">
              Native <span className="text-primary-light">Intelligence</span>.
            </h2>
            <p className="text-xl md:text-2xl text-slate-400">Zero friction. Infinite possibilities.</p>
          </motion.div>

          <motion.div style={{ opacity: text4Opacity }} className="text-center absolute px-4">
            <h2 className="text-5xl md:text-7xl font-bold text-white mb-4 tracking-tight">
              From intent to <span className="text-primary-light">action</span>.
            </h2>
            <p className="text-xl md:text-2xl text-slate-400">Instantly.</p>
          </motion.div>
        </div>

        {/* Desktop Environment - 3D Perspective */}
        <motion.div 
          style={{ 
            opacity: useTransform([desktopOpacity, desktopFadeOut], ([a, b]) => (a as number) * (b as number)),
            scale: desktopScale,
            y: desktopY,
          }}
          className="relative w-[95%] h-[85%] max-w-7xl z-10"
        >
          {/* 3D Perspective Container */}
          <motion.div
            style={{
              rotateX: desktopRotateX,
              transformPerspective: 2000,
            }}
            className="w-full h-full relative"
          >
            {/* Desktop Window with Enhanced Glass Effect */}
            <div className="relative w-full h-full bg-gradient-to-br from-slate-900/20 via-slate-800/15 to-slate-900/20 backdrop-blur-3xl rounded-3xl border border-slate-600/30 shadow-[0_20px_80px_rgba(0,0,0,0.9)] overflow-hidden">
              
              {/* Multiple transparent overlays for depth */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/[0.02] via-transparent to-primary/[0.02] rounded-3xl" />
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(0,212,200,0.03),transparent_50%)]" />
              
              {/* Subtle Desktop Grid */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:60px_60px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_90%)]" />
              
              {/* Top Bar - macOS style with transparency */}
              <div className="absolute top-0 left-0 right-0 h-10 bg-slate-900/40 border-b border-slate-600/30 flex items-center px-6 justify-between z-20 backdrop-blur-2xl">
                <div className="flex gap-5 items-center">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/90 hover:bg-red-500 transition-colors cursor-pointer shadow-[0_0_8px_rgba(239,68,68,0.4)]" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/90 hover:bg-yellow-500 transition-colors cursor-pointer shadow-[0_0_8px_rgba(234,179,8,0.4)]" />
                    <div className="w-3 h-3 rounded-full bg-green-500/90 hover:bg-green-500 transition-colors cursor-pointer shadow-[0_0_8px_rgba(34,197,94,0.4)]" />
                  </div>
                  <div className="text-sm text-slate-200 font-semibold flex items-center gap-2">
                    <Cpu size={16} className="text-primary-light" />
                    AURA Workspace
                  </div>
                </div>
                <div className="flex gap-4 text-slate-300 items-center text-sm">
                  <div className="flex items-center gap-2 bg-slate-800/50 px-3 py-1 rounded-full">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-xs font-medium">AI Active</span>
                  </div>
                  <Zap size={16} className="text-primary-light" />
                  <span className="font-mono text-xs">100%</span>
                  <Globe size={16} />
                  <span className="font-mono text-xs">Dec 14 9:47 PM</span>
                </div>
              </div>

              {/* AURA Core Glow - More subtle */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-40">
                <div className="w-[600px] h-[600px] bg-primary/10 rounded-full blur-[200px] animate-pulse" />
              </div>

              {/* Scanner Overlay */}
              <motion.div 
                style={{ opacity: scannerOpacity }}
                className="absolute inset-0 z-30 pointer-events-none"
              >
                <div className="absolute inset-0 border-2 border-primary/30 rounded-3xl m-8 shadow-[inset_0_0_80px_rgba(0,212,200,0.2)]" />
                <motion.div 
                  style={{ top: scannerY }}
                  className="absolute left-8 right-8 h-[4px] bg-gradient-to-r from-transparent via-primary to-transparent shadow-[0_0_40px_rgba(0,212,200,1)]" 
                />
                <div className="absolute top-20 right-16 bg-slate-900/90 border border-primary/50 text-primary-light px-6 py-2.5 rounded-2xl text-sm font-mono flex items-center gap-3 shadow-2xl shadow-primary/30 backdrop-blur-xl">
                  <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse shadow-[0_0_12px_rgba(239,68,68,1)]" />
                  ANALYZING SCREEN CONTEXT...
                </div>
                
                {/* Real-time Analysis Cards */}
                <div className="absolute top-40 left-16 space-y-3">
                  <div className="bg-slate-900/80 border border-primary/30 px-4 py-2 rounded-xl text-xs font-mono text-primary-light backdrop-blur-xl shadow-lg">
                    ✓ Detected: Code Editor
                  </div>
                  <div className="bg-slate-900/80 border border-primary/30 px-4 py-2 rounded-xl text-xs font-mono text-primary-light backdrop-blur-xl shadow-lg">
                    ✓ Language: TypeScript
                  </div>
                  <div className="bg-slate-900/80 border border-primary/30 px-4 py-2 rounded-xl text-xs font-mono text-primary-light backdrop-blur-xl shadow-lg">
                    ✓ Context: React Component
                  </div>
                </div>
              </motion.div>

              {/* Main Content Area - Multiple Windows */}
              <div className="absolute inset-0 p-12 pt-24 flex gap-6">
                {/* Left Side - Code Editor with AI Suggestions */}
                <motion.div 
                  style={{ y: editorY, opacity: editorOpacity }}
                  className="flex-1 bg-[#1e1e1e]/80 backdrop-blur-2xl rounded-2xl border border-slate-500/40 overflow-hidden flex flex-col shadow-[0_20px_60px_rgba(0,0,0,0.7)]"
                >
                  <div className="h-11 bg-[#252526]/90 border-b border-slate-600/40 flex items-center px-5 gap-3 justify-between backdrop-blur-xl">
                    <div className="flex items-center gap-3">
                      <FileCode size={16} className="text-blue-400" />
                      <span className="text-sm text-slate-200 font-semibold">aura_engine.tsx</span>
                      <div className="text-xs bg-primary/20 text-primary-light px-2 py-0.5 rounded-full">AI Enhanced</div>
                    </div>
                    <div className="flex gap-2">
                      <div className="w-3 h-3 rounded-full bg-red-500/40" />
                      <div className="w-3 h-3 rounded-full bg-yellow-500/40" />
                      <div className="w-3 h-3 rounded-full bg-green-500/40" />
                    </div>
                  </div>
                  
                  <div className="flex-1 p-6 font-mono text-sm text-slate-200 space-y-2.5 leading-relaxed overflow-hidden">
                    <div className="flex gap-6"><span className="text-slate-600 select-none w-6">1</span> <span>import <span className="text-purple-400">React</span> from 'react';</span></div>
                    <div className="flex gap-6"><span className="text-slate-600 select-none w-6">2</span> <span>import <span className="text-purple-400">{'{ useAI }'}</span> from '@aura/core';</span></div>
                    <div className="flex gap-6"><span className="text-slate-600 select-none w-6">3</span> <span></span></div>
                    <div className="flex gap-6"><span className="text-slate-600 select-none w-6">4</span> <span>export const <span className="text-yellow-400">AuraEngine</span> = () ={'>'} {'{'}</span></div>
                    <div className="flex gap-6"><span className="text-slate-600 select-none w-6">5</span> <span className="pl-6"><span className="text-purple-400">const</span> intelligence = <span className="text-blue-400">useAI</span>();</span></div>
                    <div className="flex gap-6"><span className="text-slate-600 select-none w-6">6</span> <span className="pl-6"><span className="text-purple-400">const</span> context = <span className="text-blue-400">useScreenContext</span>();</span></div>
                    <div className="flex gap-6"><span className="text-slate-600 select-none w-6">7</span> <span className="pl-6"></span></div>
                    <div className="flex gap-6"><span className="text-slate-600 select-none w-6">8</span> <span className="pl-6">return (</span></div>
                    <div className="flex gap-6"><span className="text-slate-600 select-none w-6">9</span> <span className="pl-12">{'<'}div className="<span className="text-green-400">neural-link</span>"{'>'}</span></div>
                    <div className="flex gap-6"><span className="text-slate-600 select-none w-6">10</span> <span className="pl-16">{'<'}Core processing={'{'}<span className="text-blue-400">true</span>{'}'} /{' >'}</span></div>
                    
                    {/* AI Suggestion Inline */}
                    <div className="flex gap-6 bg-primary/10 border-l-2 border-primary/50 -ml-2 pl-2">
                      <span className="text-slate-600 select-none w-6">11</span> 
                      <span className="pl-16 text-slate-400 italic">
                        {'// '}<span className="text-primary-light">AURA suggests: Add error boundary</span>
                      </span>
                    </div>
                  </div>
                  
                  {/* AI Insight Card - Floating */}
                  <div className="absolute bottom-6 right-6 bg-gradient-to-br from-slate-800/95 to-slate-900/95 backdrop-blur-xl border border-primary/40 p-5 rounded-2xl shadow-2xl flex items-start gap-4 max-w-xs">
                    <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center border border-primary/40 shadow-[0_0_20px_rgba(0,212,200,0.3)]">
                       <Sparkles size={24} className="text-primary-light" />
                    </div>
                    <div className="flex-1">
                      <div className="text-xs text-slate-400 font-semibold uppercase tracking-wider mb-1">Aura Insight</div>
                      <div className="text-sm font-bold text-white mb-1">Performance Optimization</div>
                      <div className="text-xs text-slate-400">Refactored code for 2x faster execution</div>
                    </div>
                  </div>
                </motion.div>

                {/* Right Side - Terminal + System Monitor */}
                <div className="w-[38%] flex flex-col gap-6">
                  {/* Terminal */}
                  <motion.div 
                    style={{ y: terminalY, opacity: editorOpacity }}
                    className="flex-1 bg-[#0c0c0c]/80 backdrop-blur-2xl rounded-2xl border border-slate-500/40 overflow-hidden flex flex-col shadow-[0_20px_60px_rgba(0,0,0,0.7)]"
                  >
                    <div className="h-11 bg-[#1e1e1e]/90 border-b border-slate-600/40 flex items-center px-5 gap-3 backdrop-blur-xl">
                      <Terminal size={16} className="text-green-400" />
                      <span className="text-sm text-slate-200 font-semibold">terminal — zsh</span>
                      <div className="ml-auto text-xs bg-green-500/20 text-green-400 px-2 py-0.5 rounded-full">Running</div>
                    </div>
                    <div className="p-5 font-mono text-xs space-y-3 flex-1 overflow-hidden">
                      <div className="flex gap-3">
                        <span className="text-green-400">➜</span>
                        <span className="text-cyan-400">~</span>
                        <span className="text-slate-200">aura init --verbose</span>
                      </div>
                      <div className="text-slate-400 pl-5">Initializing neural pathways...</div>
                      <div className="text-slate-400 pl-5">Loading context modules... <span className="text-green-400 font-bold">✓ DONE</span></div>
                      <div className="text-slate-400 pl-5">Syncing with cloud core... <span className="text-green-400 font-bold">✓ OK</span></div>
                      <div className="text-slate-400 pl-5">Optimizing local runtime... <span className="text-green-400 font-bold">✓ COMPLETE</span></div>
                      <div className="text-primary-light pl-5">→ AURA is ready to assist</div>
                      <div className="flex gap-3 pt-2">
                        <span className="text-green-400">➜</span>
                        <span className="text-cyan-400">~</span>
                        <span className="text-slate-200 animate-pulse">_</span>
                      </div>
                    </div>
                  </motion.div>

                  {/* System Monitor */}
                  <motion.div 
                    style={{ y: terminalY, opacity: editorOpacity }}
                    className="bg-slate-900/80 backdrop-blur-2xl rounded-2xl border border-slate-500/40 p-5 shadow-[0_20px_60px_rgba(0,0,0,0.7)]"
                  >
                    <div className="flex items-center gap-2 mb-4">
                      <Cpu size={16} className="text-primary-light" />
                      <span className="text-sm font-semibold text-slate-200">System Monitor</span>
                    </div>
                    <div className="space-y-3 text-xs">
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-slate-400">CPU Usage</span>
                          <span className="text-primary-light font-mono">23%</span>
                        </div>
                        <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                          <div className="h-full w-[23%] bg-gradient-to-r from-primary to-primary-light rounded-full" />
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-slate-400">Memory</span>
                          <span className="text-blue-400 font-mono">4.2 GB</span>
                        </div>
                        <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                          <div className="h-full w-[52%] bg-gradient-to-r from-blue-500 to-blue-400 rounded-full" />
                        </div>
                      </div>
                      <div>
                        <div className="flex justify-between mb-1">
                          <span className="text-slate-400">AI Processing</span>
                          <span className="text-green-400 font-mono">Active</span>
                        </div>
                        <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                          <div className="h-full w-[78%] bg-gradient-to-r from-green-500 to-green-400 rounded-full animate-pulse" />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </div>

              {/* Automation Panels Overlay */}
              <motion.div 
                style={{ scale: panelScale, opacity: panelOpacity }}
                className="absolute inset-0 bg-slate-900/60 backdrop-blur-2xl z-40 flex items-center justify-center p-16"
              >
                 <div className="grid grid-cols-2 gap-8 w-full max-w-4xl">
                    {[
                      { icon: FolderOpen, title: "Smart File Organizer", desc: "Sorted 1,240 files into context-aware folders automatically.", status: "Completed", color: "green" },
                      { icon: Shield, title: "Security Audit", desc: "Scanned 2,450 files. No vulnerabilities detected.", status: "Secure", color: "blue" },
                      { icon: Search, title: "Intelligent Search", desc: "Found 3 relevant documents for 'Q3 Report' across all apps.", status: "3 Results", color: "purple" },
                      { icon: Command, title: "Workflow Automation", desc: "Executed 'Deploy to Production' with zero errors.", status: "Success", color: "primary" }
                    ].map((item, i) => (
                      <div key={i} className="bg-gradient-to-br from-slate-800/90 to-slate-900/90 backdrop-blur-xl border border-slate-500/50 p-8 rounded-3xl hover:border-primary/60 hover:scale-105 transition-all group cursor-pointer shadow-[0_20px_60px_rgba(0,0,0,0.5)]">
                        <div className="flex items-start justify-between mb-4">
                          <div className="w-14 h-14 bg-slate-900/80 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform border border-slate-600 group-hover:border-primary/40 shadow-lg">
                            <item.icon className="text-primary-light" size={28} />
                          </div>
                          <div className={`text-xs px-3 py-1 rounded-full ${
                            item.color === 'green' ? 'bg-green-500/20 text-green-400' :
                            item.color === 'blue' ? 'bg-blue-500/20 text-blue-400' :
                            item.color === 'purple' ? 'bg-purple-500/20 text-purple-400' :
                            'bg-primary/20 text-primary-light'
                          }`}>
                            {item.status}
                          </div>
                        </div>
                        <h3 className="text-white font-bold mb-3 text-xl">{item.title}</h3>
                        <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
                      </div>
                    ))}
                 </div>
              </motion.div>

              {/* macOS-style Dock */}
              <div className="absolute bottom-8 left-1/2 -translate-x-1/2 h-20 bg-slate-900/40 backdrop-blur-3xl border border-slate-600/40 rounded-3xl flex items-center gap-3 px-6 shadow-[0_20px_60px_rgba(0,0,0,0.6)] z-50 hover:scale-105 transition-transform duration-300">
                {[
                  { icon: <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white shadow-lg"><Globe size={24} /></div> },
                  { icon: <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center text-white shadow-lg"><Terminal size={24} /></div> },
                  { icon: <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white shadow-lg"><FileCode size={24} /></div> },
                  { separator: true },
                  { icon: <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary-dark to-primary flex items-center justify-center text-white shadow-[0_0_20px_rgba(0,212,200,0.6)]"><Cpu size={24} /></div> },
                ].map((item, i) => (
                  item.separator ? (
                    <div key={i} className="w-[1px] h-10 bg-slate-600/40 mx-2" />
                  ) : (
                    <div key={i} className="p-1 hover:-translate-y-3 transition-transform duration-200 cursor-pointer group">
                      {item.icon}
                      <div className="w-1 h-1 bg-primary-light rounded-full mx-auto mt-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  )
                ))}
              </div>

            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
