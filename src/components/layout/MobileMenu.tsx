import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useEffect } from 'react';
import Button from '../ui/Button';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onCtaClick: () => void;
  onContactClick: () => void;
  onNavigate: (id: string) => void;
}

const navLinks = [
  { label: 'Programs', id: 'programs' },
  { label: 'Results', id: 'results' },
  { label: 'FAQ', id: 'faq' },
];

export default function MobileMenu({
  isOpen,
  onClose,
  onCtaClick,
  onContactClick,
  onNavigate,
}: MobileMenuProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
            onClick={onClose}
          />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed top-0 right-0 bottom-0 w-80 max-w-[85vw] bg-zinc-900/95 backdrop-blur-xl border-l border-zinc-800/50 z-[70] flex flex-col"
          >
            <div className="flex items-center justify-between p-5 border-b border-zinc-800/50">
              <span className="text-lg font-extrabold tracking-tight text-zinc-50 uppercase">
                The Architect
              </span>
              <button
                onClick={onClose}
                className="text-zinc-500 hover:text-zinc-300 transition-colors cursor-pointer"
                aria-label="Close menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 flex flex-col px-5 py-8 gap-1">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => onNavigate(link.id)}
                  className="text-left py-3 text-lg font-medium text-zinc-300 hover:text-zinc-50 transition-colors cursor-pointer"
                >
                  {link.label}
                </button>
              ))}
              <button
                onClick={onContactClick}
                className="text-left py-3 text-lg font-medium text-zinc-300 hover:text-zinc-50 transition-colors cursor-pointer"
              >
                Contact Marcus
              </button>
            </div>

            <div className="p-5 border-t border-zinc-800/50">
              <Button onClick={onCtaClick} size="lg" className="w-full">
                Get Your Program
              </Button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
