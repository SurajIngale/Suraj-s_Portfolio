import { motion } from 'framer-motion';
import { DownloadCard } from '../components/DownloadCard';
import { Platform } from '../types';

export const Download = () => {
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
    <section id="download" className="py-20 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Download Aura
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
            Available for all major platforms. Choose your operating system and start experiencing the future of desktop assistance.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {platforms.map((platform, index) => (
            <motion.div
              key={platform.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <DownloadCard platform={platform} />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="bg-slate-50 dark:bg-slate-800 rounded-2xl p-8 text-center"
        >
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
            System Requirements
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left max-w-4xl mx-auto">
            <div>
              <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Windows</h4>
              <ul className="text-sm text-slate-600 dark:text-slate-300 space-y-1">
                <li>• Windows 10 or later (64-bit)</li>
                <li>• 4GB RAM minimum</li>
                <li>• 200MB free disk space</li>
                <li>• Microphone required</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 dark:text-white mb-2">macOS</h4>
              <ul className="text-sm text-slate-600 dark:text-slate-300 space-y-1">
                <li>• macOS 11 Big Sur or later</li>
                <li>• 4GB RAM minimum</li>
                <li>• 200MB free disk space</li>
                <li>• Microphone required</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-900 dark:text-white mb-2">Linux</h4>
              <ul className="text-sm text-slate-600 dark:text-slate-300 space-y-1">
                <li>• Ubuntu 20.04+ / Fedora 34+</li>
                <li>• 4GB RAM minimum</li>
                <li>• 200MB free disk space</li>
                <li>• Microphone required</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
