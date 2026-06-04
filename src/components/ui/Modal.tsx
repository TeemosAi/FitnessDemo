import { motion, AnimatePresence } from 'framer-motion';
import { X, Check } from 'lucide-react';
import { useState, useEffect } from 'react';
import Button from './Button';
import Badge from './Badge';
import GlassCard from './GlassCard';
import ProgramIcon from '../placeholders/ProgramIcon';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  navigateSPA: (path: string) => void;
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
    transition: { staggerChildren: 0.12 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

export default function Modal({ isOpen, onClose, navigateSPA }: ModalProps) {
  const [selectedTier, setSelectedTier] = useState<string | null>('12-Week Transformation');

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setSelectedTier('12-Week Transformation');
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const handleSelect = (tierName: string) => {
    navigateSPA(`/apply?plan=${encodeURIComponent(tierName)}`);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[100] flex items-center justify-center px-4 py-4"
          role="dialog"
          aria-modal="true"
          aria-label="Get your program"
        >
          <motion.div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={onClose}
          />

          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="relative w-full max-w-5xl bg-zinc-900/90 backdrop-blur-xl border border-white/[0.08] rounded-2xl p-6 md:p-8 max-h-[85vh] overflow-y-auto"
          >
            <button
              onClick={onClose}
              className="absolute left-4 md:left-8 top-4 md:top-8 z-50 text-zinc-500 hover:text-zinc-300 transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5 md:w-6 md:h-6" />
            </button>

            <div className="mb-8 md:mb-10">
              <h3 className="text-2xl md:text-3xl font-bold text-zinc-50 mb-2">
                Choose Your Blueprint
              </h3>
              <p className="text-zinc-400 text-sm md:text-base">
                Select the program that matches your goals. All benefits included.
              </p>
            </div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-6"
            >
              {tiers.map((tier) => (
                <motion.div
                  key={tier.name}
                  variants={cardVariants}
                  className="flex"
                >
                  <GlassCard
                    featured={tier.featured}
                    className={`flex flex-col h-full w-full cursor-pointer transition-all duration-300 ${
                      selectedTier === tier.name
                        ? 'ring-2 ring-accent'
                        : ''
                    }`}
                    onClick={() => setSelectedTier(tier.name)}
                  >
                    <div className="mb-4">
                      {tier.featured ? (
                        <Badge>Most Popular</Badge>
                      ) : (
                        <Badge variant="muted">{tier.label}</Badge>
                      )}
                    </div>

                    <ProgramIcon variant={tier.variant} className="mb-3" />

                    <h4 className="text-lg md:text-xl font-bold text-zinc-50 mb-2">
                      {tier.name}
                    </h4>

                    <div className="flex items-baseline gap-1 mb-5">
                      <span className="text-3xl md:text-4xl font-extrabold text-zinc-50">
                        ${tier.price}
                      </span>
                      <span className="text-zinc-500 text-xs md:text-sm">
                        /program
                      </span>
                    </div>

                    <ul className="space-y-2 flex-1 mb-5">
                      {tier.features.map((feature, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-xs md:text-sm"
                        >
                          <Check className="w-3 h-3 md:w-4 md:h-4 text-accent mt-0.5 flex-shrink-0" />
                          <span className="text-zinc-300">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <Button
                      variant={
                        selectedTier === tier.name ? 'primary' : 'outline'
                      }
                      size="sm"
                      className="w-full"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSelect(tier.name);
                      }}
                    >
                      {selectedTier === tier.name ? 'Continue →' : 'Choose'}
                    </Button>
                  </GlassCard>
                </motion.div>
              ))}
            </motion.div>

            <p className="text-xs md:text-sm text-zinc-500 text-center">
              Select a program to proceed with your application
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
