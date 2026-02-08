import { motion } from 'framer-motion';
import { ArrowLeft, Mail, MapPin, Clock } from 'lucide-react';
import Button from '../ui/Button';
import GlassCard from '../ui/GlassCard';
import Footer from '../layout/Footer';

interface ContactProps {
  onBack: () => void;
  onCtaClick?: () => void;
  onLearnMoreClick?: () => void;
}

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'marcus@thearchitect.fit',
    description: 'Placeholder email',
  },
  {
    icon: MapPin,
    label: 'Location',
    value: 'Los Angeles, CA',
    description: 'By appointment only',
  },
  {
    icon: Clock,
    label: 'Response Time',
    value: 'Within 24 hours',
    description: 'Mon - Fri',
  },
];

export default function Contact({ onBack, onCtaClick, onLearnMoreClick }: ContactProps) {
  return (
    <div className="min-h-screen bg-zinc-950 flex flex-col">
      <div className="max-w-5xl mx-auto px-4 lg:px-6 py-12 lg:py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-sm text-zinc-400 hover:text-zinc-50 transition-colors mb-12 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-center mb-12 lg:mb-16"
        >
          <span className="inline-block mb-4 text-accent text-sm font-semibold uppercase tracking-widest">
            Get in Touch
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight text-zinc-50 mb-4">
            Contact Marcus
          </h1>
          <p className="text-zinc-400 max-w-lg mx-auto">
            Have a question about a program or want to discuss a custom training
            protocol? Reach out directly.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <GlassCard>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  console.log('Contact form submitted (placeholder)');
                }}
                className="space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-zinc-300 mb-1.5">
                      First Name
                    </label>
                    <input
                      type="text"
                      placeholder="Your first name"
                      className="w-full bg-zinc-800/60 border border-zinc-700/50 rounded-lg px-4 py-3 text-zinc-50 placeholder-zinc-500 focus:outline-none focus:border-accent/50 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-300 mb-1.5">
                      Last Name
                    </label>
                    <input
                      type="text"
                      placeholder="Your last name"
                      className="w-full bg-zinc-800/60 border border-zinc-700/50 rounded-lg px-4 py-3 text-zinc-50 placeholder-zinc-500 focus:outline-none focus:border-accent/50 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-zinc-300 mb-1.5">
                    Email
                  </label>
                  <input
                    type="email"
                    placeholder="you@example.com"
                    className="w-full bg-zinc-800/60 border border-zinc-700/50 rounded-lg px-4 py-3 text-zinc-50 placeholder-zinc-500 focus:outline-none focus:border-accent/50 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-zinc-300 mb-1.5">
                    Subject
                  </label>
                  <select className="w-full bg-zinc-800/60 border border-zinc-700/50 rounded-lg px-4 py-3 text-zinc-50 focus:outline-none focus:border-accent/50 transition-colors appearance-none cursor-pointer">
                    <option value="general">General Inquiry</option>
                    <option value="program">Program Question</option>
                    <option value="custom">Custom Training Protocol</option>
                    <option value="corporate">Corporate Wellness</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-zinc-300 mb-1.5">
                    Message
                  </label>
                  <textarea
                    rows={5}
                    placeholder="Tell Marcus about your goals..."
                    className="w-full bg-zinc-800/60 border border-zinc-700/50 rounded-lg px-4 py-3 text-zinc-50 placeholder-zinc-500 focus:outline-none focus:border-accent/50 transition-colors resize-none"
                  />
                </div>

                <Button type="submit" size="lg" className="w-full">
                  Send Message
                </Button>
              </form>
            </GlassCard>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-2 space-y-4"
          >
            {contactInfo.map((info) => (
              <GlassCard key={info.label}>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                    <info.icon className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-zinc-300">
                      {info.label}
                    </p>
                    <p className="text-zinc-50 font-semibold">{info.value}</p>
                    <p className="text-xs text-zinc-500 mt-0.5">
                      {info.description}
                    </p>
                  </div>
                </div>
              </GlassCard>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 lg:mt-24 text-center"
        >
          <div className="relative py-12 sm:py-16 lg:py-20 overflow-hidden rounded-2xl">
            <div className="absolute inset-0 bg-gradient-to-b from-zinc-900/50 via-zinc-800/30 to-zinc-900/50" />
            <div className="absolute inset-0 opacity-[0.03]">
              <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                <defs>
                  <pattern
                    id="contact-cta-grid"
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
                <rect width="100%" height="100%" fill="url(#contact-cta-grid)" />
              </svg>
            </div>

            <div className="relative z-10 px-4">
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold uppercase tracking-tight text-zinc-50 mb-4">
                Ready to Transform?
              </h3>
              <p className="text-zinc-400 text-sm lg:text-base max-w-lg mx-auto mb-8">
                Skip the wait. Get instant access to world-class training protocols.
              </p>
              <div className="flex flex-col items-center gap-4">
                {onCtaClick && (
                  <Button onClick={onCtaClick} size="lg">
                    Get Your Program
                  </Button>
                )}
                {onLearnMoreClick && (
                  <button
                    onClick={onLearnMoreClick}
                    className="text-sm text-zinc-500 hover:text-accent transition-colors cursor-pointer font-medium underline decoration-zinc-700 hover:decoration-accent underline-offset-4"
                  >
                    Learn More
                  </button>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
      <Footer
        onContactClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        onGetStartedClick={onCtaClick || (() => {})}
        onNavigateToSection={(sectionId) => {
          onBack();
          setTimeout(() => {
            const el = document.getElementById(sectionId);
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }, 100);
        }}
      />
    </div>
  );
}
