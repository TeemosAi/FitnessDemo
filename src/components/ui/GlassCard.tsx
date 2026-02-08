import { motion } from 'framer-motion';
import type { ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  featured?: boolean;
  className?: string;
  onClick?: () => void;
}

export default function GlassCard({
  children,
  featured = false,
  className = '',
  onClick,
}: GlassCardProps) {
  return (
    <motion.div
      onClick={onClick}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className={`
        rounded-2xl p-6 lg:p-8 backdrop-blur-xl transition-all duration-300
        ${
          featured
            ? 'bg-zinc-900/70 border border-accent/30 shadow-accent-glow hover:shadow-accent-glow-lg'
            : 'bg-zinc-900/60 border border-white/[0.08] hover:bg-zinc-900/80 hover:border-zinc-700/50'
        }
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
}
