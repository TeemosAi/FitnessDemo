import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Mail, Calendar } from 'lucide-react';
import Button from '../ui/Button';

interface SuccessProps {
  navigateSPA: (path: string) => void;
}

export default function Success({ navigateSPA }: SuccessProps) {
  const [planName, setPlanName] = useState('12-Week Transformation');

  useEffect(() => {
    window.scrollTo({ top: 0 });
    const params = new URLSearchParams(window.location.search);
    const planParam = params.get('plan');
    if (planParam) {
      setPlanName(planParam);
    }
  }, []);

  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="max-w-md w-full bg-zinc-900/30 backdrop-blur-xl border border-zinc-800/60 rounded-2xl p-8 md:p-10 text-center shadow-2xl"
      >
        {/* Rounded green check mark */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.15 }}
          className="mx-auto mb-6 w-16 h-16 rounded-full bg-accent/15 border border-accent/30 flex items-center justify-center shadow-[0_0_20px_rgba(180,244,12,0.15)]"
        >
          <Check className="w-8 h-8 text-accent" strokeWidth={3} />
        </motion.div>

        <h1 className="text-4xl md:text-5xl font-black tracking-tight text-zinc-50 uppercase mb-4">
          You're In!
        </h1>
        
        <p className="text-sm text-zinc-400 mb-8 leading-relaxed">
          Your payment was successful and your application has been received. Marcus will review it and reach out within 24 hours to kick off your {planName.toLowerCase()}.
        </p>

        {/* What happens next section */}
        <div className="text-left mb-8">
          <h2 className="text-xs font-black tracking-widest text-accent uppercase mb-5">
            What Happens Next
          </h2>
          
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-lg bg-zinc-800/40 border border-zinc-700/30 flex items-center justify-center flex-shrink-0">
                <Mail className="w-5 h-5 text-accent" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-zinc-200">Check your inbox</h3>
                <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                  You'll receive a payment receipt from Stripe and a welcome email from Marcus shortly.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-lg bg-zinc-800/40 border border-zinc-700/30 flex items-center justify-center flex-shrink-0">
                <Calendar className="w-5 h-5 text-accent" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-zinc-200">Onboarding call</h3>
                <p className="text-xs text-zinc-400 mt-1 leading-relaxed">
                  Marcus will schedule your first 1-on-1 video call to design your personalized program.
                </p>
              </div>
            </div>
          </div>
        </div>

        <Button
          onClick={() => navigateSPA('/')}
          variant="outline"
          className="w-full border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:border-zinc-700"
        >
          Back to Home
        </Button>
      </motion.div>
    </div>
  );
}
