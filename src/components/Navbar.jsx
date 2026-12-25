import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, MessageCircle, X } from 'lucide-react';
import { AGENCY, AGENCY_CONTACT } from '../data/agencyData';
import { playCloseSound, playPopSound } from '../utils/soundEngine';
import InstagramIcon from './InstagramIcon';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const logoSrc = `${import.meta.env.BASE_URL}${AGENCY.logoPath}`;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#060E1F]/90 backdrop-blur-md border-b border-white/10 py-2.5'
            : 'bg-transparent py-4 md:py-5'
        }`}
      >
        <div className="container-editorial flex items-center justify-between gap-4">
          {/* Left: Official Logo Plaque + Condensed Agency Name */}
          <a
            href="#hero"
            className="flex items-center gap-2.5 shrink-0 group"
            aria-label="Avery Devis Agency home"
          >
            <span className="logo-plaque rounded-full w-9 h-9 md:w-10 md:h-10 p-1 flex items-center justify-center overflow-hidden shrink-0">
              <img
                src={logoSrc}
                alt="Avery Devis Agency Logo"
                className="w-full h-full object-contain"
              />
            </span>
            <span className="font-condensed text-lg md:text-xl font-semibold tracking-[0.06em] text-white uppercase leading-none">
              {AGENCY.shortName}
            </span>
          </a>

          {/* Center: Sleek Translucent Pill Nav Bar (reference inspired) */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-1 px-1.5 py-1.5 rounded-full bg-white/[0.08] backdrop-blur-md border border-white/15"
          >
            {AGENCY.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-4 py-1.5 rounded-full text-xs font-medium tracking-[0.03em] text-white/85 hover:text-[#060E1F] hover:bg-white transition-all duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right: Instagram Icon + Compact Contact Us Pill */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={AGENCY_CONTACT.instagramUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Visit Avery Devis Agency on Instagram"
              title="Official Instagram"
              className="w-9 h-9 rounded-full bg-white/[0.08] hover:bg-white border border-white/20 text-white hover:text-[#060E1F] flex items-center justify-center transition-all duration-200"
            >
              <InstagramIcon className="w-4 h-4" />
            </a>

            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-2 pl-4 pr-1.5 py-1.5 rounded-full bg-[#C6A14A] hover:bg-[#DFBE6C] text-[#060E1F] text-xs font-semibold tracking-[0.04em] transition-colors duration-200"
            >
              <span>Contact Us</span>
              <span className="w-6 h-6 rounded-full bg-[#060E1F] text-white flex items-center justify-center">
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </a>

            <button
              type="button"
              data-sfx="none"
              onClick={() => {
                setMenuOpen((prev) => {
                  const next = !prev;
                  if (next) playPopSound();
                  else playCloseSound();
                  return next;
                });
              }}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              className="md:hidden w-9 h-9 rounded-full bg-white/[0.1] border border-white/20 text-white flex items-center justify-center cursor-pointer"
            >
              {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Editorial Menu */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#060E1F] pt-24 pb-8 px-6 flex flex-col justify-between md:hidden overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile menu"
        >
          <nav className="flex flex-col border-t border-white/15">
            {AGENCY.navLinks.map((link, idx) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-baseline justify-between py-4 border-b border-white/15 font-condensed text-3xl tracking-[0.03em] text-white hover:text-[#DFBE6C] uppercase transition-colors"
              >
                <span>{link.label}</span>
                <span className="text-xs font-sans text-[#C6A14A]">0{idx + 1}</span>
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="flex items-baseline justify-between py-4 border-b border-white/15 font-condensed text-3xl tracking-[0.03em] text-[#DFBE6C] uppercase"
            >
              <span>Contact Us</span>
              <span className="text-xs font-sans">05</span>
            </a>
          </nav>

          <div className="mt-8 flex flex-col gap-3">
            <a
              href={AGENCY_CONTACT.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full py-3.5 rounded-full bg-white text-[#060E1F] text-xs font-semibold tracking-[0.08em] uppercase flex items-center justify-center gap-2"
            >
              <InstagramIcon className="w-4 h-4 text-[#0D1E3A]" />
              <span>Visit Our Instagram</span>
            </a>
            <a
              href={AGENCY_CONTACT.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="w-full py-3.5 rounded-full bg-[#C6A14A] text-[#060E1F] text-xs font-semibold tracking-[0.08em] uppercase flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Enquiry</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
