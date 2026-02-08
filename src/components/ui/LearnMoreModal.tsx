import { motion, AnimatePresence } from 'framer-motion';
import { X, Target, TrendingUp, Brain, Award, Users, Zap } from 'lucide-react';
import { useEffect } from 'react';
import Button from './Button';

interface LearnMoreModalProps {
  isOpen: boolean;
  onClose: () => void;
  onGetStarted: () => void;
}

const reasons = [
  {
    icon: Target,
    title: 'Data-Driven Precision',
    description:
      'No guesswork. Every rep, set, and meal optimized using evidence-based protocols and personalized analytics.',
  },
  {
    icon: TrendingUp,
    title: 'Measurable Progress',
    description:
      'Track your transformation with quantifiable metrics. See real results backed by data and performance indicators.',
  },
  {
    icon: Brain,
    title: 'Strategic Programming',
    description:
      'Engineered training blueprints that adapt to your schedule, stress levels, and recovery capacity.',
  },
  {
    icon: Award,
    title: 'Proven Results',
    description:
      'Join executives and professionals who have transformed their physique without sacrificing their career.',
  },
  {
    icon: Users,
    title: 'Elite Support System',
    description:
      'Direct access to expert coaching, progress reviews, and a community of high-performers.',
  },
  {
    icon: Zap,
    title: 'Efficiency First',
    description:
      'Maximum results in minimum time. Designed for busy professionals who demand ROI on every training session.',
  },
];

export default function LearnMoreModal({
  isOpen,
  onClose,
  onGetStarted,
}: LearnMoreModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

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
          aria-label="Learn more about our programs"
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
            className="relative w-full max-w-4xl bg-zinc-900/90 backdrop-blur-xl border border-white/[0.08] rounded-2xl p-6 md:p-10 max-h-[85vh] overflow-y-auto"
          >
            <button
              onClick={onClose}
              className="absolute right-4 md:right-8 top-4 md:top-8 z-50 text-zinc-500 hover:text-zinc-300 transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5 md:w-6 md:h-6" />
            </button>

            <div className="mb-8 md:mb-10">
              <h3 className="text-2xl md:text-4xl font-bold text-zinc-50 mb-3">
                Why Choose The Architect?
              </h3>
              <p className="text-zinc-400 text-sm md:text-base leading-relaxed max-w-2xl">
                Transform your physique with precision engineering. Here's what sets
                our methodology apart from conventional fitness programs.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 mb-8">
              {reasons.map((reason, index) => {
                const Icon = reason.icon;
                return (
                  <motion.div
                    key={reason.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    className="flex gap-4"
                  >
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center">
                        <Icon className="w-6 h-6 text-accent" />
                      </div>
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-zinc-50 mb-2">
                        {reason.title}
                      </h4>
                      <p className="text-sm text-zinc-400 leading-relaxed">
                        {reason.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div className="pt-6 border-t border-zinc-800/50 flex flex-col sm:flex-row gap-4 items-center justify-between">
              <p className="text-sm text-zinc-400">
                Ready to engineer your transformation?
              </p>
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  size="md"
                  onClick={onClose}
                >
                  Maybe Later
                </Button>
                <Button
                  variant="primary"
                  size="md"
                  onClick={() => {
                    onClose();
                    onGetStarted();
                  }}
                >
                  Get Started
                </Button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
