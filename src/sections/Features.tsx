import { motion, useScroll, useTransform } from 'framer-motion';
import { Mic, Zap, Shield, Brain, Globe, Sliders } from 'lucide-react';
import { Feature } from '../types';
import { useRef } from 'react';

export const Features = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  const features: Feature[] = [
    {
      id: '1',
      icon: 'Mic',
      title: 'Natural Voice Recognition',
      description: 'Advanced AI understands your voice with 99% accuracy, even with accents and background noise. Speak naturally, no robotic commands needed.'
    },
    {
      id: '2',
      icon: 'Zap',
      title: 'Lightning Fast',
      description: 'Get instant responses with our optimized processing engine. Execute complex commands in milliseconds and never wait for your assistant.'
    },
    {
      id: '3',
      icon: 'Shield',
      title: 'Privacy First',
      description: 'All voice processing happens locally on your device. Your conversations never leave your computer, ensuring complete privacy and security.'
    },
    {
      id: '4',
      icon: 'Brain',
      title: 'Smart Context Awareness',
      description: 'Aura remembers your preferences and learns from your behavior to provide increasingly personalized and relevant assistance over time.'
    },
    {
      id: '5',
      icon: 'Globe',
      title: 'Multi-Language Support',
      description: 'Communicate in over 50 languages with seamless real-time translation. Switch between languages mid-conversation effortlessly.'
    },
    {
      id: '6',
      icon: 'Sliders',
      title: 'Customizable Actions',
      description: 'Create custom voice commands for your workflows. Automate repetitive tasks and integrate with your favorite apps and services.'
    }
  ];

  const getIcon = (iconName: string) => {
    const icons: { [key: string]: JSX.Element } = {
      Mic: <Mic size={32} />,
      Zap: <Zap size={32} />,
      Shield: <Shield size={32} />,
      Brain: <Brain size={32} />,
      Globe: <Globe size={32} />,
      Sliders: <Sliders size={32} />
    };
    return icons[iconName];
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1]
      }
    }
  };

  return (
    <section id="products" ref={sectionRef} className="py-24 bg-gradient-to-b from-white via-slate-50 to-white dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 relative overflow-hidden">
      <motion.div
        style={{ y }}
        className="absolute top-20 right-0 w-96 h-96 bg-gradient-to-bl from-blue-400/10 to-cyan-400/10 dark:from-blue-600/5 dark:to-cyan-600/5 rounded-full blur-3xl pointer-events-none"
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
              <Zap size={16} />
              Powerful Features
            </span>
          </motion.div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 dark:text-white mb-6">
            Everything You Need,
            <br />
            <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              Nothing You Don't
            </span>
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Everything you need in an AI assistant, designed with precision and care for the best user experience.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.id}
              variants={itemVariants}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
            >
              <div className="h-full bg-white dark:bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-200/50 dark:border-slate-700/50 group relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <motion.div
                  className="relative z-10"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white mb-6 shadow-lg group-hover:shadow-xl transition-shadow">
                    {getIcon(feature.icon)}
                  </div>
                </motion.div>

                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 relative z-10">
                  {feature.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed relative z-10">
                  {feature.description}
                </p>

                <motion.div
                  className="absolute -bottom-1 -right-1 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                />
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 text-center"
        >
          <p className="text-slate-600 dark:text-slate-400">
            And many more features coming soon...
          </p>
        </motion.div>
      </div>
    </section>
  );
};
