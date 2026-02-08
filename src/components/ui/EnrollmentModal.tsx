import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, User, Mail, Phone, CreditCard } from 'lucide-react';
import GlassCard from './GlassCard';
import Button from './Button';
import Badge from './Badge';
import ProgramIcon from '../placeholders/ProgramIcon';

interface EnrollmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPlan: {
    name: string;
    price: number;
    label: string;
    variant: 'hypertrophy' | 'transformation' | 'longevity';
    features: string[];
  };
}

export default function EnrollmentModal({
  isOpen,
  onClose,
  selectedPlan,
}: EnrollmentModalProps) {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    fitnessGoals: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Enrollment submitted:', { ...formData, plan: selectedPlan.name });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
          />

          <div className="fixed inset-0 z-50 overflow-y-auto">
            <div className="flex min-h-full items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="relative w-full max-w-6xl"
              >
                <div className="relative bg-zinc-950 rounded-2xl shadow-2xl border border-zinc-800/50 max-h-[90vh] overflow-y-auto">
                  <button
                    onClick={onClose}
                    className="absolute top-4 right-4 z-10 p-2 rounded-lg bg-zinc-900/50 hover:bg-zinc-800 transition-colors text-zinc-400 hover:text-zinc-100"
                  >
                    <X className="w-5 h-5" />
                  </button>

                  <div className="p-6 lg:p-8">
                    <div className="mb-6">
                      <h2 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-zinc-50 mb-2">
                        Complete Your Enrollment
                      </h2>
                      <p className="text-zinc-400">
                        You're one step away from transforming your fitness journey
                      </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
                      <div className="lg:col-span-2">
                        <form onSubmit={handleSubmit} className="space-y-6">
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
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
