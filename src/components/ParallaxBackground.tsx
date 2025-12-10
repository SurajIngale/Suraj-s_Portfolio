import { motion, useScroll, useTransform } from 'framer-motion';
import { useEffect, useState } from 'react';

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
}

export const ParallaxBackground = () => {
  const { scrollY } = useScroll();
  const [particles, setParticles] = useState<Particle[]>([]);

  const y1 = useTransform(scrollY, [0, 1000], [0, 200]);
  const y2 = useTransform(scrollY, [0, 1000], [0, -100]);
  const y3 = useTransform(scrollY, [0, 1000], [0, 150]);

  useEffect(() => {
    const generateParticles = () => {
      const newParticles: Particle[] = [];
      for (let i = 0; i < 30; i++) {
        newParticles.push({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          size: Math.random() * 4 + 2,
          duration: Math.random() * 20 + 15,
          delay: Math.random() * 5
        });
      }
      setParticles(newParticles);
    };

    generateParticles();
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <motion.div
        style={{ y: y1 }}
        className="absolute top-0 left-0 w-full h-full"
      >
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-gradient-to-br from-blue-400/20 to-cyan-400/20 dark:from-blue-600/10 dark:to-cyan-600/10 rounded-full blur-3xl" />
      </motion.div>

      <motion.div
        style={{ y: y2 }}
        className="absolute top-0 right-0 w-full h-full"
      >
        <div className="absolute top-1/3 -right-20 w-96 h-96 bg-gradient-to-bl from-cyan-400/20 to-blue-400/20 dark:from-cyan-600/10 dark:to-blue-600/10 rounded-full blur-3xl" />
      </motion.div>

      <motion.div
        style={{ y: y3 }}
        className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-full h-full"
      >
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-96 h-96 bg-gradient-to-t from-blue-400/10 to-transparent dark:from-blue-600/5 rounded-full blur-3xl" />
      </motion.div>

      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute rounded-full bg-gradient-to-br from-blue-400/40 to-cyan-400/40 dark:from-blue-500/20 dark:to-cyan-500/20"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: particle.size,
            height: particle.size,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, Math.random() * 20 - 10, 0],
            opacity: [0.2, 0.5, 0.2],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      <motion.div
        animate={{
          rotate: 360,
        }}
        transition={{
          duration: 50,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px]"
      >
        <div className="absolute inset-0 rounded-full border border-blue-400/10 dark:border-blue-500/10" />
        <div className="absolute inset-12 rounded-full border border-cyan-400/10 dark:border-cyan-500/10" />
        <div className="absolute inset-24 rounded-full border border-blue-400/10 dark:border-blue-500/10" />
      </motion.div>
    </div>
  );
};
