import { motion, useScroll, useTransform } from 'framer-motion';
import { DownloadCard } from '../components/DownloadCard';
import { Platform } from '../types';
import { Download as DownloadIcon } from 'lucide-react';
import { useRef } from 'react';

export const Download = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [-50, 50]);

  const platforms: Platform[] = [
    {
      id: 'windows',
      name: 'Windows',
      icon: 'windows',
      version: '2.0.1',
      size: '145 MB',
      checksum: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
      downloadUrl: '#'
    },
    {
      id: 'macos',
      name: 'macOS',
      icon: 'macos',
      version: '2.0.1',
      size: '132 MB',
      checksum: 'a665a45920422f9d417e4867efdc4fb8a04a1f3fff1fa07e998e86f7f7a27ae3',
      downloadUrl: '#'
    },
    {
      id: 'linux',
      name: 'Linux',
      icon: 'linux',
      version: '2.0.1',
      size: '128 MB',
      checksum: '3e23e8160039594a33894f6564e1b1348bbd7a0088d42c4acb73eeaed59c009d',
      downloadUrl: '#'
    }
  ];

  return (
    <section id="download" ref={sectionRef} className="py-24 bg-gradient-to-b from-white via-slate-50 to-white dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 relative overflow-hidden">
      <motion.div
        style={{ y }}
        className="absolute top-20 left-1/2 transform -translate-x-1/2 w-96 h-96 bg-gradient-to-br from-blue-400/10 to-cyan-400/10 dark:from-blue-600/5 dark:to-cyan-600/5 rounded-full blur-3xl pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-block mb-4"
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-100 to-cyan-100 dark:from-blue-900/30 dark:to-cyan-900/30 rounded-full text-sm font-semibold text-blue-600 dark:text-cyan-400 border border-blue-200/50 dark:border-blue-800/50">
              <DownloadIcon size={16} />
              Ready to Install
            </span>
          </motion.div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 dark:text-white mb-6">
            Download
            <br />
            <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              Aura Today
            </span>
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Available for all major platforms. Choose your operating system and start experiencing the future of desktop assistance.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {platforms.map((platform, index) => (
            <motion.div
              key={platform.id}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
                ease: [0.22, 1, 0.36, 1]
              }}
            >
              <DownloadCard platform={platform} />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="bg-gradient-to-br from-slate-50 to-white dark:from-slate-800/50 dark:to-slate-900/50 backdrop-blur-sm rounded-2xl p-8 sm:p-12 text-center border border-slate-200/50 dark:border-slate-700/50 shadow-xl"
        >
          <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-8">
            System Requirements
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left max-w-4xl mx-auto">
            {[
              {
                name: 'Windows',
                requirements: [
                  'Windows 10 or later (64-bit)',
                  '4GB RAM minimum',
                  '200MB free disk space',
                  'Microphone required'
                ]
              },
              {
                name: 'macOS',
                requirements: [
                  'macOS 11 Big Sur or later',
                  '4GB RAM minimum',
                  '200MB free disk space',
                  'Microphone required'
                ]
              },
              {
                name: 'Linux',
                requirements: [
                  'Ubuntu 20.04+ / Fedora 34+',
                  '4GB RAM minimum',
                  '200MB free disk space',
                  'Microphone required'
                ]
              }
            ].map((platform, index) => (
              <motion.div
                key={platform.name}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 + index * 0.1 }}
                className="bg-white dark:bg-slate-800 rounded-xl p-6 shadow-md"
              >
                <h4 className="font-bold text-lg text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-600" />
                  {platform.name}
                </h4>
                <ul className="text-sm text-slate-600 dark:text-slate-300 space-y-2">
                  {platform.requirements.map((req, idx) => (
                    <motion.li
                      key={idx}
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.7 + index * 0.1 + idx * 0.05 }}
                      className="flex items-start"
                    >
                      <span className="mr-2">•</span>
                      <span>{req}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
