import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { XCircle, ArrowLeft, RotateCcw } from 'lucide-react';
import Button from '../ui/Button';

interface CancelProps {
  navigateSPA: (path: string) => void;
}

export default function Cancel({ navigateSPA }: CancelProps) {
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
        {/* Animated X icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200, damping: 15 }}
          className="mx-auto mb-8 w-24 h-24 rounded-full bg-zinc-800/60 flex items-center justify-center"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <XCircle className="w-12 h-12 text-zinc-400" />
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <span className="inline-block mb-4 text-zinc-500 text-sm font-semibold uppercase tracking-widest">
            Payment Cancelled
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-zinc-50 mb-4">
            No Charges Made
          </h1>
          <p className="text-zinc-400 mb-8 leading-relaxed">
            Your payment was cancelled and you haven't been charged. You can try
            again anytime or return to the home page.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="flex flex-col sm:flex-row gap-3"
        >
          <Button
            onClick={() => navigateSPA('/apply')}
            variant="primary"
            className="flex-1"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            Try Again
          </Button>
          <Button
            onClick={() => navigateSPA('/')}
            variant="outline"
            className="flex-1"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Return Home
          </Button>
        </motion.div>
      </motion.div>
    </div>
  );
}
