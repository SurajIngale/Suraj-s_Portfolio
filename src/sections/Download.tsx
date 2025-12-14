import { motion, useScroll, useTransform } from 'framer-motion';
import { DownloadCard } from '../components/DownloadCard';
import { Platform } from '../types';
import { Download as DownloadIcon, Monitor } from 'lucide-react';
import { useRef } from 'react';

export const Download = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [-50, 50]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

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
    <section id="download" ref={sectionRef} className="py-32 bg-slate-950 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-900/20 via-slate-950 to-slate-950 pointer-events-none" />
      
      <motion.div 
        style={{ y }}
        className="absolute top-20 left-1/2 transform -translate-x-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[120px] pointer-events-none mix-blend-screen"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          style={{ opacity }}
          className="text-center mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-slate-900/50 backdrop-blur-md rounded-full mb-8 border border-slate-800 shadow-lg"
          >
            <DownloadIcon size={14} className="text-primary-light" />
            <span className="text-sm font-medium text-slate-300">Ready to Install</span>
          </motion.div>
          
          <h2 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white mb-8 tracking-tight">
            Download
            <br />
            <span className="bg-gradient-to-r from-primary-light to-primary-dark bg-clip-text text-transparent">
              Aura Today
            </span>
          </h2>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed font-light">
            Experience the next generation of voice AI. Optimized for performance and privacy on all major platforms.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          {platforms.map((platform, index) => (
            <motion.div
              key={platform.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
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
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="relative overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/40 backdrop-blur-md p-8 sm:p-12"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary-dark/5 via-transparent to-primary/5" />
          
          <h3 className="text-2xl font-bold text-white mb-10 text-center relative z-10">
            System Requirements
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
            {[
              {
                icon: <Monitor className="text-primary-light" size={24} />,
                name: 'Windows',
                requirements: ['Windows 10/11 (64-bit)', '4GB RAM', '200MB Disk Space']
              },
              {
                icon: <Monitor className="text-primary-light" size={24} />,
                name: 'macOS',
                requirements: ['macOS 11 Big Sur+', '4GB RAM', '200MB Disk Space']
              },
              {
                icon: <Monitor className="text-indigo-400" size={24} />,
                name: 'Linux',
                requirements: ['Ubuntu 20.04+ / Fedora 34+', '4GB RAM', '200MB Disk Space']
              }
            ].map((platform) => (
              <div key={platform.name} className="space-y-4">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-slate-800/50 border border-slate-700">
                    {platform.icon}
                  </div>
                  <h4 className="font-bold text-lg text-slate-200">{platform.name}</h4>
                </div>
                <ul className="space-y-3">
                  {platform.requirements.map((req, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-slate-400">
                      <div className="mt-1 w-1.5 h-1.5 rounded-full bg-slate-600" />
                      {req}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};
