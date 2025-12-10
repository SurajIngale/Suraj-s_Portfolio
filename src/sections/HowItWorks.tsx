import { motion, useScroll, useTransform } from 'framer-motion';
import { Download as DownloadIcon, Settings, Mic, ArrowRight } from 'lucide-react';
import { Step } from '../types';
import { useRef } from 'react';

export const HowItWorks = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [-50, 50]);

  const steps: Step[] = [
    {
      id: '1',
      number: 1,
      title: 'Download & Install',
      description: 'Download Aura for your operating system and run the installer. Setup takes less than 2 minutes with our streamlined installation process.'
    },
    {
      id: '2',
      number: 2,
      title: 'Configure Preferences',
      description: 'Customize Aura to match your workflow. Set your preferred wake word, choose your language, and configure integrations with your favorite apps.'
    },
    {
      id: '3',
      number: 3,
      title: 'Start Talking',
      description: 'Simply speak your commands naturally. Aura will instantly respond and execute tasks, making your desktop experience seamless and efficient.'
    }
  ];

  const getIcon = (number: number) => {
    const icons = [
      <DownloadIcon size={32} key="download" />,
      <Settings size={32} key="settings" />,
      <Mic size={32} key="mic" />
    ];
    return icons[number - 1];
  };

  return (
    <section id="docs" ref={sectionRef} className="py-24 bg-gradient-to-b from-slate-50 via-white to-slate-50 dark:from-slate-800 dark:via-slate-900 dark:to-slate-800 relative overflow-hidden">
      <motion.div
        style={{ y }}
        className="absolute top-1/2 left-0 w-96 h-96 bg-gradient-to-br from-cyan-400/10 to-blue-400/10 dark:from-cyan-600/5 dark:to-blue-600/5 rounded-full blur-3xl pointer-events-none"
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
              <Settings size={16} />
              Simple Setup
            </span>
          </motion.div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 dark:text-white mb-6">
            Get Started in
            <br />
            <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              Three Easy Steps
            </span>
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Get started with Aura in three simple steps. No technical expertise required.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          <svg className="hidden md:block absolute top-1/2 left-[16.66%] right-[16.66%] transform -translate-y-1/2 z-0" height="2" style={{ width: 'calc(66.66% + 32px)' }}>
            <defs>
              <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgb(37, 99, 235)" />
                <stop offset="50%" stopColor="rgb(8, 145, 178)" />
                <stop offset="100%" stopColor="rgb(37, 99, 235)" />
              </linearGradient>
            </defs>
            <motion.line
              x1="0"
              y1="1"
              x2="100%"
              y2="1"
              stroke="url(#lineGradient)"
              strokeWidth="2"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
            />
          </svg>

          {steps.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.2,
                ease: [0.22, 1, 0.36, 1]
              }}
              className="relative z-10"
            >
              <motion.div
                className="bg-white dark:bg-slate-900 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-200/50 dark:border-slate-700/50 group h-full"
                whileHover={{ y: -8 }}
              >
                <div className="flex flex-col items-center text-center h-full">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 360 }}
                    transition={{ duration: 0.5 }}
                    className="relative mb-6"
                  >
                    <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-blue-600 to-cyan-600 flex items-center justify-center text-white shadow-xl group-hover:shadow-2xl transition-shadow">
                      {getIcon(step.number)}
                    </div>
                    <motion.div
                      className="absolute -top-2 -right-2 w-10 h-10 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center text-white font-bold text-sm shadow-lg"
                      animate={{
                        scale: [1, 1.1, 1],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: index * 0.3
                      }}
                    >
                      {step.number}
                    </motion.div>
                  </motion.div>

                  <div className="absolute top-8 right-8 text-8xl font-bold text-slate-50 dark:text-slate-800/50 opacity-50">
                    {step.number}
                  </div>

                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 relative z-10">
                    {step.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed flex-1">
                    {step.description}
                  </p>

                  {index < steps.length - 1 && (
                    <motion.div
                      className="mt-6 flex items-center gap-2 text-blue-600 dark:text-cyan-400"
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <span className="text-sm font-semibold">Next</span>
                      <ArrowRight size={16} />
                    </motion.div>
                  )}
                </div>

                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-500/5 via-transparent to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all"
            onClick={() => document.querySelector('#download')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Get Started Now
            <ArrowRight size={20} />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};
