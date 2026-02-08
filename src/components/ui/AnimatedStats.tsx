import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { useEffect } from 'react';

interface StatProps {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
  duration?: number;
}

function AnimatedStat({ value, suffix = '', prefix = '', label, duration = 2 }: StatProps) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (latest) => Math.round(latest));

  useEffect(() => {
    const controls = animate(count, value, { duration, ease: 'easeOut' });
    return controls.stop;
  }, [count, value, duration]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="flex flex-col items-center"
    >
      <div className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-accent mb-2">
        {prefix}
        <motion.span>{rounded}</motion.span>
        {suffix}
      </div>
      <div className="text-xs sm:text-sm text-zinc-400 uppercase tracking-wider font-medium">
        {label}
      </div>
    </motion.div>
  );
}

export default function AnimatedStats() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 0.7, duration: 0.8 }}
      className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 lg:gap-12 max-w-4xl mx-auto"
    >
      <AnimatedStat value={1247} suffix="+" label="Transformations" />
      <AnimatedStat value={98} suffix="%" label="Success Rate" />
      <AnimatedStat value={15} suffix="K+" label="Workouts Done" />
      <AnimatedStat value={4.9} suffix="/5" label="Avg Rating" duration={2.5} />
    </motion.div>
  );
}
