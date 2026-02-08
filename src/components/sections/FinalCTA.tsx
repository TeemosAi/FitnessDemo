import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import Button from '../ui/Button';

interface FinalCTAProps {
  onCtaClick: () => void;
  onLearnMoreClick: () => void;
}

export default function FinalCTA({ onCtaClick, onLearnMoreClick }: FinalCTAProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      ref={ref}
      className="relative py-16 sm:py-24 lg:py-32 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 via-zinc-900/50 to-zinc-950" />
      <div className="absolute inset-0 opacity-[0.03]">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="cta-grid"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke="#CCFF00"
                strokeWidth="0.5"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#cta-grid)" />
        </svg>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 lg:px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold uppercase tracking-tight text-zinc-50 mb-6"
        >
          Stop Guessing.
          <br />
          <span className="text-accent">Start Building.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.15 }}
          className="text-zinc-400 text-base lg:text-lg max-w-xl mx-auto mb-10"
        >
          Your blueprint to peak performance is one decision away.
          Join the professionals who chose precision over guesswork.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.3 }}
          className="flex flex-col items-center gap-4"
        >
          <Button onClick={onCtaClick} size="lg">
            Get Your Program
          </Button>
          <button
            onClick={onLearnMoreClick}
            className="text-sm text-zinc-500 hover:text-accent transition-colors cursor-pointer font-medium underline decoration-zinc-700 hover:decoration-accent underline-offset-4"
          >
            Learn More
          </button>
        </motion.div>
      </div>
    </section>
  );
}
