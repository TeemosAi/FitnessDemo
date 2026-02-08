import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, User, Mail, Phone, CreditCard } from 'lucide-react';
import { useState, useEffect } from 'react';
import Button from './Button';
import Badge from './Badge';
import GlassCard from './GlassCard';
import ProgramIcon from '../placeholders/ProgramIcon';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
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
      'VO₂ max optimization protocol',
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

export default function Modal({ isOpen, onClose }: ModalProps) {
  const [selectedTier, setSelectedTier] = useState<string | null>('12-Week Transformation');
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    fitnessGoals: '',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setSelectedTier('12-Week Transformation');
      setShowForm(false);
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        fitnessGoals: '',
      });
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

            {!showForm ? (
              <>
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
                            setSelectedTier(tier.name);
                            setShowForm(true);
                          }}
                        >
                          {selectedTier === tier.name ? 'Selected' : 'Choose'}
                        </Button>
                      </GlassCard>
                    </motion.div>
                  ))}
                </motion.div>

                <p className="text-xs md:text-sm text-zinc-500 text-center">
                  Click a program to proceed with enrollment
                </p>
              </>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
              >
                <div className="mb-6">
                  <button
                    onClick={() => setShowForm(false)}
                    className="text-accent hover:text-accent/80 text-sm font-medium mb-4 transition-colors cursor-pointer flex items-center gap-1"
                  >
                    ← Back to Programs
                  </button>
                  <h3 className="text-2xl md:text-3xl font-bold text-zinc-50 mb-2">
                    Complete Your Enrollment
                  </h3>
                  <p className="text-zinc-400 text-sm md:text-base">
                    You're one step away from transforming your fitness journey
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
                  <div className="lg:col-span-2">
                    <form
                      onSubmit={(e) => {
                        e.preventDefault();
                        console.log('Enrollment submitted:', { ...formData, plan: selectedTier });
                        onClose();
                      }}
                      className="space-y-6"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div>
                          <label
                            htmlFor="firstName"
                            className="block text-sm font-medium text-zinc-300 mb-2"
                          >
                            First Name *
                          </label>
                          <div className="relative">
                            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
                            <input
                              type="text"
                              id="firstName"
                              name="firstName"
                              required
                              value={formData.firstName}
                              onChange={handleChange}
                              className="w-full pl-11 pr-4 py-3 bg-zinc-900/50 border border-zinc-800 rounded-lg text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
                              placeholder="John"
                            />
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="lastName"
                            className="block text-sm font-medium text-zinc-300 mb-2"
                          >
                            Last Name *
                          </label>
                          <div className="relative">
                            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
                            <input
                              type="text"
                              id="lastName"
                              name="lastName"
                              required
                              value={formData.lastName}
                              onChange={handleChange}
                              className="w-full pl-11 pr-4 py-3 bg-zinc-900/50 border border-zinc-800 rounded-lg text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
                              placeholder="Doe"
                            />
                          </div>
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="email"
                          className="block text-sm font-medium text-zinc-300 mb-2"
                        >
                          Email Address *
                        </label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
                          <input
                            type="email"
                            id="email"
                            name="email"
                            required
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full pl-11 pr-4 py-3 bg-zinc-900/50 border border-zinc-800 rounded-lg text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
                            placeholder="john@example.com"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="phone"
                          className="block text-sm font-medium text-zinc-300 mb-2"
                        >
                          Phone Number *
                        </label>
                        <div className="relative">
                          <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
                          <input
                            type="tel"
                            id="phone"
                            name="phone"
                            required
                            value={formData.phone}
                            onChange={handleChange}
                            className="w-full pl-11 pr-4 py-3 bg-zinc-900/50 border border-zinc-800 rounded-lg text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all"
                            placeholder="+1 (555) 000-0000"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="fitnessGoals"
                          className="block text-sm font-medium text-zinc-300 mb-2"
                        >
                          Fitness Goals
                        </label>
                        <textarea
                          id="fitnessGoals"
                          name="fitnessGoals"
                          rows={3}
                          value={formData.fitnessGoals}
                          onChange={handleChange}
                          className="w-full px-4 py-3 bg-zinc-900/50 border border-zinc-800 rounded-lg text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all resize-none"
                          placeholder="Tell us about your fitness goals..."
                        />
                      </div>

                      <div className="pt-2">
                        <Button type="submit" variant="primary" className="w-full">
                          <CreditCard className="w-5 h-5 mr-2" />
                          Proceed to Payment
                        </Button>
                        <p className="text-xs text-zinc-500 text-center mt-3">
                          By proceeding, you agree to our Terms of Service and Privacy
                          Policy
                        </p>
                      </div>
                    </form>
                  </div>

                  <div className="lg:col-span-1">
                    {selectedTier && (
                      <>
                        <GlassCard featured>
                          <div className="mb-4">
                            <Badge>Selected Plan</Badge>
                          </div>

                          <ProgramIcon
                            variant={
                              tiers.find((t) => t.name === selectedTier)?.variant ||
                              'transformation'
                            }
                          />

                          <h3 className="text-xl font-bold text-zinc-50 mb-2">
                            {selectedTier}
                          </h3>

                          <div className="flex items-baseline gap-1 mb-6 pb-6 border-b border-zinc-800">
                            <span className="text-3xl font-extrabold text-zinc-50">
                              ${tiers.find((t) => t.name === selectedTier)?.price}
                            </span>
                            <span className="text-zinc-500 text-sm">/program</span>
                          </div>

                          <div className="space-y-4">
                            <h4 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                              What's Included
                            </h4>
                            <ul className="space-y-2.5">
                              {tiers
                                .find((t) => t.name === selectedTier)
                                ?.features.map((feature) => (
                                  <li key={feature} className="flex items-start gap-2.5">
                                    <Check className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                                    <span className="text-xs text-zinc-300 leading-relaxed">
                                      {feature}
                                    </span>
                                  </li>
                                ))}
                            </ul>
                          </div>

                          <div className="mt-6 pt-6 border-t border-zinc-800">
                            <div className="flex justify-between items-center text-sm mb-2">
                              <span className="text-zinc-400">Subtotal</span>
                              <span className="text-zinc-300">
                                ${tiers.find((t) => t.name === selectedTier)?.price}
                              </span>
                            </div>
                            <div className="flex justify-between items-center text-sm mb-4">
                              <span className="text-zinc-400">Tax (0%)</span>
                              <span className="text-zinc-300">$0</span>
                            </div>
                            <div className="flex justify-between items-center text-lg font-bold pt-4 border-t border-zinc-800">
                              <span className="text-zinc-100">Total</span>
                              <span className="text-accent">
                                ${tiers.find((t) => t.name === selectedTier)?.price}
                              </span>
                            </div>
                          </div>
                        </GlassCard>

                        <div className="mt-4 p-3 bg-zinc-900/30 border border-zinc-800 rounded-lg">
                          <p className="text-xs text-zinc-400 leading-relaxed">
                            <strong className="text-zinc-300">Money-Back Guarantee:</strong>{' '}
                            Try the program risk-free for 30 days. If you're not satisfied,
                            we'll refund your investment in full.
                          </p>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
