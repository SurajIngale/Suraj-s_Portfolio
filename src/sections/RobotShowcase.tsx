import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Play, X, Code, Mic, Cpu, Brain, Cloud, ArrowRight, Sparkles } from 'lucide-react';
import { Logo } from '../components/Logo';

// Video icons mapping
const videoIcons = {
  1: Code,
  2: Mic,
  3: Cpu,
  4: Brain,
  5: Cloud
};

// Floating video configuration - Positioned on Left and Right sides
const floatingVideos = [
  { 
    id: 1, 
    title: 'Code Analysis', 
    description: 'AI-powered code review',
    icon: 'Code',
    side: 'left',
    offsetY: '-270%', // Moved up
    delay: 0
  },
  { 
    id: 2, 
    title: 'Voice AI', 
    description: 'Natural language processing',
    icon: 'Mic',
    side: 'right',
    offsetY: '-250%', // Moved up
    delay: 0.5
  },
  { 
    id: 3, 
    title: 'Smart Core', 
    description: 'Neural processing engine',
    icon: 'Cpu',
    side: 'left',
    offsetY: '260%', // Center
    delay: 1
  },
  { 
    id: 4, 
    title: 'AI Mind', 
    description: '24/7 intelligent assistance',
    icon: 'Brain',
    side: 'right',
    offsetY: '250%', // Center
    delay: 1.5
  },
  { 
    id: 5, 
    title: 'Cloud Sync', 
    description: 'Seamless connectivity',
    icon: 'Cloud',
    side: 'left',
    offsetY: '0%', // Moved down
    delay: 2
  },
];

// Floating Video Card Component
const FloatingVideoCard: React.FC<{
  video: typeof floatingVideos[0];
  onPlay: (id: number) => void;
  isPlaying: boolean;
}> = ({ video, onPlay, isPlaying }) => {
  const Icon = videoIcons[video.id as keyof typeof videoIcons];
  
  return (
    <motion.div
      className={`absolute ${video.side === 'left' ? 'left-[5%] md:left-[8%]' : 'right-[5%] md:right-[8%]'} z-20`}
      style={{ top: '50%', y: video.offsetY }}
      initial={{ opacity: 0, x: video.side === 'left' ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: video.delay * 0.2 }}
    >
      <motion.div
        animate={{ y: [0, -15, 0] }}
        transition={{ 
          duration: 4 + video.id, 
          repeat: Infinity, 
          ease: "easeInOut",
          delay: video.delay 
        }}
        onClick={() => onPlay(video.id)}
        className="group cursor-pointer"
      >
        <div className={`
          relative w-48 md:w-56 p-3 rounded-2xl
          bg-slate-900/40 backdrop-blur-md
          border border-white/5
          shadow-[0_8px_32px_rgba(0,0,0,0.2)]
          group-hover:bg-slate-900/60
          group-hover:border-primary/20
          group-hover:shadow-[0_8px_32px_rgba(0,212,200,0.1)]
          transition-all duration-300
          overflow-hidden
        `}>
          {/* Glow Effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          <div className="flex items-center gap-3 relative z-10">
            {/* Icon Box */}
            <div className={`
              w-10 h-10 rounded-xl flex items-center justify-center
              bg-gradient-to-br from-slate-800 to-slate-900
              border border-white/5
              group-hover:border-primary/30
              transition-colors duration-300
            `}>
              <Icon className="w-5 h-5 text-slate-400 group-hover:text-primary transition-colors duration-300" />
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-medium text-slate-200 group-hover:text-white truncate transition-colors">
                {video.title}
              </h3>
              <p className="text-xs text-slate-500 group-hover:text-slate-400 truncate transition-colors">
                {video.description}
              </p>
            </div>

            {/* Play Button (Mini) */}
            <div className="w-6 h-6 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
              <Play className="w-2.5 h-2.5 text-slate-400 group-hover:text-black fill-current" />
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

// Video Modal Component
const VideoModal: React.FC<{
  videoId: number;
  onClose: () => void;
}> = ({ videoId, onClose }) => {
  const video = floatingVideos.find(v => v.id === videoId);
  const Icon = videoIcons[videoId as keyof typeof videoIcons];
  
  if (!video) return null;

  return (
    <motion.div 
      className="fixed inset-0 z-50 flex items-center justify-center px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />
      
      <motion.div 
        className="relative w-full max-w-3xl aspect-video bg-slate-900 rounded-2xl overflow-hidden border border-slate-700/50 shadow-2xl"
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
      >
        <button 
          className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/50 flex items-center justify-center text-white hover:bg-black/70 transition-colors backdrop-blur-md"
          onClick={onClose}
        >
          <X className="w-5 h-5" />
        </button>
        
        <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
          <motion.div 
            className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-6"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Play className="w-8 h-8 text-primary ml-1" />
          </motion.div>
          <h3 className="text-2xl font-bold text-white mb-2">{video.title}</h3>
          <p className="text-slate-400">Interactive demo coming soon</p>
        </div>
      </motion.div>
    </motion.div>
  );
};

export const RobotShowcase: React.FC = () => {
  const targetRef = useRef<HTMLDivElement>(null);
  const [activeVideo, setActiveVideo] = useState<number | null>(null);
  
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.95, 1, 1, 0.95]);

  return (
    <section ref={targetRef} className="relative min-h-screen bg-black py-10 md:py-20 overflow-hidden flex items-center justify-center">
      
      {/* Main Container */}
      <motion.div 
        style={{ opacity, scale }}
        className="relative w-[95%] h-[85vh] md:h-[90vh] max-w-[1600px] mx-auto bg-slate-950 rounded-[40px] md:rounded-[60px] overflow-hidden border border-slate-800/50 shadow-2xl"
      >
        {/* Cinematic Background */}
        <div className="absolute inset-0">
          {/* Base Gradient */}
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-950 to-black" />
          
          {/* Atmospheric Glows */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-[radial-gradient(ellipse_at_top,rgba(0,212,200,0.15)_0%,transparent_70%)] blur-3xl" />
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px]" />
          <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-[100px]" />

          {/* Light Streaks */}
          <div className="absolute inset-0 overflow-hidden opacity-30">
            {[...Array(3)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute top-0 w-[1px] h-full bg-gradient-to-b from-transparent via-primary/20 to-transparent"
                style={{ left: `${30 + i * 20}%` }}
                animate={{ y: ['-100%', '100%'] }}
                transition={{ 
                  duration: 8 + i * 2, 
                  repeat: Infinity, 
                  ease: "linear",
                  delay: i * 3 
                }}
              />
            ))}
          </div>

          {/* Grid Pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]" />
        </div>

        {/* Content Layer */}
        <div className="relative z-10 w-full h-full flex flex-col justify-between py-12 md:py-16 pointer-events-none">
          
          {/* Header Content - Top Center */}
          <div className="absolute top-10 left-0 w-full text-center pointer-events-none z-0">
            <motion.h1 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="text-[15vw] md:text-[18vw] font-black tracking-tighter leading-none select-none"
              style={{
                background: 'linear-gradient(to bottom, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.02) 50%, transparent 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                filter: 'drop-shadow(0 0 40px rgba(0,212,200,0.1))',
                maskImage: 'linear-gradient(to bottom, black 50%, transparent 100%)',
                WebkitMaskImage: 'linear-gradient(to bottom, black 50%, transparent 100%)'
              }}
            >
              AURA
            </motion.h1>
          </div>

          {/* Center Robot Safe Zone */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="relative w-full h-full max-w-4xl flex items-center justify-center">
              {/* Spline Robot */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="w-full h-[120%] md:h-[120%] pointer-events-auto"
              >
                <iframe 
                  src='https://my.spline.design/nexbotrobotcharacterconcept-dnFogdApoL9C6M2nMe8in78Z/' 
                  frameBorder='0' 
                  width='100%' 
                  height='100%'
                  className="w-full h-full"
                  title="AURA Robot"
                />
              </motion.div>
            </div>
          </div>

          {/* Floating Video Modals - Left & Right Columns */}
          <div className="absolute inset-0 pointer-events-none">
            {floatingVideos.map((video) => (
              <div key={video.id} className="pointer-events-auto">
                <FloatingVideoCard 
                  video={video} 
                  onPlay={setActiveVideo} 
                  isPlaying={activeVideo === video.id} 
                />
              </div>
            ))}
          </div>

          {/* Bottom Right Logo */}
          <div className="absolute bottom-8 right-8 z-30 pointer-events-auto">
             <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-black/40 backdrop-blur-md border border-white/10 hover:border-primary/30 transition-colors cursor-pointer group">
              <Logo className="w-6 h-6 group-hover:rotate-12 transition-transform duration-500" />
              <span className="text-sm font-semibold text-white/80 tracking-wider group-hover:text-white transition-colors">AURA</span>
            </div>
          </div>

        </div>
      </motion.div>

      {/* Video Modal Overlay */}
      <AnimatePresence>
        {activeVideo && (
          <VideoModal
            videoId={activeVideo}
            onClose={() => setActiveVideo(null)}
          />
        )}
      </AnimatePresence>

    </section>
  );
};