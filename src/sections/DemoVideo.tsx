import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Play, Shield, Sparkles, RotateCcw, RotateCw, Maximize } from 'lucide-react';

export const DemoVideo: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoContainerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0, 0.4, 0.6, 1], [0.8, 1, 1, 0.8]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.target.value);
    if (videoRef.current) {
      videoRef.current.currentTime = time;
      setCurrentTime(time);
    }
  };

  const skip = (amount: number) => {
    if (videoRef.current) {
      videoRef.current.currentTime += amount;
    }
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  };

  const toggleFullscreen = () => {
    if (videoContainerRef.current) {
      if (document.fullscreenElement) {
        document.exitFullscreen();
      } else {
        videoContainerRef.current.requestFullscreen();
      }
    }
  };

  return (
    <section id="demo-video" ref={containerRef} className="relative py-24 bg-black overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full border border-primary/20 mb-6"
          >
            <Sparkles size={14} className="text-primary-light" />
            <span className="text-xs font-bold text-primary-light uppercase tracking-widest">Experience Aura in Action</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-black text-white mb-6 tracking-tighter"
          >
            See the <span className="text-primary-light italic">Future</span> of Productivity
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed"
          >
            Watch how Aura seamlessly integrates into daily workflows to automate complex tasks and boost creativity.
          </motion.p>
        </div>

        <motion.div 
          style={{ scale, opacity }}
          className="relative group max-w-5xl mx-auto"
        >
          {/* Video Container Shell */}
          <div ref={videoContainerRef} className="relative aspect-video rounded-[2rem] overflow-hidden border border-white/10 bg-slate-900/50 backdrop-blur-3xl shadow-[0_0_80px_rgba(0,0,0,0.8)] transition-all duration-700 group-hover:border-primary/30">
            {/* Video content */}
            <div className="absolute inset-0 flex items-center justify-center bg-slate-950/40">
              <video 
                ref={videoRef}
                src="/assets/aurademo.mp4"
                className="w-full h-full object-cover"
                loop
                playsInline
                onClick={togglePlay}
                onTimeUpdate={handleTimeUpdate}
                onLoadedMetadata={handleLoadedMetadata}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
              
              {/* Play Button Overlay - shows when paused */}
              {!isPlaying && (
                <motion.button
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={togglePlay}
                  className="absolute z-20 w-24 h-24 flex items-center justify-center rounded-full bg-primary/20 border border-primary/40 backdrop-blur-xl text-primary-light shadow-[0_0_40px_rgba(0,212,200,0.3)] hover:bg-primary hover:text-black transition-all duration-500"
                >
                  <Play fill="currentColor" size={32} className="ml-1" />
                </motion.button>
              )}

              {/* Video UI Elements */}
              <div className="absolute bottom-8 left-8 right-8 flex items-center justify-between z-10 pointer-events-none">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-white/5 backdrop-blur-md flex items-center justify-center border border-white/10">
                    <Shield size={18} className="text-primary-light" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 font-bold uppercase tracking-widest">{isPlaying ? 'Now Playing' : 'Click to Play'}</div>
                    <div className="text-sm font-bold text-white">Aura Core: Multimodal Intelligence Demo</div>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="flex items-center gap-3 pointer-events-auto">
                    <button 
                      onClick={() => skip(-10)}
                      className="text-white/70 hover:text-primary-light transition-colors"
                      title="Rewind 10s"
                    >
                      <RotateCcw size={20} />
                    </button>
                    <button 
                      onClick={() => skip(10)}
                      className="text-white/70 hover:text-primary-light transition-colors"
                      title="Forward 10s"
                    >
                      <RotateCw size={20} />
                    </button>
                  </div>
                  <div className="flex items-center gap-3 pointer-events-auto min-w-[200px]">
                    <span className="text-[10px] font-mono text-slate-400 w-8">{formatTime(currentTime)}</span>
                    <input
                      type="range"
                      min="0"
                      max={duration || 0}
                      step="0.1"
                      value={currentTime}
                      onChange={handleSeek}
                      className="flex-1 h-1 bg-white/10 rounded-full appearance-none cursor-pointer accent-primary hover:bg-white/20 transition-all"
                    />
                    <span className="text-[10px] font-mono text-slate-400 w-8">{formatTime(duration)}</span>
                  </div>
                  <span className="text-[10px] font-mono text-slate-400">{isPlaying ? 'LIVE' : 'PAUSED'}</span>
                  <button 
                    onClick={toggleFullscreen}
                    className="text-white/70 hover:text-primary-light transition-colors pointer-events-auto"
                    title="Fullscreen"
                  >
                    <Maximize size={18} />
                  </button>
                </div>
              </div>
            </div>

            {/* Glowing Scanline effect */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(0,212,200,0.05),transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            </div>
          </div>

          {/* Decorative Corner Labels */}
          <div className="absolute -top-6 -left-6 px-4 py-2 bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-xl shadow-xl z-20">
            <span className="text-[10px] font-bold text-primary-light tracking-[0.2em] uppercase">SYSTEM.LIVE</span>
          </div>
          <div className="absolute -bottom-6 -right-6 px-4 py-2 bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-xl shadow-xl z-20">
             <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                <span className="text-[10px] font-bold text-white tracking-[0.2em] uppercase">Demo Video</span>
             </div>
          </div>
        </motion.div>

      </div>

      {/* Criterion Label */}
      <div className="sticky bottom-4 z-[9999] group cursor-pointer ml-auto mr-5 w-fit">
        <div className="flex items-center gap-2 px-4 py-1 rounded-full bg-slate-900/60 backdrop-blur-xl border border-slate-700/50 shadow-[0_0_15px_rgba(0,138,127,0.1)] transition-all duration-500 ease-out group-hover:scale-105 group-hover:bg-slate-900/80 group-hover:border-primary/50 group-hover:shadow-[0_0_30px_rgba(0,138,127,0.4)]">
          <div className="transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110">
            <Sparkles className="w-6 h-6 text-primary-light drop-shadow-[0_0_8px_rgba(0,138,127,0.5)]" />
          </div>
          <span className="text-lg font-bold tracking-[0.2em] bg-gradient-to-r from-white via-primary-light to-slate-300 bg-clip-text text-transparent drop-shadow-[0_0_5px_rgba(0,138,127,0.5)] transition-all duration-500 group-hover:drop-shadow-[0_0_12px_rgba(0,138,127,0.8)] group-hover:tracking-[0.25em]">
            Usability
          </span>
        </div>
      </div>
    </section>
  );
};

export default DemoVideo;
