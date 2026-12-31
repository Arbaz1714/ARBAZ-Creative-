import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { LAYERED_CAMPAIGNS } from '../data/agencyData';

gsap.registerPlugin(ScrollTrigger);

const AUTOPLAY_INTERVAL_MS = 3000;
const TRANSITION_DURATION_S = 0.68;
const SWIPE_THRESHOLD_PX = 42;
const WHEEL_COOLDOWN_MS = 320;

/**
 * Signed shortest circular distance from activeIndex to cardIndex.
 * For 9 cards, returns an integer in [-4, +4].
 */
const getCircularOffset = (cardIdx, activeIdx, total) => {
  let diff = cardIdx - activeIdx;
  const half = Math.floor(total / 2);
  if (diff > half) diff -= total;
  if (diff < -half) diff += total;
  return diff;
};

/**
 * Responsive horizontal fan offsets based on viewport width so background
 * cards always peek cinematically without causing horizontal overflow.
 */
const getSpreadMetrics = (width) => {
  if (width >= 1280) return { step1: 215, step2: 375, step3: 500, cardMaxZ: 90 };
  if (width >= 1024) return { step1: 185, step2: 320, step3: 420, cardMaxZ: 80 };
  if (width >= 640) return { step1: 145, step2: 245, step3: 320, cardMaxZ: 60 };
  return { step1: 96, step2: 162, step3: 210, cardMaxZ: 40 };
};

const CampaignShowcase = () => {
  const campaigns = LAYERED_CAMPAIGNS;
  const total = campaigns.length;

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(() => {
    if (typeof window === 'undefined') return true;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [isReducedMotion, setIsReducedMotion] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [statusFlash, setStatusFlash] = useState(null); // 'paused' | 'playing' | null
  const [progressKey, setProgressKey] = useState(0);
  const [stageWidth, setStageWidth] = useState(() =>
    typeof window === 'undefined' ? 1280 : window.innerWidth
  );

  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const cardRefs = useRef([]);
  const infoRef = useRef(null);
  const inViewRef = useRef(false);
  const flashTimerRef = useRef(null);
  const dragStartXRef = useRef(null);
  const dragDeltaXRef = useRef(0);
  const didDragRef = useRef(false);
  const lastWheelRef = useRef(0);
  const isFirstLayoutRef = useRef(true);

  const base = import.meta.env.BASE_URL || '/';
  const resolveImg = useCallback((path) => `${base}${path}`, [base]);

  // Listen for OS reduced-motion preference changes
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (e) => {
      setIsReducedMotion(e.matches);
      if (e.matches) setIsPlaying(false);
    };
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  // Track viewport width for crisp responsive 3D stack geometry
  useEffect(() => {
    const updateWidth = () => setStageWidth(window.innerWidth);
    updateWidth();
    window.addEventListener('resize', updateWidth, { passive: true });
    return () => window.removeEventListener('resize', updateWidth);
  }, []);

  // Preload all 9 campaign images so card depth transitions never flash blank
  useEffect(() => {
    campaigns.forEach((item) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = resolveImg(item.imagePath);
    });
  }, [campaigns, resolveImg]);

  // Track visibility for keyboard shortcuts & one-time ScrollTrigger entrance
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        inViewRef.current = entries.some(
          (entry) => entry.isIntersecting && entry.intersectionRatio >= 0.3
        );
      },
      { threshold: [0, 0.3, 0.6] }
    );
    io.observe(el);

    if (isReducedMotion) return () => io.disconnect();

    const ctx = gsap.context(() => {
      gsap.from('.stack-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.78,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: el,
          start: 'top 80%',
          once: true,
        },
      });
    }, el);

    return () => {
      io.disconnect();
      ctx.revert();
    };
  }, [isReducedMotion]);

  // Position and animate every card in the 3D layered deck
  useEffect(() => {
    const { step1, step2, step3, cardMaxZ } = getSpreadMetrics(stageWidth);
    const immediate = isFirstLayoutRef.current || isReducedMotion;

    cardRefs.current.forEach((cardEl, idx) => {
      if (!cardEl) return;
      const offset = getCircularOffset(idx, activeIndex, total);
      const absOffset = Math.abs(offset);
      const dir = offset === 0 ? 0 : offset > 0 ? 1 : -1;

      let target;
      if (absOffset === 0) {
        target = {
          xPercent: -50,
          yPercent: -50,
          x: 0,
          y: 0,
          z: cardMaxZ,
          scale: 1,
          rotateY: 0,
          rotateZ: 0,
          opacity: 1,
          zIndex: 40,
        };
      } else if (absOffset === 1) {
        target = {
          xPercent: -50,
          yPercent: -50,
          x: dir * step1,
          y: 12,
          z: -95,
          scale: 0.83,
          rotateY: -dir * 20,
          rotateZ: dir * 3.5,
          opacity: stageWidth < 640 ? 0.72 : 0.84,
          zIndex: 30,
        };
      } else if (absOffset === 2) {
        target = {
          xPercent: -50,
          yPercent: -50,
          x: dir * step2,
          y: 26,
          z: -215,
          scale: 0.68,
          rotateY: -dir * 28,
          rotateZ: dir * 6.5,
          opacity: stageWidth < 640 ? 0.34 : 0.52,
          zIndex: 20,
        };
      } else if (absOffset === 3) {
        target = {
          xPercent: -50,
          yPercent: -50,
          x: dir * step3,
          y: 40,
          z: -330,
          scale: 0.55,
          rotateY: -dir * 34,
          rotateZ: dir * 9,
          opacity: stageWidth < 1024 ? 0 : 0.26,
          zIndex: 10,
        };
      } else {
        target = {
          xPercent: -50,
          yPercent: -50,
          x: dir * (step3 + 50),
          y: 48,
          z: -430,
          scale: 0.45,
          rotateY: -dir * 38,
          rotateZ: dir * 11,
          opacity: 0,
          zIndex: 1,
        };
      }

      gsap.killTweensOf(cardEl);
      if (immediate) {
        gsap.set(cardEl, target);
      } else {
        gsap.to(cardEl, {
          ...target,
          duration: TRANSITION_DURATION_S,
          ease: 'power3.out',
          overwrite: 'auto',
        });
      }
    });

    if (!immediate && infoRef.current) {
      gsap.killTweensOf(infoRef.current);
      gsap.fromTo(
        infoRef.current,
        { y: 12, opacity: 0.25 },
        {
          y: 0,
          opacity: 1,
          duration: 0.42,
          ease: 'power2.out',
          clearProps: 'transform',
        }
      );
    }

    isFirstLayoutRef.current = false;
  }, [activeIndex, isReducedMotion, stageWidth, total]);

  const showFlash = useCallback((state) => {
    setStatusFlash(state);
    if (flashTimerRef.current) window.clearTimeout(flashTimerRef.current);
    flashTimerRef.current = window.setTimeout(() => setStatusFlash(null), 650);
  }, []);

  useEffect(() => {
    return () => {
      if (flashTimerRef.current) window.clearTimeout(flashTimerRef.current);
    };
  }, []);

  const goTo = useCallback(
    (nextIdx, fromUser = false) => {
      if (fromUser) setIsPlaying(false);
      setActiveIndex(((nextIdx % total) + total) % total);
      setProgressKey((k) => k + 1);
    },
    [total]
  );

  const stepNext = useCallback(
    (fromUser = false) => {
      if (fromUser) setIsPlaying(false);
      setActiveIndex((prev) => (prev + 1) % total);
      setProgressKey((k) => k + 1);
    },
    [total]
  );

  const stepPrev = useCallback(
    (fromUser = false) => {
      if (fromUser) setIsPlaying(false);
      setActiveIndex((prev) => (prev - 1 + total) % total);
      setProgressKey((k) => k + 1);
    },
    [total]
  );

  const togglePlay = useCallback(() => {
    setIsPlaying((prev) => {
      const next = !prev;
      showFlash(next ? 'playing' : 'paused');
      if (next) setProgressKey((k) => k + 1);
      return next;
    });
  }, [showFlash]);

  // Automatic 3-second infinite looping
  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      stepNext(false);
    }, AUTOPLAY_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isPlaying, stepNext]);

  // Mouse pointer drag + mobile touch swipe horizontally across the 3D stage
  const handlePointerDown = (e) => {
    if (e.button !== undefined && e.button !== 0) return;
    dragStartXRef.current = e.clientX;
    dragDeltaXRef.current = 0;
    didDragRef.current = false;
  };

  const handlePointerMove = (e) => {
    if (dragStartXRef.current === null) return;
    const dx = e.clientX - dragStartXRef.current;
    dragDeltaXRef.current = dx;
    if (Math.abs(dx) > 10) didDragRef.current = true;
  };

  const handlePointerEnd = () => {
    if (dragStartXRef.current === null) return;
    const dx = dragDeltaXRef.current;
    dragStartXRef.current = null;
    dragDeltaXRef.current = 0;

    if (Math.abs(dx) >= SWIPE_THRESHOLD_PX) {
      if (dx < 0) stepNext(true);
      else stepPrev(true);
    }
  };

  // Horizontal trackpad/wheel gesture support without hijacking vertical page scroll
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const onWheel = (e) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 14) {
        return;
      }
      e.preventDefault();
      const now = performance.now();
      if (now - lastWheelRef.current < WHEEL_COOLDOWN_MS) return;
      lastWheelRef.current = now;

      if (e.deltaX > 0) stepNext(true);
      else stepPrev(true);
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, [stepNext, stepPrev]);

  // Keyboard navigation when showcase is visible or focused
  useEffect(() => {
    const onKeyDown = (e) => {
      const target = e.target;
      const isTyping =
        target instanceof HTMLElement &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);
      if (isTyping) return;

      const isFocusedInside =
        sectionRef.current && sectionRef.current.contains(document.activeElement);
      if (!inViewRef.current && !isFocusedInside) return;

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepNext(true);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepPrev(true);
      } else if (e.key === ' ' && isFocusedInside) {
        e.preventDefault();
        togglePlay();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [stepNext, stepPrev, togglePlay]);

  const handleCardClick = (idx) => {
    if (didDragRef.current) {
      didDragRef.current = false;
      return;
    }
    if (idx === activeIndex) {
      togglePlay();
    } else {
      goTo(idx, true);
    }
  };

  const active = campaigns[activeIndex];

  return (
    <section
      id="work"
      ref={sectionRef}
      tabIndex={-1}
      aria-label="3D Layered Campaign Showcase"
      aria-roledescription="carousel"
      className="relative min-h-[100svh] w-full flex flex-col justify-center bg-[#060E1F] border-b border-white/10 overflow-x-clip overflow-y-hidden pt-[68px] pb-5 sm:pt-[74px] sm:pb-6 lg:pt-[72px] lg:pb-5 focus:outline-none"
    >
      {/* Subtle navy + gold atmospheric stage lighting (exact Avery Devis palette) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 52% 46% at 50% 42%, rgba(198,161,74,0.16), rgba(15,32,64,0.34) 45%, transparent 74%), linear-gradient(180deg, #060E1F 0%, #09152B 52%, #060E1F 100%)',
        }}
      />

      <style>{`
        @keyframes deck-progress-fill {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }
        .deck-progress-active {
          transform-origin: left center;
          animation: deck-progress-fill ${AUTOPLAY_INTERVAL_MS}ms linear forwards;
        }
      `}</style>

      <div className="container-editorial relative z-10 flex flex-col items-center">
        {/* Minimal top header */}
        <div className="stack-reveal flex flex-col items-center text-center mb-2 sm:mb-2.5">
          <p className="inline-flex items-center gap-2 text-[10px] sm:text-[11px] font-medium tracking-[0.24em] text-[#DFBE6C] uppercase">
            <span
              className={`w-1.5 h-1.5 rounded-full bg-[#DFBE6C] ${
                isPlaying ? 'animate-pulse' : 'opacity-60'
              }`}
            />
            <span>Real Campaigns · {active.number} / 0{total}</span>
          </p>
        </div>

        {/* 3D LAYERED CARD STAGE */}
        <div
          ref={stageRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          onPointerLeave={handlePointerEnd}
          style={{
            perspective: '1400px',
            touchAction: 'pan-y',
          }}
          className="stack-reveal relative w-full max-w-[1280px] h-[clamp(295px,47svh,420px)] sm:h-[clamp(345px,50svh,445px)] lg:h-[clamp(345px,54svh,455px)] flex items-center justify-center select-none"
        >
          {/* Ambient radial glow anchored behind featured center card */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[400px] h-[360px] sm:h-[460px] rounded-full blur-3xl opacity-35"
            style={{
              background:
                'radial-gradient(circle, rgba(198,161,74,0.45) 0%, rgba(15,32,64,0.18) 55%, transparent 78%)',
            }}
          />

          {/* 3D Stack Plane */}
          <div
            className="relative w-full h-full"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {campaigns.map((campaign, idx) => {
              const isActive = idx === activeIndex;
              const offset = getCircularOffset(idx, activeIndex, total);
              const absOffset = Math.abs(offset);
              const isInteractive = absOffset <= 3;

              return (
                <button
                  key={campaign.id}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  type="button"
                  data-sfx="none"
                  onClick={() => handleCardClick(idx)}
                  tabIndex={isActive ? 0 : -1}
                  aria-label={
                    isActive
                      ? `${campaign.name} — ${campaign.views} Campaign Views. Click to ${
                          isPlaying ? 'pause' : 'resume'
                        } auto-scroll.`
                      : `View campaign ${campaign.number}: ${campaign.name}`
                  }
                  aria-current={isActive ? 'true' : undefined}
                  style={{
                    transformStyle: 'preserve-3d',
                    willChange: 'transform, opacity',
                    pointerEvents: isInteractive ? 'auto' : 'none',
                  }}
                  className={`absolute left-1/2 top-1/2 aspect-[4/5] w-[clamp(218px,58vw,280px)] sm:w-[clamp(245px,34vw,310px)] lg:w-[clamp(255px,22vw,336px)] rounded-[1.45rem] sm:rounded-[1.75rem] overflow-hidden bg-[#0A1730] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DFBE6C] transition-[border-color,box-shadow] duration-500 ${
                    isActive
                      ? 'border border-[#DFBE6C]/55 shadow-[0_28px_70px_rgba(0,0,0,0.72),0_0_55px_rgba(198,161,74,0.22)]'
                      : 'border border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.62)]'
                  }`}
                >
                  {/* Dark blurred backdrop for contain-mode posters (zero harsh black bars) */}
                  {campaign.fit === 'contain' && (
                    <img
                      src={resolveImg(campaign.imagePath)}
                      alt=""
                      aria-hidden="true"
                      draggable={false}
                      className="absolute inset-0 w-full h-full object-cover scale-110 blur-xl opacity-45 brightness-50 pointer-events-none select-none"
                    />
                  )}

                  {/* Original uploaded campaign visual */}
                  <img
                    src={resolveImg(campaign.imagePath)}
                    alt={`${campaign.name}${
                      campaign.category ? ` (${campaign.category})` : ''
                    } — ${campaign.views} Campaign Views`}
                    loading={absOffset <= 2 ? 'eager' : 'lazy'}
                    decoding="async"
                    draggable={false}
                    className={`relative z-10 w-full h-full pointer-events-none select-none transition-[filter] duration-500 ${
                      campaign.imgClass
                    } ${
                      isActive
                        ? 'brightness-100 saturate-100'
                        : absOffset === 1
                          ? 'brightness-[0.72] saturate-[0.88]'
                          : 'brightness-[0.52] saturate-[0.75]'
                    }`}
                  />

                  {/* Subtle depth scrim for layered side cards */}
                  {!isActive && (
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 z-20 bg-gradient-to-t from-[#060E1F]/55 via-transparent to-[#060E1F]/25 pointer-events-none"
                    />
                  )}

                  {/* Minimal subtle bottom edge sheen on active card */}
                  {isActive && (
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-16 z-20 bg-gradient-to-t from-[#060E1F]/45 to-transparent pointer-events-none"
                    />
                  )}

                  {/* Minimal campaign number pill */}
                  <span
                    className={`absolute top-3 left-3 z-30 px-2.5 py-0.5 rounded-full text-[10px] font-semibold tracking-[0.16em] backdrop-blur-md border transition-colors ${
                      isActive
                        ? 'bg-[#060E1F]/80 border-[#DFBE6C]/50 text-[#DFBE6C]'
                        : 'bg-[#060E1F]/65 border-white/15 text-white/75'
                    }`}
                  >
                    {campaign.number}
                  </span>

                  {/* Center pause/play flash overlay when clicking active card */}
                  {isActive && statusFlash && (
                    <div className="pointer-events-none absolute inset-0 z-40 flex items-center justify-center bg-black/25">
                      <span className="w-14 h-14 rounded-full bg-[#060E1F]/85 backdrop-blur-md border border-[#DFBE6C]/55 text-[#DFBE6C] flex items-center justify-center shadow-2xl">
                        {statusFlash === 'paused' ? (
                          <Pause className="w-6 h-6" />
                        ) : (
                          <Play className="w-6 h-6 ml-0.5" />
                        )}
                      </span>
                    </div>
                  )}

                  {/* Paused pill when visitor pauses to inspect */}
                  {isActive && !isPlaying && !statusFlash && (
                    <span className="pointer-events-none absolute top-3 right-3 z-30 px-2 py-0.5 rounded-full bg-[#060E1F]/85 backdrop-blur-md border border-[#DFBE6C]/45 text-[9px] font-medium tracking-[0.16em] text-[#DFBE6C] uppercase flex items-center gap-1">
                      <Pause className="w-2.5 h-2.5" />
                      Paused
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Left / Right Navigation Arrows flanking the 3D card deck */}
          <button
            type="button"
            onClick={() => stepPrev(true)}
            aria-label="Previous campaign"
            className="absolute left-0 sm:left-2 lg:left-6 top-1/2 -translate-y-1/2 z-50 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#0A1730]/85 hover:bg-[#C6A14A] border border-white/20 hover:border-[#C6A14A] text-white hover:text-[#060E1F] backdrop-blur-md flex items-center justify-center shadow-[0_10px_28px_rgba(0,0,0,0.45)] transition-all duration-200 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          <button
            type="button"
            onClick={() => stepNext(true)}
            aria-label="Next campaign"
            className="absolute right-0 sm:right-2 lg:right-6 top-1/2 -translate-y-1/2 z-50 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#0A1730]/85 hover:bg-[#C6A14A] border border-white/20 hover:border-[#C6A14A] text-white hover:text-[#060E1F] backdrop-blur-md flex items-center justify-center shadow-[0_10px_28px_rgba(0,0,0,0.45)] transition-all duration-200 cursor-pointer"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>

        {/* FEATURED CAMPAIGN INFORMATION — Directly below the center card */}
        <div
          ref={infoRef}
          aria-live="polite"
          aria-atomic="true"
          className="stack-reveal mt-2.5 sm:mt-3.5 flex flex-col items-center text-center max-w-xl"
        >
          {/* Campaign Name + optional Brand / Web Series / Song badge */}
          <div className="inline-flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
            <h2 className="font-condensed font-semibold uppercase text-white tracking-[0.02em] leading-[1.02] text-[clamp(1.6rem,4vw,2.5rem)]">
              {active.name}
            </h2>
            {active.category && (
              <span className="px-2.5 py-0.5 rounded-full border border-[#C6A14A]/45 bg-[#C6A14A]/12 text-[10px] sm:text-[11px] font-medium tracking-[0.16em] text-[#DFBE6C] uppercase">
                {active.category}
              </span>
            )}
          </div>

          {/* Huge Abbreviated Campaign Views */}
          <p className="mt-1 font-condensed font-bold text-[#DFBE6C] tabular-nums tracking-[0.01em] leading-[0.98] text-[clamp(2.75rem,7.2vw,4.35rem)]">
            {active.views}
          </p>

          <p className="mt-0.5 text-[10px] sm:text-[11px] font-medium tracking-[0.26em] text-[#9AA7BD] uppercase">
            Campaign Views
          </p>
        </div>

        {/* Pagination Progress Dots + Play / Pause Controls */}
        <div className="stack-reveal mt-3 sm:mt-3.5 flex flex-col items-center gap-2.5">
          <div
            className="flex items-center justify-center gap-1.5"
            role="tablist"
            aria-label="Select campaign"
          >
            {campaigns.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Campaign ${item.number}: ${item.name} — ${item.views} Campaign Views`}
                  onClick={() => goTo(idx, true)}
                  className={`relative h-[4px] rounded-full overflow-hidden transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'w-8 sm:w-10 bg-white/20'
                      : 'w-2 bg-white/25 hover:bg-white/50'
                  }`}
                >
                  {isActive && (
                    <span
                      key={`${progressKey}-${isPlaying ? 'run' : 'hold'}`}
                      className={`absolute inset-0 rounded-full bg-[#DFBE6C] ${
                        isPlaying && !isReducedMotion ? 'deck-progress-active' : ''
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-center gap-3">
            <button
              type="button"
              data-sfx="none"
              onClick={togglePlay}
              aria-pressed={!isPlaying}
              className="inline-flex items-center gap-2 px-4 py-1.5 sm:py-2 rounded-full bg-[#C6A14A] hover:bg-[#DFBE6C] text-[#060E1F] text-xs font-semibold tracking-[0.06em] uppercase transition-colors cursor-pointer"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 ml-0.5" />
                  <span>Play (3s)</span>
                </>
              )}
            </button>

            <span className="hidden sm:inline-block text-[11px] font-medium tracking-[0.14em] text-[#9AA7BD] uppercase">
              {isPlaying ? 'Auto-switching every 3s' : 'Paused · Drag, Swipe or Click'}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CampaignShowcase;
