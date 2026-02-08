import { useState, useEffect } from 'react';
import { Menu } from 'lucide-react';
import { motion } from 'framer-motion';
import Button from '../ui/Button';
import MobileMenu from './MobileMenu';

interface NavigationProps {
  onCtaClick: () => void;
  onContactClick: () => void;
}

export default function Navigation({ onCtaClick, onContactClick }: NavigationProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-zinc-950/90 backdrop-blur-xl border-b border-zinc-800/50'
            : 'bg-transparent'
        }`}
      >
        <nav
          className="max-w-7xl mx-auto px-4 lg:px-6 h-16 lg:h-20 flex items-center justify-between"
          aria-label="Main navigation"
        >
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2"
          >
            <span className="text-lg lg:text-xl font-extrabold tracking-tight text-zinc-50 uppercase">
              The Architect
            </span>
            <span className="w-2 h-2 rounded-full bg-accent" />
          </a>

          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection('programs')}
              className="text-sm text-zinc-400 hover:text-zinc-50 transition-colors cursor-pointer"
            >
              Programs
            </button>
            <button
              onClick={() => scrollToSection('results')}
              className="text-sm text-zinc-400 hover:text-zinc-50 transition-colors cursor-pointer"
            >
              Results
            </button>
            <button
              onClick={() => scrollToSection('faq')}
              className="text-sm text-zinc-400 hover:text-zinc-50 transition-colors cursor-pointer"
            >
              FAQ
            </button>
            <button
              onClick={onContactClick}
              className="text-sm text-zinc-400 hover:text-zinc-50 transition-colors cursor-pointer"
            >
              Contact
            </button>
            <Button onClick={onCtaClick} size="sm">
              Get Your Program
            </Button>
          </div>

          <button
            onClick={() => setMenuOpen(true)}
            className="md:hidden text-zinc-400 hover:text-zinc-50 transition-colors cursor-pointer"
            aria-label="Open menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </nav>
      </motion.header>

      <MobileMenu
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        onCtaClick={() => {
          setMenuOpen(false);
          onCtaClick();
        }}
        onContactClick={() => {
          setMenuOpen(false);
          onContactClick();
        }}
        onNavigate={scrollToSection}
      />
    </>
  );
}
