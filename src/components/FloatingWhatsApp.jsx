import React from 'react';
import { MessageCircle } from 'lucide-react';
import { AGENCY_CONTACT } from '../data/agencyData';

const FloatingWhatsApp = () => {
  return (
    <a
      href={AGENCY_CONTACT.whatsappHref}
      target="_blank"
      rel="noreferrer"
      aria-label={`Chat on WhatsApp with Avery Devis Agency (${AGENCY_CONTACT.phoneDisplay})`}
      title={`WhatsApp: ${AGENCY_CONTACT.phoneDisplay}`}
      className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 inline-flex items-center gap-2 bg-[#C6A14A] hover:bg-[#DFBE6C] text-[#060E1F] border border-[#DFBE6C]/80 shadow-[0_10px_28px_rgba(0,0,0,0.42)] rounded-full p-3 sm:px-3.5 sm:py-2.5 transition-all duration-200 hover:-translate-y-0.5"
    >
      <MessageCircle className="w-5 h-5 shrink-0" />
      <span className="hidden sm:inline text-xs font-semibold tracking-[0.06em] uppercase pr-0.5">
        WhatsApp
      </span>
    </a>
  );
};

export default FloatingWhatsApp;
