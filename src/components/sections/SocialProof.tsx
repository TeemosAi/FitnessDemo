import { motion } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';
import SectionWrapper from '../ui/SectionWrapper';
import GlassCard from '../ui/GlassCard';
import Badge from '../ui/Badge';
import AvatarPlaceholder from '../placeholders/AvatarPlaceholder';

const testimonials = [
  {
    name: 'Sarah Jenkins',
    initials: 'SJ',
    program: '12-Week Transformation',
    metric: 'VO\u2082 Max +22%',
    description:
      'Went from desk-bound executive to completing her first half-marathon in 14 weeks. Tracked every metric, followed every protocol.',
    image: 'https://images.pexels.com/photos/3757376/pexels-photo-3757376.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
  },
  {
    name: 'David Chen',
    initials: 'DC',
    program: 'Hypertrophy Blueprint',
    metric: '-14lb Fat Loss',
    description:
      'Dropped 14 pounds of fat while gaining lean muscle mass in just 12 weeks. His body composition completely transformed.',
    image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
  },
  {
    name: 'Marcus Miller',
    initials: 'MM',
    program: 'Executive Longevity',
    metric: 'Deadlift +135lb',
    description:
      'At 52, hit a lifetime PR while optimizing his bloodwork markers across the board. Proof that age is just data.',
    image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

export default function SocialProof() {
  return (
    <SectionWrapper id="results" className="py-12 sm:py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 lg:px-6">
        <div className="text-center mb-12 lg:mb-16">
          <div className="flex items-center justify-center gap-2 mb-4">
            <ShieldCheck className="w-5 h-5 text-accent" />
            <span className="text-accent text-sm font-semibold uppercase tracking-widest">
              Verified Results
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight text-zinc-50 mb-4">
            Real Data. Real Clients.
          </h2>
          <p className="text-zinc-400 max-w-xl mx-auto">
            Every metric tracked. Every result verified. No fluff, just
            measurable progress.
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {testimonials.map((t) => (
            <motion.div key={t.name} variants={cardVariants}>
              <GlassCard className="h-full">
                <div className="flex items-center gap-4 mb-5">
                  <img
                    src={t.image}
                    alt={t.name}
                    className="w-14 h-14 rounded-full object-cover border border-zinc-700/50"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none';
                      (e.target as HTMLImageElement).nextElementSibling?.classList.remove('hidden');
                    }}
                  />
                  <AvatarPlaceholder initials={t.initials} className="hidden" />
                  <div>
                    <p className="font-semibold text-zinc-50">{t.name}</p>
                    <p className="text-xs text-zinc-500">{t.program}</p>
                  </div>
                </div>

                <div className="mb-4">
                  <span className="text-2xl lg:text-3xl font-extrabold text-accent">
                    {t.metric}
                  </span>
                </div>

                <p className="text-sm text-zinc-400 leading-relaxed mb-4">
                  {t.description}
                </p>

                <Badge>
                  <ShieldCheck className="w-3 h-3" />
                  Verified
                </Badge>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
