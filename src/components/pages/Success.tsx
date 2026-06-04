import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, ArrowRight } from 'lucide-react';
import Button from '../ui/Button';

interface SuccessProps {
  navigateSPA: (path: string) => void;
}

export default function Success({ navigateSPA }: SuccessProps) {
  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, []);

  return (
    <div className="min-h-screen bg-zinc-950 flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="max-w-lg w-full text-center"
      >
        {/* Animated check icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200, damping: 15 }}
          className="mx-auto mb-8 w-24 h-24 rounded-full bg-accent/10 flex items-center justify-center"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <CheckCircle className="w-12 h-12 text-accent" />
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <span className="inline-block mb-4 text-accent text-sm font-semibold uppercase tracking-widest">
            Payment Successful
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-zinc-50 mb-4">
            Welcome to The Architect
          </h1>
          <p className="text-zinc-400 mb-8 leading-relaxed">
            Your application has been received and your payment has been processed
            successfully. Check your email for a confirmation receipt and details
            on your next steps.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="space-y-4"
        >
          <div className="p-4 bg-zinc-900/60 backdrop-blur-xl border border-white/[0.08] rounded-xl text-left">
            <h3 className="text-sm font-semibold text-zinc-300 mb-2">
              What happens next?
            </h3>
            <ul className="space-y-2 text-xs text-zinc-400">
              <li className="flex items-start gap-2">
                <span className="text-accent font-bold mt-0.5">1.</span>
                You'll receive a confirmation email with your receipt.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent font-bold mt-0.5">2.</span>
                Our team will review your application and goals.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-accent font-bold mt-0.5">3.</span>
                You'll get access to your program within 24 hours.
              </li>
            </ul>
          </div>

          <Button
            onClick={() => navigateSPA('/')}
            variant="primary"
            className="w-full"
          >
            Return to Home
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </motion.div>
      </motion.div>
    </div>
  );
}
