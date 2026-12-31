import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import StatsStrip from './components/StatsStrip';
import Leadership from './components/Leadership';
import CreatorNetwork from './components/CreatorNetwork';
import CampaignShowcase from './components/CampaignShowcase';
import ReelsScreenshotShowcase from './components/ReelsScreenshotShowcase';
import EditorsSpotlight from './components/EditorsSpotlight';
import Services from './components/Services';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import SoundToggle from './components/SoundToggle';
import { playClickSound, playPopSound } from './utils/soundEngine';

gsap.registerPlugin(ScrollTrigger);

function App() {
  const rootRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // Hero entrance timeline
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.from('.hero-wordmark', {
        y: 36,
        opacity: 0,
        duration: 0.9,
      })
        .from(
          '.hero-portrait',
          {
            y: 44,
            opacity: 0,
            duration: 0.95,
            clearProps: 'transform',
          },
          '-=0.7'
        )
        .from(
          '.hero-fade',
          {
            y: 22,
            opacity: 0,
            duration: 0.7,
            stagger: 0.08,
            clearProps: 'transform',
          },
          '-=0.58'
        );

      // Subtle scroll parallax on desktop hero elements
      const mm = gsap.matchMedia();
      mm.add('(min-width: 768px)', () => {
        gsap.to('.hero-wordmark', {
          yPercent: 18,
          ease: 'none',
          scrollTrigger: {
            trigger: '#hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });

        gsap.to('.hero-portrait', {
          yPercent: -8,
          ease: 'none',
          scrollTrigger: {
            trigger: '#hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      });

      // Scroll-triggered reveals across sections
      gsap.utils.toArray('.reveal-up').forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.72,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  // Global click/touch sound & haptic feedback across all buttons, links, and cards
  useEffect(() => {
    const handlePointerDown = (e) => {
      const target = e.target;
      if (!(target instanceof Element)) return;
      // Let explicit SFX-disabled controls (like the mute toggle itself) handle their own feedback
      if (target.closest('[data-sfx="none"]')) return;
      // Explicit popup triggers handle their own pop sound
      if (target.closest('[data-sfx="pop"]')) {
        playPopSound();
        return;
      }
      if (target.closest('button, a, [role="button"], summary, video')) {
        playClickSound();
      }
    };

    document.addEventListener('pointerdown', handlePointerDown, {
      passive: true,
    });
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, []);

  return (
    <div ref={rootRef} className="min-h-screen bg-[#060E1F] text-white">
      <Navbar />
      <main>
        <Hero />
        <StatsStrip />
        <Leadership />
        <CreatorNetwork />
        <CampaignShowcase />
        <ReelsScreenshotShowcase />
        <EditorsSpotlight />
        <Services />
        <Contact />
      </main>
      <Footer />
      <SoundToggle />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
