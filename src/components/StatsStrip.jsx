import React from 'react';
import {
  NETWORK_CATEGORIES,
  SERVICES,
  TOTAL_NETWORK_PAGES,
} from '../data/agencyData';

/**
 * Horizontal scrolling statistics strip — strictly uses verified figures
 * calculated from existing agencyData.js entries. Zero invented stats.
 */
const StatsStrip = () => {
  const verifiedItems = [
    `${TOTAL_NETWORK_PAGES.toLocaleString()} TOTAL PAGES`,
    `${NETWORK_CATEGORIES.length} NETWORK CATEGORIES`,
    `${String(SERVICES.length).padStart(2, '0')} CORE SERVICES`,
    ...NETWORK_CATEGORIES.slice(0, 5).map(
      (cat) => `${cat.count} ${cat.title.toUpperCase()}`
    ),
  ];

  const loopItems = [...verifiedItems, ...verifiedItems];

  return (
    <section
      aria-label="Verified agency network statistics"
      className="relative bg-[#071226] border-y border-white/10 py-5 md:py-6 overflow-hidden"
    >
      {/* Subtle left/right fade edges */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-16 md:w-28 bg-gradient-to-r from-[#060E1F] to-transparent z-10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-16 md:w-28 bg-gradient-to-l from-[#060E1F] to-transparent z-10"
      />

      <div className="stats-marquee-track items-center">
        {loopItems.map((item, idx) => (
          <div
            key={`${item}-${idx}`}
            className="flex items-center gap-6 md:gap-9 px-3 md:px-4 whitespace-nowrap"
          >
            <span className="font-condensed text-2xl sm:text-3xl md:text-[2.15rem] font-semibold tracking-[0.04em] text-white uppercase">
              {item}
            </span>
            <span
              aria-hidden="true"
              className="text-[#C6A14A] text-base md:text-lg select-none"
            >
              ✦
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default StatsStrip;
