import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, User, Mail, Phone, CreditCard, Check, Loader2, AlertCircle } from 'lucide-react';
import GlassCard from '../ui/GlassCard';
import Button from '../ui/Button';
import Badge from '../ui/Badge';
import ProgramIcon from '../placeholders/ProgramIcon';

interface ApplyProps {
  onBack: () => void;
  navigateSPA: (path: string) => void;
}

const tiers = [
  {
    name: 'Hypertrophy Blueprint',
    price: 199,
    label: 'Foundation',
    variant: 'hypertrophy' as const,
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

export default function Apply({ onBack }: ApplyProps) {
  const [selectedPlanName, setSelectedPlanName] = useState('12-Week Transformation');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    fitnessGoals: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  // Parse plan from URL query params on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const planParam = params.get('plan');
    if (planParam) {
      const match = tiers.find(
        (t) => t.name.toLowerCase() === planParam.toLowerCase()
      );
      if (match) {
        setSelectedPlanName(match.name);
      }
    }
    window.scrollTo({ top: 0 });
  }, []);

  const selectedPlan = tiers.find((t) => t.name === selectedPlanName) || tiers[1];

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear field error on change
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setApiError(null);

    if (!validate()) return;

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          plan: selectedPlan.name,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to create checkout session');
      }

      // Redirect to Stripe Checkout
      window.location.href = data.url;
    } catch (err: any) {
      setApiError(err.message || 'Something went wrong. Please try again.');
      setIsSubmitting(false);
    }
  };

  const inputClasses =
    'w-full pl-11 pr-4 py-3 bg-zinc-900/50 border border-zinc-800 rounded-lg text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all';
  const errorInputClasses =
    'w-full pl-11 pr-4 py-3 bg-zinc-900/50 border border-red-500/50 rounded-lg text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-red-500/50 focus:border-red-500 transition-all';

  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col">
      <div className="max-w-6xl mx-auto px-4 lg:px-6 py-12 lg:py-20 flex-1">
        {/* Back button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-sm text-zinc-400 hover:text-zinc-50 transition-colors mb-12 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </button>
        </motion.div>

        {/* Page header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-10"
        >
          <span className="inline-block mb-4 text-accent text-sm font-semibold uppercase tracking-widest">
            Apply Now
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight text-zinc-50 mb-3">
            Complete Your Application
          </h1>
          <p className="text-zinc-400 max-w-xl">
            Fill in your details below and proceed to secure payment via Stripe.
          </p>
        </motion.div>

        {/* API-level error banner */}
        {apiError && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-lg flex items-start gap-3"
          >
            <AlertCircle className="w-5 h-5 text-red-400 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm font-medium text-red-300">{apiError}</p>
              <p className="text-xs text-red-400 mt-1">
                Please check your details and try again, or contact support.
              </p>
            </div>
          </motion.div>
        )}

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Left: Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <GlassCard>
              {/* Plan switcher (compact) */}
              <div className="mb-6 pb-6 border-b border-zinc-800">
                <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-3">
                  Selected Program
                </h3>
                <div className="flex flex-wrap gap-2">
                  {tiers.map((tier) => (
                    <button
                      key={tier.name}
                      onClick={() => setSelectedPlanName(tier.name)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                        selectedPlanName === tier.name
                          ? 'bg-accent text-zinc-950'
                          : 'bg-zinc-800/50 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800'
                      }`}
                    >
                      {tier.name}
                    </button>
                  ))}
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="apply-firstName"
                      className="block text-sm font-medium text-zinc-300 mb-2"
                    >
                      First Name *
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
                      <input
                        type="text"
                        id="apply-firstName"
                        name="firstName"
                        required
                        value={formData.firstName}
                        onChange={handleChange}
                        className={errors.firstName ? errorInputClasses : inputClasses}
                        placeholder="John"
                      />
                    </div>
                    {errors.firstName && (
                      <p className="text-xs text-red-400 mt-1">{errors.firstName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="apply-lastName"
                      className="block text-sm font-medium text-zinc-300 mb-2"
                    >
                      Last Name *
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
                      <input
                        type="text"
                        id="apply-lastName"
                        name="lastName"
                        required
                        value={formData.lastName}
                        onChange={handleChange}
                        className={errors.lastName ? errorInputClasses : inputClasses}
                        placeholder="Doe"
                      />
                    </div>
                    {errors.lastName && (
                      <p className="text-xs text-red-400 mt-1">{errors.lastName}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="apply-email"
                    className="block text-sm font-medium text-zinc-300 mb-2"
                  >
                    Email Address *
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
                    <input
                      type="email"
                      id="apply-email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className={errors.email ? errorInputClasses : inputClasses}
                      placeholder="john@example.com"
                    />
                  </div>
                  {errors.email && (
                    <p className="text-xs text-red-400 mt-1">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="apply-phone"
                    className="block text-sm font-medium text-zinc-300 mb-2"
                  >
                    Phone Number *
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
                    <input
                      type="tel"
                      id="apply-phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className={errors.phone ? errorInputClasses : inputClasses}
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>
                  {errors.phone && (
                    <p className="text-xs text-red-400 mt-1">{errors.phone}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="apply-fitnessGoals"
                    className="block text-sm font-medium text-zinc-300 mb-2"
                  >
                    Fitness Goals
                  </label>
                  <textarea
                    id="apply-fitnessGoals"
                    name="fitnessGoals"
                    rows={3}
                    value={formData.fitnessGoals}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-zinc-900/50 border border-zinc-800 rounded-lg text-zinc-100 placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-all resize-none"
                    placeholder="Tell us about your fitness goals..."
                  />
                </div>

                <div className="pt-2">
                  <Button
                    type="submit"
                    variant="primary"
                    className={`w-full ${isSubmitting ? 'opacity-60 pointer-events-none' : ''}`}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                        Creating Checkout…
                      </>
                    ) : (
                      <>
                        <CreditCard className="w-5 h-5 mr-2" />
                        Proceed to Payment — ${selectedPlan.price}
                      </>
                    )}
                  </Button>
                  <p className="text-xs text-zinc-500 text-center mt-3">
                    You'll be redirected to Stripe's secure checkout. We never see your card details.
                  </p>
                </div>
              </form>
            </GlassCard>
          </motion.div>

          {/* Right: Selected Plan Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-1"
          >
            <GlassCard featured>
              <div className="mb-4">
                <Badge>Selected Plan</Badge>
              </div>

              <ProgramIcon variant={selectedPlan.variant} />

              <h3 className="text-xl font-bold text-zinc-50 mb-2">
                {selectedPlan.name}
              </h3>

              <div className="flex items-baseline gap-1 mb-6 pb-6 border-b border-zinc-800">
                <span className="text-3xl font-extrabold text-zinc-50">
                  ${selectedPlan.price}
                </span>
                <span className="text-zinc-500 text-sm">/program</span>
              </div>

              <div className="space-y-4">
                <h4 className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">
                  What's Included
                </h4>
                <ul className="space-y-2.5">
                  {selectedPlan.features.map((feature) => (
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
                  <span className="text-zinc-300">${selectedPlan.price}</span>
                </div>
                <div className="flex justify-between items-center text-sm mb-4">
                  <span className="text-zinc-400">Tax (0%)</span>
                  <span className="text-zinc-300">$0</span>
                </div>
                <div className="flex justify-between items-center text-lg font-bold pt-4 border-t border-zinc-800">
                  <span className="text-zinc-100">Total</span>
                  <span className="text-accent">${selectedPlan.price}</span>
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
          </motion.div>
        </div>
      </div>
    </div>
  );
}
