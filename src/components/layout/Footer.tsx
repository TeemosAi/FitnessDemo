import { useState } from 'react';
import LearnMoreModal from '../ui/LearnMoreModal';

interface FooterProps {
  onContactClick: () => void;
  onGetStartedClick: () => void;
  onNavigateToSection?: (sectionId: string) => void;
}

const scrollToSection = (id: string) => {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
};

export default function Footer({ onContactClick, onGetStartedClick, onNavigateToSection }: FooterProps) {
  const [isLearnMoreOpen, setIsLearnMoreOpen] = useState(false);

  return (
    <>
      <footer className="bg-zinc-900/50 border-t border-zinc-800/50">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 py-12 lg:py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 mb-10">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-lg font-extrabold tracking-tight text-zinc-50 uppercase">
                  The Architect
                </span>
                <span className="w-2 h-2 rounded-full bg-accent" />
              </div>
              <p className="text-sm text-zinc-500 leading-relaxed max-w-xs">
                Data-driven fitness blueprints engineered for high-performing
                professionals. Precision over guesswork.
              </p>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-zinc-300 uppercase tracking-wider mb-4">
                Navigate
              </h4>
              <ul className="space-y-2.5">
                {[
                  { label: 'Programs', id: 'programs' },
                  { label: 'Results', id: 'results' },
                  { label: 'FAQ', id: 'faq' },
                ].map((link) => (
                  <li key={link.id}>
                    <button
                      onClick={() => {
                        if (onNavigateToSection) {
                          onNavigateToSection(link.id);
                        } else {
                          scrollToSection(link.id);
                        }
                      }}
                      className="text-sm text-zinc-500 hover:text-zinc-300 transition-colors cursor-pointer"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
                <li>
                  <button
                    onClick={onContactClick}
                    className="text-sm text-zinc-500 hover:text-zinc-300 transition-colors cursor-pointer"
                  >
                    Contact Marcus
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-zinc-300 uppercase tracking-wider mb-4">
                Legal
              </h4>
              <ul className="space-y-2.5">
                <li>
                  <span className="text-sm text-zinc-500">Privacy Policy</span>
                </li>
                <li>
                  <span className="text-sm text-zinc-500">Terms of Service</span>
                </li>
                <li>
                  <span className="text-sm text-zinc-500">Refund Policy</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-zinc-800/50 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-zinc-600">
              &copy; {new Date().getFullYear()} The Architect Fitness Studio. All
              rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setIsLearnMoreOpen(true)}
                className="text-xs text-zinc-500 hover:text-accent transition-colors cursor-pointer font-medium"
              >
                Learn More
              </button>
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="text-xs text-zinc-500 hover:text-accent transition-colors cursor-pointer"
              >
                Back to top
              </button>
            </div>
          </div>
        </div>
      </footer>

      <LearnMoreModal
        isOpen={isLearnMoreOpen}
        onClose={() => setIsLearnMoreOpen(false)}
        onGetStarted={onGetStartedClick}
      />
    </>
  );
}
