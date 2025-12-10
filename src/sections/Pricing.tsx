import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';

interface PricingTier {
  name: string;
  price: string;
  description: string;
  features: string[];
  highlighted?: boolean;
}

export const Pricing = () => {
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
    <section id="pricing" className="py-20 bg-slate-50 dark:bg-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 dark:text-white mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
            Choose the plan that works best for you. All plans include a 14-day free trial.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pricingTiers.map((tier, index) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={tier.highlighted ? 'md:scale-105' : ''}
            >
              <Card className={`h-full flex flex-col ${tier.highlighted ? 'border-2 border-blue-600 dark:border-cyan-600' : ''}`}>
                {tier.highlighted && (
                  <div className="absolute top-0 right-0 bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-4 py-1 rounded-bl-lg rounded-tr-lg text-sm font-semibold">
                    Most Popular
                  </div>
                )}

                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                    {tier.name}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm mb-4">
                    {tier.description}
                  </p>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-5xl font-bold text-slate-900 dark:text-white">
                      {tier.price}
                    </span>
                    {tier.price !== 'Custom' && (
                      <span className="text-slate-600 dark:text-slate-400">/month</span>
                    )}
                  </div>
                </div>

                <ul className="space-y-3 mb-8 flex-1">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check size={20} className="text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-600 dark:text-slate-300">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  variant={tier.highlighted ? 'primary' : 'outline'}
                  className="w-full"
                >
                  {tier.price === 'Custom' ? 'Contact Sales' : 'Start Free Trial'}
                </Button>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center text-slate-600 dark:text-slate-400 mt-12"
        >
          All plans include automatic updates and access to new features. Cancel anytime, no questions asked.
        </motion.p>
      </div>
    </section>
  );
};
