import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Award, Users, TrendingUp } from 'lucide-react';

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  const achievements = [
    {
      icon: TrendingUp,
      label: 'Clients Transformed',
      value: '500+',
      description: 'Real results across all fitness levels',
    },
    {
      icon: Award,
      label: 'Industry Experience',
      value: '18+ Years',
      description: 'Proven methodology and expertise',
    },
    {
      icon: Users,
      label: 'Program Variants',
      value: '10+',
      description: 'Customized for every goal',
    },
  ];

  return (
    <section
      ref={ref}
      className="relative py-12 sm:py-16 md:py-24 lg:py-32 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 via-zinc-900/30 to-zinc-950" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 lg:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: 'easeOut' }}
          >
            <span className="inline-block mb-4 text-accent text-sm font-semibold uppercase tracking-widest">
              About The Architect
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold uppercase tracking-tight text-zinc-50 mb-6">
              Marcus Thorne
            </h2>
            <p className="text-zinc-400 text-base leading-relaxed mb-4">
              Marcus Thorne isn't your typical fitness coach. For over 18 years, he's
              engineered transformation protocols for high-performing professionals—CEOs,
              entrepreneurs, and executives who demand precision, not philosophy.
            </p>
            <p className="text-zinc-400 text-base leading-relaxed mb-6">
              His methodology combines sports science, biohacking optimization, and
              behavioral psychology to create systems that work in the real world. No
              gimmicks. No pseudoscience. Just data-driven blueprints that deliver
              measurable results.
            </p>
            <p className="text-zinc-400 text-base leading-relaxed">
              Whether you're optimizing for muscle architecture, metabolic performance, or
              executive longevity, Marcus builds your blueprint. More than 500 clients
              have trusted his systems to transform their physiques, their health, and
              their lives.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.1 }}
            className="grid grid-cols-1 gap-6"
          >
            {achievements.map((item, idx) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + idx * 0.1 }}
                className="bg-zinc-900/60 backdrop-blur-xl border border-white/[0.08] rounded-2xl p-6 hover:bg-zinc-900/80 hover:border-accent/20 transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-1">
                      {item.label}
                    </p>
                    <p className="text-2xl sm:text-3xl font-extrabold text-zinc-50">
                      {item.value}
                    </p>
                    <p className="text-sm text-zinc-500 mt-1">{item.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
