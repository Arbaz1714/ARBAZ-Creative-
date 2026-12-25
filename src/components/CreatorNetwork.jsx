import React, { useEffect, useMemo, useRef, useState } from 'react';
import { INSTAGRAM_CATEGORIES } from '../data/instagramCategories';
import { playCloseSound, playPopSound } from '../utils/soundEngine';
import CategoryDetailView from './CategoryDetailView';

const HASH_PREFIX = '#network/';

const getCategoryIdFromHash = () => {
  if (typeof window === 'undefined') return null;
  const hash = window.location.hash;
  if (!hash.startsWith(HASH_PREFIX)) return null;
  const id = decodeURIComponent(hash.slice(HASH_PREFIX.length));
  return INSTAGRAM_CATEGORIES.some((cat) => cat.id === id) ? id : null;
};

const CreatorNetwork = () => {
  const sectionRef = useRef(null);
  const [selectedId, setSelectedId] = useState(getCategoryIdFromHash);

  const selectedIndex = useMemo(
    () => INSTAGRAM_CATEGORIES.findIndex((cat) => cat.id === selectedId),
    [selectedId]
  );

  const selectedCategory =
    selectedIndex >= 0 ? INSTAGRAM_CATEGORIES[selectedIndex] : null;

  // Keep state synced with browser Back/Forward buttons and direct hash links
  useEffect(() => {
    const syncFromHash = () => {
      setSelectedId(getCategoryIdFromHash());
    };
    window.addEventListener('hashchange', syncFromHash);
    window.addEventListener('popstate', syncFromHash);
    return () => {
      window.removeEventListener('hashchange', syncFromHash);
      window.removeEventListener('popstate', syncFromHash);
    };
  }, []);

  // Scroll smoothly to #network if landing directly on #network/<slug>
  useEffect(() => {
    if (getCategoryIdFromHash() && sectionRef.current) {
      sectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectCategory = (id) => {
    playPopSound();
    setSelectedId(id);
    const targetHash = `${HASH_PREFIX}${encodeURIComponent(id)}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
    sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleBackToCategories = () => {
    playCloseSound();
    setSelectedId(null);
    if (window.location.hash !== '#network') {
      window.history.pushState(null, '', '#network');
    }
    sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const prevCategory =
    selectedIndex > 0 ? INSTAGRAM_CATEGORIES[selectedIndex - 1] : null;
  const nextCategory =
    selectedIndex >= 0 && selectedIndex < INSTAGRAM_CATEGORIES.length - 1
      ? INSTAGRAM_CATEGORIES[selectedIndex + 1]
      : null;

  return (
    <section
      id="network"
      ref={sectionRef}
      className="relative bg-[#060E1F] py-20 md:py-28 lg:py-32 border-b border-white/10 scroll-mt-20 overflow-x-clip"
    >
      {/* Subtle ambient navy/gold background glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 w-[440px] h-[440px] rounded-full opacity-25 blur-[110px]"
        style={{
          background:
            'radial-gradient(circle, rgba(198,161,74,0.45) 0%, rgba(6,14,31,0) 70%)',
        }}
      />

      <div className="relative z-10 container-editorial">
        {selectedCategory ? (
          <CategoryDetailView
            category={selectedCategory}
            categoryIndex={selectedIndex}
            totalCategories={INSTAGRAM_CATEGORIES.length}
            onBack={handleBackToCategories}
            onSelectCategory={handleSelectCategory}
            prevCategory={prevCategory}
            nextCategory={nextCategory}
          />
        ) : (
          <div className="reveal-up">
            {/* Table of Contents Heading (inspired by uploaded reference layout) */}
            <div className="mb-10 md:mb-14">
              <p className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.24em] text-[#DFBE6C] uppercase mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-[#DFBE6C]" />
                <span>Our Creator Network</span>
              </p>

              <h2 className="font-condensed font-bold uppercase text-white text-[clamp(3.3rem,9.8vw,8.2rem)] leading-[0.86] tracking-[-0.02em]">
                TABLE OF <span className="text-[#DFBE6C]">CONTENTS</span>
              </h2>
            </div>

            {/* Pill-Shaped Category Index Grid: 3-col desktop, 2-col tablet, 1-col mobile */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
              {INSTAGRAM_CATEGORIES.map((category) => (
                <button
                  key={category.id}
                  type="button"
                  data-sfx="none"
                  onClick={() => handleSelectCategory(category.id)}
                  className="group w-full min-h-[68px] px-6 py-4 rounded-full bg-[#0A1730]/90 hover:bg-[#C6A14A] border border-white/40 hover:border-[#DFBE6C] text-white hover:text-[#060E1F] flex items-center justify-between gap-3 text-left transition-all duration-200 hover:-translate-y-0.5 shadow-[0_8px_24px_rgba(0,0,0,0.22)] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DFBE6C]"
                >
                  <span className="font-condensed font-semibold uppercase text-lg md:text-[1.22rem] tracking-[0.04em] leading-tight">
                    {category.name}
                  </span>

                  <span className="shrink-0 px-3 py-1 rounded-full bg-white/[0.08] group-hover:bg-[#060E1F] text-[#DFBE6C] text-[11px] font-semibold tracking-[0.08em] uppercase tabular-nums transition-colors">
                    {category.totalPages} Pages
                  </span>
                </button>
              ))}
            </div>

            <p className="mt-8 text-xs text-[#9AA7BD]">
              Select any category above to view agency-reported category statistics and the Top 5 featured Instagram pages.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default CreatorNetwork;
