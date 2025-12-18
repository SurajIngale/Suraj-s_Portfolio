import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'framer-motion';
import {
  Users, Building2, Zap, Eye, Shield, Layers,
  CheckCircle2, Sparkles, TrendingUp, DollarSign,
  Cpu, Globe, Lock, Workflow
} from 'lucide-react';

export const BusinessModel: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.1, 0.9, 1], [0, 1, 1, 0]);

  return (
    <section
      ref={containerRef}
      className="relative py-32 bg-black overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/5 via-black to-black" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px]" />

      <motion.div style={{ opacity }} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center mb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-slate-900/50 backdrop-blur-md rounded-full mb-8 border border-slate-800"
          >
            <TrendingUp size={14} className="text-primary-light" />
            <span className="text-sm font-medium text-slate-300">Sustainable Growth</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight"
          >
            Built for Real Work.
            <br />
            <span className="bg-gradient-to-r from-primary-light to-primary-dark bg-clip-text text-transparent">
              Priced for Real Value.
            </span>
          </motion.h2>
        </div>

        {/* Part 1: Target Audience */}
        <TargetAudience />

        {/* Part 2: Business Model & Revenue */}
        <BusinessModelCards />

        {/* Part 3: Unique Selling Proposition */}
        <UniqueSellingProposition />

        {/* Part 4: Affordability & Market Readiness */}
        <AffordabilityMarket />

        {/* Closing Statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mt-32"
        >
          <p className="text-3xl md:text-4xl font-light text-slate-300 max-w-3xl mx-auto">
            A business model built on{' '}
            <span className="font-bold text-white">real value</span>, not speculation.
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
};

// Part 1: Target Audience with Expanding Rings
const TargetAudience: React.FC = () => {
  const [hoveredRing, setHoveredRing] = useState<'primary' | 'secondary' | null>(null);

  return (
    <div className="mb-40">
      <motion.h3
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-3xl md:text-4xl font-bold text-white text-center mb-20"
      >
        Who Aura Serves
      </motion.h3>

      <div className="relative h-[600px] flex items-center justify-center">
        {/* Central Aura Core */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="absolute z-20"
        >
          <div className="relative w-32 h-32 rounded-full bg-gradient-to-br from-primary-light to-primary-dark flex items-center justify-center shadow-[0_0_80px_rgba(0,212,200,0.4)]">
            <Sparkles className="w-16 h-16 text-white" />
            <div className="absolute inset-0 rounded-full bg-primary/20 blur-xl animate-pulse" />
          </div>
        </motion.div>

        {/* Primary Ring */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.4 }}
          onMouseEnter={() => setHoveredRing('primary')}
          onMouseLeave={() => setHoveredRing(null)}
          className="absolute cursor-pointer"
        >
          <div className={`w-[400px] h-[400px] rounded-full border-2 transition-all duration-500 ${
            hoveredRing === 'primary'
              ? 'border-primary shadow-[0_0_60px_rgba(0,212,200,0.3)] scale-105'
              : 'border-primary/30'
          }`}>
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary/5 to-transparent" />
          </div>

          {/* Primary User Cards */}
          <PrimaryUserCard
            icon={<Cpu className="w-6 h-6" />}
            title="Developers"
            position="top-0 left-1/2 -translate-x-1/2 -translate-y-full"
            isActive={hoveredRing === 'primary'}
          />
          <PrimaryUserCard
            icon={<Workflow className="w-6 h-6" />}
            title="Analysts"
            position="top-1/2 -right-4 translate-x-full -translate-y-1/2"
            isActive={hoveredRing === 'primary'}
          />
          <PrimaryUserCard
            icon={<Sparkles className="w-6 h-6" />}
            title="Creators"
            position="bottom-0 left-1/2 -translate-x-1/2 translate-y-full"
            isActive={hoveredRing === 'primary'}
          />
          <PrimaryUserCard
            icon={<Zap className="w-6 h-6" />}
            title="Power Users"
            position="top-1/2 -left-4 -translate-x-full -translate-y-1/2"
            isActive={hoveredRing === 'primary'}
          />

          {/* Primary Description */}
          <AnimatePresence>
            {hoveredRing === 'primary' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 text-center pointer-events-none"
              >
                <p className="text-primary-light font-semibold mb-1">Primary Users</p>
                <p className="text-sm text-slate-300">6–10 hours daily on computers.</p>
                <p className="text-sm text-slate-400">Speed and flow matter.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Secondary Ring */}
        <motion.div
          initial={{ scale: 0.7, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.6 }}
          onMouseEnter={() => setHoveredRing('secondary')}
          onMouseLeave={() => setHoveredRing(null)}
          className="absolute cursor-pointer"
        >
          <div className={`w-[600px] h-[600px] rounded-full border-2 border-dashed transition-all duration-500 ${
            hoveredRing === 'secondary'
              ? 'border-blue-400 shadow-[0_0_60px_rgba(59,130,246,0.2)] scale-105'
              : 'border-slate-700'
          }`}>
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500/5 to-transparent" />
          </div>

          {/* Secondary User Cards */}
          <SecondaryUserCard
            icon={<Building2 className="w-6 h-6" />}
            title="Enterprises"
            position="top-8 left-1/2 -translate-x-1/2 -translate-y-full"
            isActive={hoveredRing === 'secondary'}
          />
          <SecondaryUserCard
            icon={<Shield className="w-6 h-6" />}
            title="IT Teams"
            position="top-1/2 right-8 translate-x-full -translate-y-1/2"
            isActive={hoveredRing === 'secondary'}
          />
          <SecondaryUserCard
            icon={<Users className="w-6 h-6" />}
            title="Accessibility Users"
            position="bottom-8 left-1/2 -translate-x-1/2 translate-y-full"
            isActive={hoveredRing === 'secondary'}
          />

          {/* Secondary Description */}
          <AnimatePresence>
            {hoveredRing === 'secondary' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 text-center pointer-events-none"
              >
                <p className="text-blue-400 font-semibold mb-1">Secondary Users</p>
                <p className="text-sm text-slate-300">Governed, inclusive,</p>
                <p className="text-sm text-slate-400">system-level AI.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
};

const PrimaryUserCard: React.FC<{
  icon: React.ReactNode;
  title: string;
  position: string;
  isActive: boolean;
}> = ({ icon, title, position, isActive }) => (
  <motion.div
    animate={{
      scale: isActive ? 1.1 : 1,
      y: isActive ? -5 : 0
    }}
    className={`absolute ${position} z-30`}
  >
    <div className={`flex flex-col items-center gap-2 p-4 rounded-2xl backdrop-blur-xl border transition-all duration-300 ${
      isActive
        ? 'bg-primary/20 border-primary shadow-[0_0_30px_rgba(0,212,200,0.3)]'
        : 'bg-slate-900/60 border-slate-800'
    }`}>
      <div className={`p-3 rounded-xl transition-colors ${
        isActive ? 'bg-primary text-white' : 'bg-slate-800 text-primary-light'
      }`}>
        {icon}
      </div>
      <span className="text-sm font-medium text-white whitespace-nowrap">{title}</span>
    </div>
  </motion.div>
);

const SecondaryUserCard: React.FC<{
  icon: React.ReactNode;
  title: string;
  position: string;
  isActive: boolean;
}> = ({ icon, title, position, isActive }) => (
  <motion.div
    animate={{
      scale: isActive ? 1.1 : 1,
      y: isActive ? -5 : 0
    }}
    className={`absolute ${position} z-30`}
  >
    <div className={`flex flex-col items-center gap-2 p-4 rounded-2xl backdrop-blur-xl border transition-all duration-300 ${
      isActive
        ? 'bg-blue-500/20 border-blue-400 shadow-[0_0_30px_rgba(59,130,246,0.3)]'
        : 'bg-slate-900/60 border-slate-800'
    }`}>
      <div className={`p-3 rounded-xl transition-colors ${
        isActive ? 'bg-blue-500 text-white' : 'bg-slate-800 text-blue-400'
      }`}>
        {icon}
      </div>
      <span className="text-sm font-medium text-white whitespace-nowrap">{title}</span>
    </div>
  </motion.div>
);

// Part 2: Business Model Cards
const BusinessModelCards: React.FC = () => {
  const cards = [
    {
      id: 'free',
      icon: <Eye className="w-8 h-8" />,
      title: 'Free',
      subtitle: 'Experience Aura',
      description: 'Limited access to explore core capabilities',
      features: ['Basic voice commands', 'Screen awareness', 'Limited daily usage', 'Community support'],
      gradient: 'from-slate-700 to-slate-800',
      iconBg: 'bg-slate-700'
    },
    {
      id: 'pro',
      icon: <Zap className="w-8 h-8" />,
      title: 'Pro',
      subtitle: 'Own Your Workflow',
      description: 'Full voice + vision + actions',
      features: ['Unlimited commands', 'Advanced context memory', 'Multi-app automation', 'Priority support', 'Early access features'],
      gradient: 'from-primary to-primary-dark',
      iconBg: 'bg-primary',
      featured: true
    },
    {
      id: 'enterprise',
      icon: <Building2 className="w-8 h-8" />,
      title: 'Enterprise',
      subtitle: 'Govern Intelligence at Scale',
      description: 'Per-seat licensing, policies, audit',
      features: ['Custom AI training', 'SSO & admin controls', 'Audit logs', 'SLA guarantees', 'Dedicated support'],
      gradient: 'from-blue-700 to-indigo-800',
      iconBg: 'bg-blue-600'
    }
  ];

  return (
    <div className="mb-40">
      <motion.h3
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-3xl md:text-4xl font-bold text-white text-center mb-8"
      >
        Business Model & Revenue
      </motion.h3>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-lg text-slate-400 text-center max-w-3xl mx-auto mb-16"
      >
        Aura uses tiered subscriptions for individuals and license-based pricing for enterprises,
        with AI usage bundled and optimized.
      </motion.p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {cards.map((card, index) => (
          <motion.div
            key={card.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
            className={`group relative ${card.featured ? 'md:-mt-8' : ''}`}
          >
            <div className={`relative h-full bg-gradient-to-br ${card.gradient} rounded-3xl p-8 overflow-hidden transition-transform duration-500 hover:scale-105`}>

              {/* Glow Effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className={`absolute inset-0 bg-gradient-to-br ${card.gradient} blur-xl`} />
              </div>

              <div className="relative z-10">
                {card.featured && (
                  <div className="absolute -top-4 -right-4 bg-white text-slate-900 text-xs font-bold px-4 py-1 rounded-full shadow-lg">
                    MOST POPULAR
                  </div>
                )}

                <div className={`inline-flex p-4 rounded-2xl ${card.iconBg} text-white mb-6 shadow-lg`}>
                  {card.icon}
                </div>

                <h4 className="text-2xl font-bold text-white mb-2">{card.title}</h4>
                <p className="text-lg text-white/80 mb-3">{card.subtitle}</p>
                <p className="text-sm text-white/60 mb-8">{card.description}</p>

                <div className="space-y-3 mb-8">
                  {card.features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-white/80 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-white/70">{feature}</span>
                    </div>
                  ))}
                </div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 text-white py-3 rounded-xl font-semibold transition-colors"
                >
                  Learn More
                </motion.button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

// Part 3: Unique Selling Proposition
const UniqueSellingProposition: React.FC = () => {
  const competitors = ['Generic Assistant A', 'Generic Assistant B', 'Generic Assistant C', 'Generic Assistant D'];

  const usp = [
    { icon: <Mic className="w-6 h-6" />, text: 'Voice-first local execution', color: 'text-primary-light' },
    { icon: <Eye className="w-6 h-6" />, text: 'Real-time screen understanding', color: 'text-blue-400' },
    { icon: <Layers className="w-6 h-6" />, text: 'OS-level control', color: 'text-green-400' },
    { icon: <Shield className="w-6 h-6" />, text: 'Tool-gated safety', color: 'text-yellow-400' },
    { icon: <Globe className="w-6 h-6" />, text: 'Cross-platform support', color: 'text-cyan-400' }
  ];

  return (
    <div className="mb-40">
      <motion.h3
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-3xl md:text-4xl font-bold text-white text-center mb-20"
      >
        What Sets Aura Apart
      </motion.h3>

      <div className="relative max-w-4xl mx-auto">
        {/* Stack of Generic Assistants */}
        <div className="flex flex-col items-center gap-4 mb-16">
          {competitors.map((competitor, index) => (
            <motion.div
              key={competitor}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              whileInView={{ opacity: 0.3, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="w-full max-w-md bg-slate-800/30 border border-slate-700 rounded-2xl p-6 text-center"
            >
              <p className="text-slate-500 font-medium">{competitor}</p>
            </motion.div>
          ))}
        </div>

        {/* Aura Rising Above */}
        <motion.div
          initial={{ opacity: 0, y: 100, scale: 0.9 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.6, type: "spring" }}
          className="relative z-10"
        >
          <div className="bg-gradient-to-br from-primary to-primary-dark rounded-3xl p-8 shadow-[0_0_80px_rgba(0,212,200,0.3)] border border-primary/50">
            <div className="flex items-center justify-center gap-4 mb-8">
              <Sparkles className="w-12 h-12 text-white" />
              <h4 className="text-3xl font-bold text-white">AURA</h4>
            </div>

            <div className="space-y-4">
              {usp.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                  className="flex items-center gap-4 p-4 bg-white/10 rounded-xl backdrop-blur-sm"
                >
                  <div className={`${item.color}`}>{item.icon}</div>
                  <span className="text-white font-medium">{item.text}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Closing Line */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 1.5 }}
          className="text-center mt-12"
        >
          <p className="text-2xl font-light text-slate-300">
            Aura doesn't assist work.{' '}
            <span className="font-bold text-white">It executes it.</span>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

// Part 4: Affordability & Market Readiness
const AffordabilityMarket: React.FC = () => {
  const affordability = [
    { icon: <Cpu className="w-6 h-6" />, title: 'Runs on existing machines', desc: 'No expensive hardware upgrades required' },
    { icon: <Zap className="w-6 h-6" />, title: 'Optimized AI usage', desc: 'Bundled, efficient processing' },
    { icon: <DollarSign className="w-6 h-6" />, title: 'Time is money', desc: 'Pays for itself by saving hours daily' }
  ];

  const marketReadiness = [
    { icon: <TrendingUp className="w-6 h-6" />, title: 'Users trust AI', desc: 'ChatGPT has 100M+ weekly users' },
    { icon: <Eye className="w-6 h-6" />, title: 'Multimodal is ready', desc: 'GPT-4V, Claude Vision proven in production' },
    { icon: <Globe className="w-6 h-6" />, title: 'Remote work drives demand', desc: 'Productivity tools are mission-critical' },
    { icon: <CheckCircle2 className="w-6 h-6" />, title: 'Aura works now', desc: 'Not vaporware. Live and functional.' }
  ];

  return (
    <div className="mb-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

        {/* Affordability */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
            <DollarSign className="text-primary-light" />
            Affordability
          </h3>

          <div className="space-y-6">
            {affordability.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group bg-slate-900/40 border border-slate-800 rounded-2xl p-6 hover:border-primary/50 hover:bg-slate-900/60 transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-primary/10 text-primary-light group-hover:bg-primary group-hover:text-white transition-colors">
                    {item.icon}
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-semibold text-white mb-1">{item.title}</h4>
                    <p className="text-slate-400 text-sm">{item.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Market Readiness */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-3xl font-bold text-white mb-8 flex items-center gap-3">
            <TrendingUp className="text-blue-400" />
            Market Readiness
          </h3>

          <div className="space-y-6">
            {marketReadiness.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group bg-slate-900/40 border border-slate-800 rounded-2xl p-6 hover:border-blue-500/50 hover:bg-slate-900/60 transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-blue-500/10 text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                    {item.icon}
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-semibold text-white mb-1">{item.title}</h4>
                    <p className="text-slate-400 text-sm">{item.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};
