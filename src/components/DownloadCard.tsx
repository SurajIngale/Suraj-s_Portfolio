import { motion } from 'framer-motion';
import { Download, ChevronDown } from 'lucide-react';
import { Platform } from '../types';
import { Card } from './Card';
import { useState } from 'react';

interface DownloadCardProps {
  platform: Platform;
}

export const DownloadCard = ({ platform }: DownloadCardProps) => {
  const [showChecksum, setShowChecksum] = useState(false);

  const getIcon = (iconName: string) => {
    const icons: { [key: string]: string } = {
      windows: '🪟',
      macos: '🍎',
      linux: '🐧'
    };
    return icons[iconName] || '💻';
  };

  return (
    <Card className="flex flex-col h-full">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <span className="text-4xl">{getIcon(platform.icon)}</span>
          <div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">{platform.name}</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400">Version {platform.version}</p>
          </div>
        </div>
      </div>

      <div className="flex-1 mb-4">
        <p className="text-sm text-slate-600 dark:text-slate-400">
          File size: <span className="font-semibold text-slate-900 dark:text-white">{platform.size}</span>
        </p>
      </div>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => window.open(platform.downloadUrl, '_blank')}
        className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-cyan-700 transition-all flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
      >
        <Download size={20} />
        Download
      </motion.button>

      <button
        onClick={() => setShowChecksum(!showChecksum)}
        className="mt-3 text-xs text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300 transition-colors flex items-center justify-center gap-1"
      >
        SHA-256 Checksum
        <ChevronDown size={14} className={`transition-transform ${showChecksum ? 'rotate-180' : ''}`} />
      </button>

      {showChecksum && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="mt-2 p-3 bg-slate-100 dark:bg-slate-700 rounded-lg overflow-hidden"
        >
          <code className="text-xs text-slate-700 dark:text-slate-300 break-all font-mono">
            {platform.checksum}
          </code>
        </motion.div>
      )}
    </Card>
  );
};
