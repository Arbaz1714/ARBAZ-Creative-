import React from 'react';
import { ArrowUpRight, Mail, MessageCircle, Phone } from 'lucide-react';
import { AGENCY, AGENCY_CONTACT } from '../data/agencyData';
import InstagramIcon from './InstagramIcon';

const Contact = () => {
  return (
    <section
      id="contact"
      className="relative bg-[#0D1E3A] text-white py-20 md:py-28 lg:py-32 overflow-hidden"
    >
      {/* Subtle gold ambient radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-24 w-[480px] h-[480px] rounded-full opacity-35 blur-[100px]"
        style={{
          background:
            'radial-gradient(circle, rgba(198,161,74,0.45) 0%, rgba(13,30,58,0) 70%)',
        }}
      />

      <div className="relative z-10 container-editorial">
        <div className="reveal-up grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column */}
          <div className="lg:col-span-5">
            <p className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.22em] text-[#DFBE6C] uppercase mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#DFBE6C]" />
              <span>Official Business Contact</span>
            </p>
            <h2 className="font-condensed font-semibold uppercase text-white text-[clamp(3rem,6.5vw,5.4rem)] leading-[0.88]">
              Let&apos;s Work{' '}
              <span className="text-[#DFBE6C]">Together.</span>
            </h2>
            <p className="mt-5 text-sm sm:text-base text-white/75 max-w-md leading-relaxed">
              Connect with {AGENCY.name} for influencer marketing, PR campaigns,
              brand promotions, and AI creative production.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3">
              <a
                href={AGENCY_CONTACT.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2.5 pl-5 pr-2 py-2 rounded-full bg-[#C6A14A] hover:bg-[#DFBE6C] text-[#060E1F] text-xs font-semibold tracking-[0.06em] uppercase transition-all duration-200 hover:-translate-y-0.5"
              >
                <InstagramIcon className="w-4 h-4" />
                <span>Visit Our Instagram</span>
                <span className="w-7 h-7 rounded-full bg-[#060E1F] text-white flex items-center justify-center">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </a>
              <a
                href={AGENCY_CONTACT.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-white/25 hover:border-[#DFBE6C] hover:bg-white hover:text-[#060E1F] text-white text-xs font-medium tracking-[0.06em] uppercase transition-all duration-200 hover:-translate-y-0.5"
              >
                <MessageCircle className="w-4 h-4 text-[#DFBE6C]" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>
          </div>

          {/* Right Column: Official Agency Details */}
          <div className="lg:col-span-7 border-t border-white/15 divide-y divide-white/15">
            <a
              href={AGENCY_CONTACT.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between gap-4 py-5 group"
            >
              <div className="flex items-center gap-4 min-w-0">
                <span className="w-11 h-11 rounded-full bg-white/[0.06] border border-white/20 group-hover:border-[#DFBE6C] flex items-center justify-center shrink-0 transition-colors">
                  <InstagramIcon className="w-4 h-4 text-[#DFBE6C]" />
                </span>
                <div className="min-w-0">
                  <span className="block text-[10px] tracking-[0.2em] text-white/55 uppercase">
                    Official Agency Instagram
                  </span>
                  <span className="block text-base sm:text-lg font-medium text-white group-hover:text-[#DFBE6C] transition-colors truncate">
                    {AGENCY_CONTACT.instagramHandle}
                  </span>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#DFBE6C] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href={AGENCY_CONTACT.emailHref}
              className="flex items-center justify-between gap-4 py-5 group"
            >
              <div className="flex items-center gap-4 min-w-0">
                <span className="w-11 h-11 rounded-full bg-white/[0.06] border border-white/20 group-hover:border-[#DFBE6C] flex items-center justify-center shrink-0 transition-colors">
                  <Mail className="w-4 h-4 text-[#DFBE6C]" />
                </span>
                <div className="min-w-0">
                  <span className="block text-[10px] tracking-[0.2em] text-white/55 uppercase">
                    Official Email
                  </span>
                  <span className="block text-base sm:text-lg font-medium text-white group-hover:text-[#DFBE6C] transition-colors truncate">
                    {AGENCY_CONTACT.email}
                  </span>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#DFBE6C] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            {AGENCY_CONTACT.whatsappNumbers.map((entry) => (
              <div
                key={entry.display}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-5"
              >
                <a
                  href={entry.phoneHref}
                  className="flex items-center gap-4 min-w-0 group"
                >
                  <span className="w-11 h-11 rounded-full bg-white/[0.06] border border-white/20 group-hover:border-[#DFBE6C] flex items-center justify-center shrink-0 transition-colors">
                    <Phone className="w-4 h-4 text-[#DFBE6C]" />
                  </span>
                  <div className="min-w-0">
                    <span className="block text-[10px] tracking-[0.2em] text-white/55 uppercase">
                      {entry.label}
                    </span>
                    <span className="block text-base sm:text-lg font-medium text-white group-hover:text-[#DFBE6C] transition-colors">
                      {entry.display}
                    </span>
                  </div>
                </a>

                <div className="flex items-center gap-2 sm:shrink-0 pl-[60px] sm:pl-0">
                  <a
                    href={entry.phoneHref}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/20 hover:border-[#DFBE6C] text-[11px] font-medium tracking-[0.06em] uppercase text-white/90 hover:text-[#DFBE6C] transition-colors"
                  >
                    <Phone className="w-3 h-3" />
                    <span>Call</span>
                  </a>
                  <a
                    href={entry.whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#C6A14A] hover:bg-[#DFBE6C] text-[#060E1F] text-[11px] font-semibold tracking-[0.06em] uppercase transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
