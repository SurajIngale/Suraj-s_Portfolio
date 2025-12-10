import { motion } from 'framer-motion';
import { Download as DownloadIcon, Settings, Mic } from 'lucide-react';
import { Step } from '../types';

export const HowItWorks = () => {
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
      <DownloadIcon size={32} />,
      <Settings size={32} />,
      <Mic size={32} />
    ];
    return icons[number - 1];
  };

  return (
    <section id="docs" className="py-20 bg-slate-50 dark:bg-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            How It Works
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
            Get started with Aura in three simple steps. No technical expertise required.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 via-cyan-600 to-blue-600 transform -translate-y-1/2 z-0" />

          {steps.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="relative z-10"
            >
              <div className="bg-white dark:bg-slate-900 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
                <div className="flex flex-col items-center text-center">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-600 to-cyan-600 flex items-center justify-center text-white font-bold text-2xl mb-6 shadow-lg"
                  >
                    <div className="flex flex-col items-center">
                      {getIcon(step.number)}
                    </div>
                  </motion.div>

                  <div className="absolute top-8 right-8 text-6xl font-bold text-slate-100 dark:text-slate-800">
                    {step.number}
                  </div>

                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 relative z-10">
                    {step.title}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
