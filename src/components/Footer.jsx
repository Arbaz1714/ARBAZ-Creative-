import React from 'react';
import { AGENCY } from '../data/agencyData';

const Footer = () => {
  const logoSrc = `${import.meta.env.BASE_URL}${AGENCY.logoPath}`;

  return (
    <footer className="bg-[#060E1F] border-t border-white/10 pt-8 pb-20 sm:pb-8">
      <div className="container-editorial">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 sm:pr-44">
        <a href="#hero" className="flex items-center gap-3">
          <span className="logo-plaque rounded-full w-9 h-9 p-1 flex items-center justify-center overflow-hidden">
            <img
              src={logoSrc}
              alt="Avery Devis Agency"
              className="w-full h-full object-contain"
            />
          </span>
          <span className="font-condensed text-base font-semibold tracking-[0.08em] text-white uppercase">
            {AGENCY.name}
          </span>
        </a>

        <nav className="flex flex-wrap items-center justify-center gap-6" aria-label="Footer">
          {AGENCY.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs text-[#9AA7BD] hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="text-xs text-[#9AA7BD] hover:text-white transition-colors"
          >
            Contact
          </a>
        </nav>

        <p className="text-[11px] text-[#9AA7BD]">
          © {AGENCY.year} {AGENCY.name}
        </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
