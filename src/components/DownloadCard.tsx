import { motion, useSpring, useMotionTemplate } from 'framer-motion';
import { Download, ChevronDown, Sparkles } from 'lucide-react';
import { Platform } from '../types';
import { useState } from 'react';

interface DownloadCardProps {
  platform: Platform;
}

export const DownloadCard = ({ platform }: DownloadCardProps) => {
  const [showChecksum, setShowChecksum] = useState(false);
  const mouseX = useSpring(0, { stiffness: 500, damping: 100 });
  const mouseY = useSpring(0, { stiffness: 500, damping: 100 });

  function onMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  const maskImage = useMotionTemplate`radial-gradient(240px at ${mouseX}px ${mouseY}px, white, transparent)`;
  const style = { maskImage, WebkitMaskImage: maskImage };

  const getIcon = (iconName: string) => {
    const icons: { [key: string]: string } = {
      windows: '🪟',
      macos: '🍎',
      linux: '🐧'
    };
    return icons[iconName] || '💻';
  };

  return (
    <div
      onMouseMove={onMouseMove}
      className="group relative h-full"
    >
      <div className="h-full bg-slate-900/40 backdrop-blur-sm border border-slate-800 rounded-3xl p-8 hover:bg-slate-900/60 transition-all duration-500 flex flex-col relative overflow-hidden">
        
        {/* Hover Glow */}
        <motion.div
          className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition duration-300 group-hover:opacity-100"
          style={style}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-primary-dark/20" />
        </motion.div>

        <div className="flex items-center justify-between mb-6 relative z-10">
          <div className="flex items-center gap-4">
            <div className="text-4xl p-3 bg-slate-800/50 rounded-2xl border border-slate-700 shadow-lg group-hover:scale-110 transition-transform duration-300">
              {getIcon(platform.icon)}
            </div>
            <div>
              <h3 className="text-xl font-bold text-white group-hover:text-primary-light transition-colors">
                {platform.name}
              </h3>
              <p className="text-sm text-slate-400">Version {platform.version}</p>
            </div>
          </div>
        </div>

        <div className="flex-1 mb-6 relative z-10">
          <div className="flex items-center justify-between text-sm p-3 bg-slate-950/50 rounded-xl border border-slate-800/50">
            <span className="text-slate-400">Size</span>
            <span className="font-mono text-primary-light">{platform.size}</span>
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => window.open(platform.downloadUrl, '_blank')}
          className="w-full relative z-10 bg-gradient-to-r from-primary-dark to-primary text-white py-3.5 rounded-xl font-bold hover:from-primary hover:to-primary-light transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary-dark/20 group-hover:shadow-primary/20"
        >
          <Download size={18} />
          <span>Download Now</span>
        </motion.button>

        <div className="relative z-10 mt-4">
          <button
            onClick={() => setShowChecksum(!showChecksum)}
            className="w-full text-xs text-slate-500 hover:text-primary-light transition-colors flex items-center justify-center gap-1 py-2"
          >
            SHA-256 Checksum
            <ChevronDown size={12} className={`transition-transform duration-300 ${showChecksum ? 'rotate-180' : ''}`} />
          </button>

          <motion.div
            initial={false}
            animate={{ height: showChecksum ? 'auto' : 0, opacity: showChecksum ? 1 : 0 }}
            className="overflow-hidden"
          >
            <div className="mt-2 p-3 bg-slate-950 rounded-lg border border-slate-800">
              <code className="text-[10px] text-slate-400 break-all font-mono leading-relaxed block">
                {platform.checksum}
              </code>
            </div>
          </motion.div>
        </div>

        {/* Decorative Sparkle */}
        <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
          <Sparkles className="text-primary/20 w-12 h-12" />
        </div>
      </div>
    </div>
  );
};
