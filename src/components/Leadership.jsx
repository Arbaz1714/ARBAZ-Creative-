import React from 'react';
import { ArrowUpRight, Mail, Phone } from 'lucide-react';
import { CREATIVE_LEAD } from '../data/agencyData';
import InstagramIcon from './InstagramIcon';

const Leadership = () => {
  const portraitSrc = `${import.meta.env.BASE_URL}${CREATIVE_LEAD.portraitPath}`;
  const { personalContact } = CREATIVE_LEAD;

  return (
    <section
      id="about"
      className="relative bg-[#060E1F] py-20 md:py-28 lg:py-32 border-b border-white/10 overflow-x-clip"
    >
      <div className="container-editorial">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left: Eyebrow + Arbaz Rollbaz Real Portrait */}
          <div className="reveal-up lg:col-span-5 flex flex-col items-start">
            <p className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.22em] text-[#DFBE6C] uppercase mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#DFBE6C]" />
              <span>{CREATIVE_LEAD.label}</span>
            </p>

            <div className="relative w-full max-w-[390px]">
              {/* Subtle gold geometric accent corner */}
              <div
                aria-hidden="true"
                className="hidden sm:block absolute -bottom-3 -right-3 w-full h-full rounded-2xl border border-[#C6A14A]/40"
              />
              <div className="relative z-10 aspect-[4/5] w-full rounded-2xl overflow-hidden bg-[#0B1730] border border-white/15 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
                <img
                  src={portraitSrc}
                  alt={`${CREATIVE_LEAD.name} — ${CREATIVE_LEAD.roleLine}`}
                  className="w-full h-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#060E1F]/90 via-[#060E1F]/25 to-transparent"
                />
                <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between">
                  <span className="font-condensed text-2xl tracking-[0.04em] text-white uppercase">
                    {CREATIVE_LEAD.name}
                  </span>
                  <span className="text-[10px] tracking-[0.18em] text-[#DFBE6C] uppercase">
                    Creative Lead
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Tall Condensed Editorial Intro (faithful to reference proportions) */}
          <div className="reveal-up lg:col-span-7 flex flex-col items-start">
            <h2 className="font-condensed font-semibold uppercase text-[clamp(2.8rem,6vw,5.2rem)] leading-[0.9] tracking-[-0.01em] text-white">
              {CREATIVE_LEAD.name}
            </h2>

            <p className="mt-4 text-sm sm:text-base font-medium tracking-[0.04em] text-[#DFBE6C]">
              {CREATIVE_LEAD.roleLine}
            </p>

            <p className="mt-7 font-condensed font-normal text-[clamp(1.75rem,3.3vw,2.65rem)] leading-[1.18] tracking-[0.01em] text-[#E6EBF4] max-w-2xl">
              {CREATIVE_LEAD.summary}
            </p>

            {/* Personal Contact Links — kept separate from official agency contact */}
            <div className="mt-9 pt-7 border-t border-white/12 w-full">
              <p className="text-[10px] font-medium tracking-[0.22em] text-[#9AA7BD] uppercase mb-4">
                Personal Contact — {CREATIVE_LEAD.name}
              </p>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={personalContact.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2.5 pl-4 pr-1.5 py-1.5 rounded-full bg-[#C6A14A] hover:bg-[#DFBE6C] text-[#060E1F] text-xs font-semibold tracking-[0.04em] transition-colors"
                >
                  <InstagramIcon className="w-3.5 h-3.5" />
                  <span>{personalContact.instagramHandle}</span>
                  <span className="w-6 h-6 rounded-full bg-[#060E1F] text-white flex items-center justify-center">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </a>

                <a
                  href={personalContact.emailHref}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/[0.06] hover:bg-white text-white hover:text-[#060E1F] border border-white/20 text-xs font-medium transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#DFBE6C]" />
                  <span>{personalContact.email}</span>
                </a>

                <a
                  href={personalContact.phoneHref}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/[0.06] hover:bg-white text-white hover:text-[#060E1F] border border-white/20 text-xs font-medium transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#DFBE6C]" />
                  <span>{personalContact.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Leadership;
