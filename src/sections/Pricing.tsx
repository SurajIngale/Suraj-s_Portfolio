import { motion, useScroll, useTransform } from 'framer-motion';
import { Check, DollarSign, Sparkles } from 'lucide-react';
import { Button } from '../components/Button';
import { useRef } from 'react';

interface PricingTier {
  name: string;
  price: string;
  description: string;
  features: string[];
  highlighted?: boolean;
}

export const Pricing = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);

  const pricingTiers: PricingTier[] = [
    {
      name: 'Free',
      price: '$0',
      description: 'Perfect for trying out Aura',
      features: [
        'Basic voice commands',
        'Up to 100 commands per day',
        '5 custom shortcuts',
        'English language only',
        'Community support'
      ]
    },
    {
      name: 'Pro',
      price: '$9.99',
      description: 'For power users and professionals',
      features: [
        'Unlimited voice commands',
        'Advanced AI understanding',
        'Unlimited custom shortcuts',
        'All 50+ languages',
        'Priority support',
        'API access',
        'Team collaboration'
      ],
      highlighted: true
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      description: 'For organizations',
      features: [
        'Everything in Pro',
        'Custom AI training',
        'On-premise deployment',
        'Advanced security features',
        'Dedicated account manager',
        'SLA guarantee',
        'Custom integrations'
      ]
    }
  ];

  return (
    <section id="pricing" ref={sectionRef} className="py-24 bg-gradient-to-b from-slate-50 via-white to-slate-50 dark:from-slate-800 dark:via-slate-900 dark:to-slate-800 relative overflow-hidden">
      <motion.div
        style={{ y }}
        className="absolute top-1/4 right-0 w-96 h-96 bg-gradient-to-bl from-blue-400/10 to-cyan-400/10 dark:from-blue-600/5 dark:to-cyan-600/5 rounded-full blur-3xl pointer-events-none"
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
              <DollarSign size={16} />
              Transparent Pricing
            </span>
          </motion.div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 dark:text-white mb-6">
            Choose Your
            <br />
            <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              Perfect Plan
            </span>
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto leading-relaxed">
            Choose the plan that works best for you. All plans include a 14-day free trial.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pricingTiers.map((tier, index) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
                ease: [0.22, 1, 0.36, 1]
              }}
              className={tier.highlighted ? 'md:-mt-4' : ''}
            >
              <motion.div
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ duration: 0.3 }}
                className={`h-full flex flex-col bg-white dark:bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all border relative overflow-hidden group ${
                  tier.highlighted
                    ? 'border-2 border-blue-500 dark:border-cyan-500'
                    : 'border border-slate-200/50 dark:border-slate-700/50'
                }`}
              >
                {tier.highlighted && (
                  <motion.div
                    initial={{ x: -100 }}
                    animate={{ x: 0 }}
                    className="absolute top-0 right-0 bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-6 py-2 rounded-bl-2xl rounded-tr-2xl text-sm font-bold shadow-lg flex items-center gap-1"
                  >
                    <Sparkles size={14} />
                    Most Popular
                  </motion.div>
                )}

                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="text-center mb-8 relative z-10">
                  <h3 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
                    {tier.name}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 mb-6">
                    {tier.description}
                  </p>
                  <div className="flex items-baseline justify-center gap-2">
                    <motion.span
                      className="text-6xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent"
                      whileHover={{ scale: 1.05 }}
                    >
                      {tier.price}
                    </motion.span>
                    {tier.price !== 'Custom' && (
                      <span className="text-slate-600 dark:text-slate-400 text-lg">/month</span>
                    )}
                  </div>
                </div>

                <ul className="space-y-4 mb-8 flex-1 relative z-10">
                  {tier.features.map((feature, featureIndex) => (
                    <motion.li
                      key={feature}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 + featureIndex * 0.05 }}
                      className="flex items-start gap-3"
                    >
                      <div className="w-5 h-5 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check size={14} className="text-white" />
                      </div>
                      <span className="text-slate-700 dark:text-slate-300">{feature}</span>
                    </motion.li>
                  ))}
                </ul>

                <Button
                  variant={tier.highlighted ? 'primary' : 'outline'}
                  className="w-full relative z-10"
                >
                  {tier.price === 'Custom' ? 'Contact Sales' : 'Start Free Trial'}
                </Button>

                {tier.highlighted && (
                  <motion.div
                    className="absolute -bottom-10 -right-10 w-40 h-40 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-full blur-3xl"
                    animate={{
                      scale: [1, 1.2, 1],
                      opacity: [0.3, 0.5, 0.3]
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity
                    }}
                  />
                )}
              </motion.div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center text-slate-600 dark:text-slate-400 mt-16 text-lg"
        >
          All plans include automatic updates and access to new features. Cancel anytime, no questions asked.
        </motion.p>
      </div>
    </section>
  );
};
