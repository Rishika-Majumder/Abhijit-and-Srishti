import { useCallback, useEffect, useRef, useState } from 'react';
import EnvelopeGate from './components/EnvelopeGate';
import PetalsCanvas from './components/PetalsCanvas';
import ScrollProgress from './components/ScrollProgress';
import MusicToggle from './components/MusicToggle';
import HeroSection from './components/HeroSection';
import CoupleSection from './components/CoupleSection';
import CelebrationsTimeline from './components/CelebrationsTimeline';
import VenueGuide from './components/VenueGuide';
import FooterSection from './components/FooterSection';

export default function App() {
  const [envelopeVisible, setEnvelopeVisible] = useState(true);
  const [envelopeOpened, setEnvelopeOpened] = useState(false);

  const petalsRef = useRef(null);
  const musicRef = useRef(null);

  // Lock body scroll while envelope overlay is visible
  useEffect(() => {
    document.body.classList.toggle('locked', envelopeVisible);
    if (!envelopeVisible) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
    return () => document.body.classList.remove('locked');
  }, [envelopeVisible]);

  // Scroll-triggered reveal observer
  useEffect(() => {
    const targets = document.querySelectorAll('.reveal-on-scroll');

    function revealInView() {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      targets.forEach((el) => {
        if (el.classList.contains('appear')) return;
        const rect = el.getBoundingClientRect();
        if (rect.top < vh * 0.96) {
          el.classList.add('appear');
        }
      });
    }

    let observer = null;
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('appear');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px 60px 0px' }
      );
      targets.forEach((el) => observer.observe(el));
    } else {
      targets.forEach((el) => el.classList.add('appear'));
    }

    window.addEventListener('scroll', revealInView, { passive: true });
    if (!envelopeVisible) {
      requestAnimationFrame(revealInView);
    }

    return () => {
      window.removeEventListener('scroll', revealInView);
      if (observer) observer.disconnect();
    };
  }, [envelopeVisible]);

  const handleOpenSeal = useCallback(() => {
    setEnvelopeOpened(true);
    musicRef.current?.tryStart();
  }, []);

  const handleEnterInvitation = useCallback(() => {
    setEnvelopeVisible(false);
  }, []);

  const handleConfettiBurst = useCallback((x, y) => {
    petalsRef.current?.burst(x, y);
  }, []);

  return (
    <>
      <PetalsCanvas ref={petalsRef} />
      <ScrollProgress />
      <MusicToggle ref={musicRef} />

      <EnvelopeGate
        visible={envelopeVisible}
        opened={envelopeOpened}
        onOpenSeal={handleOpenSeal}
        onEnter={handleEnterInvitation}
      />

      <main className="main-content" id="mainContent">
        <HeroSection
          onConfettiBurst={handleConfettiBurst}
          isInvitationOpen={!envelopeVisible}
        />
        <CoupleSection />
        <CelebrationsTimeline />
        <VenueGuide />
        <FooterSection />
      </main>
    </>
  );
}
