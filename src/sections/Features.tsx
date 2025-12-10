import { motion } from 'framer-motion';
import { Mic, Zap, Shield, Brain, Globe, Sliders } from 'lucide-react';
import { Card } from '../components/Card';
import { Feature } from '../types';

export const Features = () => {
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

  return (
    <section id="products" className="py-20 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Powerful Features
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
            Everything you need in an AI assistant, designed with precision and care for the best user experience.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card>
                <div className="text-blue-600 dark:text-cyan-400 mb-4">
                  {getIcon(feature.icon)}
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                  {feature.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
