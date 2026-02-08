import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import SectionWrapper from '../ui/SectionWrapper';
import GlassCard from '../ui/GlassCard';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import ProgramIcon from '../placeholders/ProgramIcon';

interface ProgramsProps {
  onSelectPlan: (plan: {
    name: string;
    price: number;
    label: string;
    variant: 'hypertrophy' | 'transformation' | 'longevity';
    features: string[];
  }) => void;
  onLearnMoreClick: () => void;
}

const tiers = [
  {
    name: 'Hypertrophy Blueprint',
    price: 199,
    label: 'Foundation',
    variant: 'hypertrophy' as const,
    featured: false,
    features: [
      'Structured hypertrophy protocol',
      'Progressive overload tracking',
      'Custom nutrition framework',
      'Exercise video library',
      'Monthly program updates',
    ],
  },
  {
    name: '12-Week Transformation',
    price: 499,
    label: 'Most Popular',
    variant: 'transformation' as const,
    featured: true,
    features: [
      'Everything in Hypertrophy Blueprint',
      'Body composition tracking',
      'Weekly check-in calls',
      'Custom macro periodization',
      'Progress analytics dashboard',
      'Recovery protocol integration',
      'Supplement optimization guide',
    ],
  },
  {
    name: 'Executive Longevity',
    price: 999,
    label: 'Elite',
    variant: 'longevity' as const,
    featured: false,
    features: [
      'Everything in 12-Week Transformation',
      'VO\u2082 max optimization protocol',
      'Bloodwork analysis integration',
      'Executive schedule adaptation',
      '1-on-1 strategy calls (bi-weekly)',
      'Travel workout modifications',
      'Sleep architecture optimization',
      'Quarterly performance reviews',
    ],
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

export default function Programs({ onSelectPlan, onLearnMoreClick }: ProgramsProps) {
  return (
    <SectionWrapper id="programs" className="py-12 sm:py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <div className="text-center mb-12 lg:mb-16">
          <span className="inline-block mb-4 text-accent text-sm font-semibold uppercase tracking-widest">
            The Blueprints
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight text-zinc-50 mb-4">
            Choose Your Program
          </h2>
          <p className="text-zinc-400 max-w-xl mx-auto mb-3">
            Each blueprint is engineered for a specific goal. Select the tier
            that matches your ambition.
          </p>
          <button
            onClick={onLearnMoreClick}
            className="text-sm text-zinc-500 hover:text-accent transition-colors cursor-pointer font-medium underline decoration-zinc-700 hover:decoration-accent underline-offset-4"
          >
            Learn More About Our Approach
          </button>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-start"
        >
          {tiers.map((tier) => (
            <motion.div
              key={tier.name}
              variants={cardVariants}
              className={tier.featured ? 'lg:scale-105 lg:z-10' : ''}
            >
              <GlassCard featured={tier.featured} className="flex flex-col h-full">
                <div className="mb-6">
                  {tier.featured ? (
                    <Badge>Most Popular</Badge>
                  ) : (
                    <Badge variant="muted">{tier.label}</Badge>
                  )}
                </div>

                <ProgramIcon variant={tier.variant} />

                <h3 className="text-xl font-bold text-zinc-50 mb-2">
                  {tier.name}
                </h3>

                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-4xl lg:text-5xl font-extrabold text-zinc-50">
                    ${tier.price}
                  </span>
                  <span className="text-zinc-500 text-sm">/program</span>
                </div>

                <ul className="space-y-3 mb-8 flex-1">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-zinc-300">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button
                  onClick={() => onSelectPlan(tier)}
                  variant={tier.featured ? 'primary' : 'outline'}
                  className="w-full"
                >
                  Select Plan
                </Button>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
