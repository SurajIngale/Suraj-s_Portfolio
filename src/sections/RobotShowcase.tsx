import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Play, X, Code, Mic, Cpu, Brain, Cloud } from 'lucide-react';
import { ThreeDWave } from '../components/ThreeDWave';

// Video icons mapping
const videoIcons = {
  1: Code,
  2: Mic,
  3: Cpu,
  4: Brain,
  5: Cloud
};

// Floating video configuration - Positioned on Left and Right sides
// Using explicit positioning for "loose vertical arcs"
const floatingVideos = [
  { 
    id: 1, 
    title: 'Code Analysis', 
    description: 'AI-powered code review',
    side: 'left',
    top: '20%',
    left: '10%',
    delay: 0
  },
  { 
    id: 2, 
    title: 'Voice AI', 
    description: 'Natural language processing',
    side: 'right',
    top: '15%',
    right: '12%',
    delay: 0.5
  },
  { 
    id: 3, 
    title: 'Smart Core', 
    description: 'Neural processing engine',
    side: 'left',
    top: '50%',
    left: '5%',
    delay: 1
  },
  { 
    id: 4, 
    title: 'AI Mind', 
    description: '24/7 intelligent assistance',
    side: 'right',
    top: '60%',
    right: '8%',
    delay: 1.5
  },
  { 
    id: 5, 
    title: 'Cloud Sync', 
    description: 'Seamless connectivity',
    side: 'left',
    top: '80%',
    left: '12%',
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
      className="absolute z-20"
      style={{ 
        top: video.top, 
        left: video.side === 'left' ? video.left : undefined,
        right: video.side === 'right' ? video.right : undefined,
      }}
      initial={{ opacity: 0, x: video.side === 'left' ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: video.delay * 0.2 }}
    >
      <motion.div
        animate={{ y: [0, -15, 0] }}
        transition={{ 
          duration: 6 + video.id, // Different speeds for independent drift
          repeat: Infinity, 
          ease: "easeInOut",
          delay: video.delay 
        }}
        onClick={() => onPlay(video.id)}
        className="group cursor-pointer"
      >
        <div className={`
          relative w-64 p-4 rounded-2xl
          bg-slate-900/20 backdrop-blur-md
          border border-white/5
          shadow-[0_8px_32px_rgba(0,0,0,0.2)]
          group-hover:bg-slate-900/40
          group-hover:border-primary/20
          group-hover:shadow-[0_8px_32px_rgba(0,212,200,0.1)]
          transition-all duration-500
          overflow-hidden
        `}>
          {/* Glow Effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          <div className="flex items-center gap-4 relative z-10">
            {/* Icon Box */}
            <div className={`
              w-12 h-12 rounded-xl flex items-center justify-center
              bg-white/5
              border border-white/5
              group-hover:border-primary/30
              transition-colors duration-500
            `}>
              <Icon className="w-6 h-6 text-slate-400 group-hover:text-primary transition-colors duration-500" />
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <h3 className="text-base font-medium text-slate-200 group-hover:text-white truncate transition-colors duration-300">
                {video.title}
              </h3>
              <p className="text-xs text-slate-500 group-hover:text-slate-400 truncate transition-colors duration-300">
                {video.description}
              </p>
            </div>

            {/* Play Button (Hidden until hover) */}
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all duration-300">
              <Play className="w-3 h-3 text-primary fill-current" />
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

// Connecting Lines Component
const ConnectingLines: React.FC = () => {
  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none z-10">
      <defs>
        <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="rgba(0, 212, 200, 0)" />
          <stop offset="50%" stopColor="rgba(0, 212, 200, 1)" />
          <stop offset="100%" stopColor="rgba(0, 212, 200, 0)" />
        </linearGradient>
      </defs>
      {floatingVideos.map((video, i) => {
        // Calculate rough start/end points based on percentages
        // Note: These are approximations for the visual effect
        const isLeft = video.side === 'left';
        const startX = isLeft ? '15%' : '85%';
        const startY = video.top;
        const endX = isLeft ? '40%' : '60%'; // Stop short of center (safe zone)
        const endY = '50%'; // Converge towards vertical center
        
        // Control point for curve
        const cpX = isLeft ? '25%' : '75%';
        
        return (
          <g key={i}>
            <motion.path
              d={`M ${startX} ${startY} Q ${cpX} ${endY} ${endX} ${endY}`}
              fill="none"
              stroke="url(#lineGradient)"
              strokeWidth="3"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.5, delay: 0.5 + i * 0.2 }}
            />
            {/* Pulse effect */}
            <motion.circle
              r="2"
              fill="#00D4C8"
              initial={{ offsetDistance: "0%" }}
              animate={{ offsetDistance: "100%" }}
              style={{ offsetPath: `path("M ${startX} ${startY} Q ${cpX} ${endY} ${endX} ${endY}")` }}
              transition={{ 
                duration: 3 + i, 
                repeat: Infinity, 
                ease: "linear",
                repeatDelay: Math.random() * 2
              }}
            />
          </g>
        );
      })}
    </svg>
  );
};

// Video Modal Component (Overlay)
const VideoModal: React.FC<{
  videoId: number;
  onClose: () => void;
}> = ({ videoId, onClose }) => {
  const video = floatingVideos.find(v => v.id === videoId);
  
  if (!video) return null;

  return (
    <motion.div 
      className="fixed inset-0 z-[100] flex items-center justify-center px-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="absolute inset-0 bg-black/90 backdrop-blur-md" onClick={onClose} />
      
      <motion.div 
        className="relative w-full max-w-4xl aspect-video bg-slate-900 rounded-2xl overflow-hidden border border-slate-700/50 shadow-2xl"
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

  // Make appearance instant after Presentation (start of view)
  const opacity = useTransform(scrollYProgress, [0, 0.05, 0.8, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.05, 0.8, 1], [0.95, 1, 1, 0.95]);

  // Wave fade out logic - Fades out by 40% of the section scroll
  const waveOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0]);


  

  return (
    <section ref={targetRef} className="relative min-h-screen bg-black py-10 md:py-20 overflow-hidden flex items-center justify-center">
      
      {/* Main Container */}

        {/* Main Wrapper - Relative for positioning animated borders outside */}
        <motion.div 
          style={{ opacity, scale }}
          className="relative w-[95%] h-[85vh] md:h-[90vh] max-w-[1600px] mx-auto"
        >

          {/* Animated SVG Borders Layer - Dynamic Drawing Effect */}
          <svg 
            className="absolute inset-0 w-full h-full overflow-visible pointer-events-none z-20"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id="borderGradientLeft" x1="0%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="transparent" />
                <stop offset="20%" stopColor="rgba(255, 255, 255, 0.2)" />
                <stop offset="50%" stopColor="rgba(0, 212, 200, 1)" />
                <stop offset="100%" stopColor="#ffffff" />
              </linearGradient>
              <linearGradient id="borderGradientRight" x1="0%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="transparent" />
                <stop offset="20%" stopColor="rgba(255, 255, 255, 0.2)" />
                <stop offset="50%" stopColor="rgba(0, 212, 200, 1)" />
                <stop offset="100%" stopColor="#ffffff" />
              </linearGradient>
              <filter id="glow">
                <feGaussianBlur stdDeviation="1" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Static Background Border (Always Visible) */}
            <path
              d={`
                M 50 99.8 
                L 5 99.8 
                Q 0 99.8 0 94 
                L 0 15 
                Q 0 0 -30 -10
              `}
              fill="none"
              stroke="rgba(255, 255, 255, 0.2)"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
              strokeLinecap="round"
            />
            <path
              d={`
                M 50 99.8 
                L 95 99.8 
                Q 100 99.8 100 94 
                L 100 15 
                Q 100 0 130 -10
              `}
              fill="none"
              stroke="rgba(255, 255, 255, 0.2)"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
              strokeLinecap="round"
            />
            
            {/* Animated Left Border Highlight */}
            <motion.path
              d={`
                M 50 99.8 
                L 5 99.8 
                Q 0 99.8 0 94 
                L 0 15 
                Q 0 0 -30 -10
              `}
              fill="none"
              stroke="url(#borderGradientLeft)"
              strokeWidth="2" 
              vectorEffect="non-scaling-stroke"
              strokeLinecap="round"
              filter="url(#glow)"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ 
                pathLength: [0, 1, 1],
                opacity: [0, 1, 0], // Fade out slightly at the end to restart smoothly
                pathOffset: [0, 0, 1]
              }}
              transition={{
                duration: 4, 
                repeat: Infinity,
                ease: "easeInOut",
                repeatDelay: 0.5
              }}
            />

            {/* Animated Right Border Highlight */}
            <motion.path
              d={`
                M 50 99.8 
                L 95 99.8 
                Q 100 99.8 100 94 
                L 100 15 
                Q 100 0 130 -10
              `}
              fill="none"
              stroke="url(#borderGradientRight)"
              strokeWidth="2"
              vectorEffect="non-scaling-stroke"
              strokeLinecap="round"
              filter="url(#glow)"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ 
                pathLength: [0, 1, 1],
                opacity: [0, 1, 0],
                pathOffset: [0, 0, 1]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
                repeatDelay: 0.5
              }}
            />
          </svg>

          {/* Inner Content Container - Clipped */}
          <div className="relative w-full h-full bg-black rounded-[40px] md:rounded-[60px] overflow-hidden shadow-2xl">
            
            {/* Deep Atmospheric Background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-black via-[#050505] to-[#0a0a0a]" />

          {/* 3D Wave Background - Fades out naturally */}
          <motion.div 
            style={{ opacity: waveOpacity }}
            className="absolute inset-0 z-0 top-[20%]" // Pushed down slightly
          >
            <ThreeDWave />
          </motion.div>
          
          {/* Subtle Vignette */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,black_100%)] opacity-80" />
              
              {/* Vertical Fog Layers */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(0,0,0,0.8)_0%,transparent_20%,transparent_80%,rgba(0,0,0,0.8)_100%)] z-10" />
              
              {/* Floating Dust Particles */}
              <div className="absolute inset-0 overflow-hidden opacity-20 pointer-events-none">
                {[...Array(20)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-1 h-1 bg-white rounded-full"
                    style={{
                      top: `${Math.random() * 100}%`,
                      left: `${Math.random() * 100}%`,
                    }}
                    animate={{
                      y: [0, -100],
                      opacity: [0, 1, 0],
                    }}
                    transition={{
                      duration: Math.random() * 10 + 10,
                      repeat: Infinity,
                      ease: "linear",
                      delay: Math.random() * 5,
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Content Layer */}
            <div className="relative z-10 w-full h-full">
              
              {/* Huge Faded AURA Title Behind Robot */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
                <h1 className="text-[25vw] font-black text-white/[0.15] select-none tracking-tighter blur-sm drop-shadow-[0_0_60px_rgba(255,255,255,0.3)]">
                  AURA
                </h1>
              </div>
              
              {/* Center Robot Safe Zone - Immovable Core */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
                <div className="relative w-full h-full max-w-5xl flex items-center justify-center">
                  {/* Spline Robot Iframe */}
                  <motion.div 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="w-full h-[120%] pointer-events-auto"
                  >
                    <iframe 
                      src='https://my.spline.design/nexbotrobotcharacterconcept-dnFogdApoL9C6M2nMe8in78Z/' 
                      frameBorder='0' 
                      width='100%' 
                      height='100%'
                      className="w-full h-full"
                      title="AURA Robot"
                      style={{ pointerEvents: 'auto' }} // Ensure interaction with Spline if needed
                    />
                  </motion.div>
                </div>
              </div>

              {/* Intelligent Connecting Lines */}
              <ConnectingLines />

              {/* Floating Video Modals */}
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

              {/* Center-Bottom Vertical Light Lines */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex gap-8 items-end opacity-40 pointer-events-none z-0">
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="w-[1px] bg-gradient-to-t from-primary/0 via-primary/30 to-primary/0"
                    style={{ height: `${100 + Math.random() * 100}px` }}
                    animate={{
                      height: [`${100 + Math.random() * 50}px`, `${150 + Math.random() * 50}px`, `${100 + Math.random() * 50}px`],
                      opacity: [0.2, 0.5, 0.2],
                    }}
                    transition={{
                      duration: 4 + Math.random() * 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: i * 0.5,
                    }}
                  />
                ))}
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