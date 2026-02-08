import { motion } from 'framer-motion';
import { ChevronsDown } from 'lucide-react';
import Button from '../ui/Button';
import HeroGraphic from '../placeholders/HeroGraphic';
import ParticleSystem from '../ui/ParticleSystem';
import AnimatedStats from '../ui/AnimatedStats';

interface HeroProps {
  onCtaClick: () => void;
  onLearnMoreClick: () => void;
}

export default function Hero({ onCtaClick, onLearnMoreClick }: HeroProps) {
  const scrollToPrograms = () => {
    const el = document.getElementById('programs');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <HeroGraphic />
      <ParticleSystem />

      <div className="relative z-10 max-w-5xl mx-auto px-4 lg:px-6 text-center py-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <span className="inline-block mb-6 px-4 py-1.5 bg-accent/10 border border-accent/20 rounded-full text-xs font-semibold uppercase tracking-widest text-accent">
            Data-Driven Fitness Architecture
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.15 }}
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-extrabold uppercase tracking-tight leading-[0.95] text-zinc-50 mb-6"
        >
          Precision Training.
          <br />
          <span className="text-accent">Peak Performance.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut', delay: 0.35 }}
          className="text-base sm:text-lg lg:text-xl text-zinc-400 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Marcus Thorne's data-driven blueprints for high-performing
          professionals. Engineered for results. Built on science.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut', delay: 0.5 }}
          className="flex flex-col items-center gap-4"
        >
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button onClick={onCtaClick} size="lg">
              Get Your Program
            </Button>
            <Button onClick={scrollToPrograms} variant="outline" size="lg">
              View Blueprints
            </Button>
          </div>
          <button
            onClick={onLearnMoreClick}
            className="text-sm text-zinc-500 hover:text-accent transition-colors cursor-pointer font-medium underline decoration-zinc-700 hover:decoration-accent underline-offset-4"
          >
            Learn More
          </button>
        </motion.div>

        <div className="mt-16 lg:mt-20 pt-8 lg:pt-12 border-t border-zinc-800/50">
          <AnimatedStats />
        </div>
      </div>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        onClick={scrollToPrograms}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-zinc-500 hover:text-accent transition-colors cursor-pointer"
        aria-label="Scroll to programs"
      >
        <ChevronsDown className="w-6 h-6 animate-bounce-slow" />
      </motion.button>
    </section>
  );
}
