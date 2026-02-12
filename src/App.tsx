import { useState } from 'react';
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
import EnrollmentModal from './components/ui/EnrollmentModal';
import BackToTop from './components/ui/BackToTop';
import Contact from './components/pages/Contact';

interface SelectedPlan {
  name: string;
  price: number;
  label: string;
  variant: 'hypertrophy' | 'transformation' | 'longevity';
  features: string[];
}

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [learnMoreOpen, setLearnMoreOpen] = useState(false);
  const [enrollmentModalOpen, setEnrollmentModalOpen] = useState(false);
  const [page, setPage] = useState<'home' | 'contact'>('home');
  const [selectedPlan, setSelectedPlan] = useState<SelectedPlan | null>(null);

  const openModal = () => setModalOpen(true);
  const closeModal = () => setModalOpen(false);
  const openLearnMore = () => setLearnMoreOpen(true);
  const closeLearnMore = () => setLearnMoreOpen(false);
  const closeEnrollmentModal = () => setEnrollmentModalOpen(false);

  const navigateToContact = () => {
    setPage('contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToEnrollment = (plan: SelectedPlan) => {
    setSelectedPlan(plan);
    setEnrollmentModalOpen(true);
  };

  if (page === 'contact') {
    return (
      <>
        <Contact
          onBack={() => {
            setPage('home');
            window.scrollTo({ top: 0 });
          }}
          onCtaClick={openModal}
          onLearnMoreClick={openLearnMore}
        />
        <Modal isOpen={modalOpen} onClose={closeModal} />
        <LearnMoreModal
          isOpen={learnMoreOpen}
          onClose={closeLearnMore}
          onGetStarted={openModal}
        />
        {selectedPlan && (
          <EnrollmentModal
            isOpen={enrollmentModalOpen}
            onClose={closeEnrollmentModal}
            selectedPlan={selectedPlan}
          />
        )}
        <SpeedInsights />
      </>
    );
  }

  return (
    <>
      <Navigation
        onCtaClick={openModal}
        onContactClick={navigateToContact}
      />
      <main>
        <Hero onCtaClick={openModal} onLearnMoreClick={openLearnMore} />
        <About />
        <Programs onSelectPlan={navigateToEnrollment} onLearnMoreClick={openLearnMore} />
        <SocialProof />
        <FAQ />
        <FinalCTA onCtaClick={openModal} onLearnMoreClick={openLearnMore} />
      </main>
      <Footer
        onContactClick={navigateToContact}
        onGetStartedClick={openModal}
      />
      <Modal isOpen={modalOpen} onClose={closeModal} />
      <LearnMoreModal
        isOpen={learnMoreOpen}
        onClose={closeLearnMore}
        onGetStarted={openModal}
      />
      {selectedPlan && (
        <EnrollmentModal
          isOpen={enrollmentModalOpen}
          onClose={closeEnrollmentModal}
          selectedPlan={selectedPlan}
        />
      )}
      <BackToTop />
      <SpeedInsights />
    </>
  );
}
