import { useState, useEffect, useCallback } from 'react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import Navigation from './components/layout/Navigation';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Programs from './components/sections/Programs';
import SocialProof from './components/sections/SocialProof';
import FAQ from './components/sections/FAQ';
import FinalCTA from './components/sections/FinalCTA';
import Modal from './components/ui/Modal';
import LearnMoreModal from './components/ui/LearnMoreModal';
import BackToTop from './components/ui/BackToTop';
import Contact from './components/pages/Contact';
import Apply from './components/pages/Apply';
import Success from './components/pages/Success';
import Cancel from './components/pages/Cancel';

type Page = 'home' | 'contact' | 'apply' | 'success' | 'cancel';

/** Derive the page state from the current URL pathname. */
function pageFromPath(pathname: string): Page {
  if (pathname.startsWith('/apply/success') || pathname === '/success') return 'success';
  if (pathname.startsWith('/apply/cancel') || pathname === '/cancel') return 'cancel';
  if (pathname.startsWith('/apply')) return 'apply';
  if (pathname.startsWith('/contact')) return 'contact';
  return 'home';
}

export default function App() {
  const [page, setPage] = useState<Page>(() => pageFromPath(window.location.pathname));
  const [modalOpen, setModalOpen] = useState(false);
  const [learnMoreOpen, setLearnMoreOpen] = useState(false);

  // ── SPA navigation helper ──────────────────────────────────────
  const navigateSPA = useCallback((path: string) => {
    window.history.pushState({}, '', path);
    setPage(pageFromPath(path));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // ── Listen for browser back/forward ────────────────────────────
  useEffect(() => {
    const onPop = () => setPage(pageFromPath(window.location.pathname));
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const openModal = () => setModalOpen(true);
  const closeModal = () => setModalOpen(false);
  const openLearnMore = () => setLearnMoreOpen(true);
  const closeLearnMore = () => setLearnMoreOpen(false);

  const navigateToContact = () => navigateSPA('/contact');

  // ── Page renders ───────────────────────────────────────────────

  if (page === 'success') {
    return (
      <>
        <Success navigateSPA={navigateSPA} />
        <SpeedInsights />
      </>
    );
  }

  if (page === 'cancel') {
    return (
      <>
        <Cancel navigateSPA={navigateSPA} />
        <SpeedInsights />
      </>
    );
  }

  if (page === 'apply') {
    return (
      <>
        <Apply
          onBack={() => navigateSPA('/')}
          navigateSPA={navigateSPA}
        />
        <SpeedInsights />
      </>
    );
  }

  if (page === 'contact') {
    return (
      <>
        <Contact
          onBack={() => navigateSPA('/')}
          onCtaClick={openModal}
          onLearnMoreClick={openLearnMore}
        />
        <Modal
          isOpen={modalOpen}
          onClose={closeModal}
          navigateSPA={navigateSPA}
        />
        <LearnMoreModal
          isOpen={learnMoreOpen}
          onClose={closeLearnMore}
          onGetStarted={openModal}
        />
        <SpeedInsights />
      </>
    );
  }

  // ── Home page ─────────────────────────────────────────────────
  return (
    <>
      <Navigation
        onCtaClick={openModal}
        onContactClick={navigateToContact}
      />
      <main>
        <Hero onCtaClick={openModal} onLearnMoreClick={openLearnMore} />
        <About />
        <Programs navigateSPA={navigateSPA} onLearnMoreClick={openLearnMore} />
        <SocialProof />
        <FAQ />
        <FinalCTA onCtaClick={openModal} onLearnMoreClick={openLearnMore} />
      </main>
      <Footer
        onContactClick={navigateToContact}
        onGetStartedClick={openModal}
      />
      <Modal
        isOpen={modalOpen}
        onClose={closeModal}
        navigateSPA={navigateSPA}
      />
      <LearnMoreModal
        isOpen={learnMoreOpen}
        onClose={closeLearnMore}
        onGetStarted={openModal}
      />
      <BackToTop />
      <SpeedInsights />
    </>
  );
}
