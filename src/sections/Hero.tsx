import { motion, useScroll, useTransform } from 'framer-motion';
import { Sparkles, Play, ArrowRight } from 'lucide-react';
import { Button } from '../components/Button';
import { ParallaxBackground } from '../components/ParallaxBackground';

export const Hero = () => {
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);
  const scale = useTransform(scrollY, [0, 300], [1, 0.95]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] }
    }
  };

  const scrollToDownload = () => {
    document.querySelector('#download')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50/30 to-cyan-50/30 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800 pt-16">
      <ParallaxBackground />

      <motion.div
        style={{ opacity, scale }}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10"
      >
        <div className="text-center">
          <motion.div
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-100 to-cyan-100 dark:from-blue-900/30 dark:to-cyan-900/30 backdrop-blur-sm rounded-full mb-8 border border-blue-200/50 dark:border-blue-800/50 shadow-lg"
          >
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            >
              <Sparkles size={16} className="text-blue-600 dark:text-cyan-400" />
            </motion.div>
            <span className="text-sm font-semibold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              Powered by Advanced AI Technology
            </span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold text-slate-900 dark:text-white mb-6 leading-tight tracking-tight"
          >
            Your AI Voice Assistant
            <br />
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-blue-600 via-cyan-600 to-blue-600 bg-clip-text text-transparent animate-gradient bg-[length:200%_auto]">
                For Desktop
              </span>
              <motion.div
                className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-full"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.8, delay: 1 }}
              />
            </span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-xl sm:text-2xl text-slate-600 dark:text-slate-300 mb-12 max-w-3xl mx-auto leading-relaxed"
          >
            Meet Aura, your intelligent desktop companion that understands you.
            Control your computer, automate tasks, and boost productivity with natural voice commands.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Button variant="primary" size="lg" onClick={scrollToDownload}>
              Download Now
              <ArrowRight size={20} className="ml-2" />
            </Button>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button variant="outline" size="lg">
                <Play size={20} className="mr-2" />
                Watch Demo
              </Button>
            </motion.div>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="mt-20 relative"
          >
            <motion.div
              className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-300/50 dark:border-slate-700/50 bg-slate-900"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-cyan-500/10" />
              <div className="aspect-video bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800 flex items-center justify-center relative">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.1),transparent_70%)]" />
                <div className="text-center relative z-10">
                  <motion.div
                    animate={{
                      scale: [1, 1.15, 1],
                      opacity: [0.6, 1, 0.6]
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                    className="text-7xl mb-4 filter drop-shadow-2xl"
                  >
                    🎤
                  </motion.div>
                  <motion.p
                    className="text-slate-300 text-lg font-medium px-6"
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 4, repeat: Infinity }}
                  >
                    "Aura, schedule my meeting for tomorrow at 3 PM"
                  </motion.p>
                  <motion.div
                    className="mt-6 flex gap-2 justify-center"
                    animate={{ opacity: [0.3, 0.7, 0.3] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    {[...Array(5)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="w-1 bg-cyan-500 rounded-full"
                        animate={{ height: [8, 24, 8] }}
                        transition={{
                          duration: 0.8,
                          repeat: Infinity,
                          delay: i * 0.1
                        }}
                      />
                    ))}
                  </motion.div>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="absolute -bottom-6 -right-6 bg-gradient-to-r from-green-500 to-emerald-500 text-white px-8 py-4 rounded-2xl shadow-xl font-bold text-lg"
              animate={{
                y: [0, -5, 0],
                boxShadow: [
                  "0 20px 25px -5px rgba(0, 0, 0, 0.1)",
                  "0 25px 30px -5px rgba(0, 0, 0, 0.15)",
                  "0 20px 25px -5px rgba(0, 0, 0, 0.1)"
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              v2.0.1
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        animate={{
          y: [0, 12, 0]
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
      >
        <div className="w-7 h-12 border-2 border-slate-400 dark:border-slate-500 rounded-full flex items-start justify-center p-2 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm">
          <motion.div
            animate={{ y: [0, 16, 0], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-1.5 h-1.5 bg-gradient-to-b from-blue-600 to-cyan-600 rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
};
