import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  BadgeCheck,
  Bookmark,
  ChevronDown,
  ChevronUp,
  Eye,
  Heart,
  MessageCircle,
  Pause,
  Play,
  Repeat2,
  Send,
} from 'lucide-react';
import { CAMPAIGN_REELS } from '../data/agencyData';

gsap.registerPlugin(ScrollTrigger);

const AUTOPLAY_INTERVAL_MS = 3000;
const TRANSITION_DURATION_S = 0.55;
const WHEEL_COOLDOWN_MS = 320;
const SWIPE_THRESHOLD_PX = 36;

// Explicit user-preferred abbreviations (never inflated above real screenshot values)
const ABBREVIATION_OVERRIDES = {
  '13,769,175': '13M+',
  '685,938': '600K+',
  '4,951,184': '4.9M+',
  '347,959': '300K+',
  '117,180': '117K+',
};

const parseMetricNumber = (raw) => {
  if (typeof raw === 'number') return raw;
  if (!raw) return null;
  const cleaned = String(raw).trim().replace(/,/g, '');
  const match = cleaned.match(/^(\d+(?:\.\d+)?)([KMB]?)$/i);
  if (!match) return null;
  const val = parseFloat(match[1]);
  const unit = match[2].toUpperCase();
  if (unit === 'K') return val * 1_000;
  if (unit === 'M') return val * 1_000_000;
  if (unit === 'B') return val * 1_000_000_000;
  return val;
};

const formatAbbreviatedMetric = (raw) => {
  if (raw === null || raw === undefined) return null;
  const str = String(raw).trim();
  if (ABBREVIATION_OVERRIDES[str]) return ABBREVIATION_OVERRIDES[str];

  const num = parseMetricNumber(str);
  if (num === null) return str;

  if (num >= 1_000_000) {
    const millions = Math.floor((num / 1_000_000) * 10) / 10;
    return `${Number.isInteger(millions) ? millions : millions.toFixed(1)}M+`;
  }
  if (num >= 1_000) {
    const thousands = Math.floor((num / 1_000) * 10) / 10;
    if (thousands >= 10) return `${Math.floor(thousands)}K+`;
    return `${Number.isInteger(thousands) ? thousands : thousands.toFixed(1)}K+`;
  }
  return str;
};

const ReelsScreenshotShowcase = () => {
  // Always enforce highest views -> lowest views order
  const campaigns = useMemo(
    () => [...CAMPAIGN_REELS].sort((a, b) => b.views - a.views),
    []
  );
  const total = campaigns.length;

  // Extended infinite track: [clone(last), ...campaigns, clone(first)]
  const slides = useMemo(
    () => [campaigns[total - 1], ...campaigns, campaigns[0]],
    [campaigns, total]
  );

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(() => {
    if (typeof window === 'undefined') return true;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [isReducedMotion, setIsReducedMotion] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [inView, setInView] = useState(false);
  const [statusFlash, setStatusFlash] = useState(null); // 'paused' | 'playing' | null
  const [progressKey, setProgressKey] = useState(0);

  const sectionRef = useRef(null);
  const phoneRef = useRef(null);
  const trackRef = useRef(null);
  const metricsRef = useRef(null);
  const trackIndexRef = useRef(1); // starts on real campaign 01
  const lastWheelRef = useRef(0);
  const touchStartYRef = useRef(null);
  const touchDeltaYRef = useRef(0);
  const flashTimerRef = useRef(null);
  const inViewRef = useRef(false);

  const base = import.meta.env.BASE_URL || '/';
  const resolveImg = useCallback((path) => `${base}${path}`, [base]);

  // Listen for OS reduced motion changes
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

  // Preload all 8 lightweight screenshots so 3s autoplay never flashes blank
  useEffect(() => {
    campaigns.forEach((item) => {
      const img = new Image();
      img.decoding = 'async';
      img.src = resolveImg(item.imagePath);
    });
  }, [campaigns, resolveImg]);

  // Set initial infinite track position to index 1 (Campaign 01)
  useEffect(() => {
    if (trackRef.current) {
      gsap.set(trackRef.current, { yPercent: -100 });
    }
  }, []);

  // Track viewport visibility for keyboard shortcuts & ScrollTrigger reveal
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.some(
          (entry) => entry.isIntersecting && entry.intersectionRatio >= 0.4
        );
        inViewRef.current = visible;
        setInView(visible);
      },
      { threshold: [0, 0.4, 0.65] }
    );
    io.observe(el);

    if (isReducedMotion) {
      return () => io.disconnect();
    }

    const ctx = gsap.context(() => {
      gsap.from('.reels-stage-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.78,
        stagger: 0.1,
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

  const showFlash = useCallback((state) => {
    setStatusFlash(state);
    if (flashTimerRef.current) window.clearTimeout(flashTimerRef.current);
    flashTimerRef.current = window.setTimeout(() => {
      setStatusFlash(null);
    }, 680);
  }, []);

  useEffect(() => {
    return () => {
      if (flashTimerRef.current) window.clearTimeout(flashTimerRef.current);
    };
  }, []);

  const animateMetricsSwap = useCallback(() => {
    if (!metricsRef.current || isReducedMotion) return;
    gsap.killTweensOf(metricsRef.current);
    gsap.fromTo(
      metricsRef.current,
      { y: 14, opacity: 0.25 },
      {
        y: 0,
        opacity: 1,
        duration: 0.36,
        ease: 'power2.out',
        clearProps: 'transform',
      }
    );
  }, [isReducedMotion]);

  const moveTrackTo = useCallback(
    (targetTrackIdx, nextRealIdx) => {
      const track = trackRef.current;
      setActiveIndex(nextRealIdx);
      setProgressKey((k) => k + 1);
      animateMetricsSwap();

      if (!track) {
        trackIndexRef.current = nextRealIdx + 1;
        return;
      }

      gsap.killTweensOf(track);

      // Wrap clone seamlessly if an earlier animation was interrupted
      if (trackIndexRef.current === 0) {
        trackIndexRef.current = total;
        gsap.set(track, { yPercent: -total * 100 });
      } else if (trackIndexRef.current === total + 1) {
        trackIndexRef.current = 1;
        gsap.set(track, { yPercent: -100 });
      }

      trackIndexRef.current = targetTrackIdx;

      if (isReducedMotion) {
        const finalIdx = nextRealIdx + 1;
        trackIndexRef.current = finalIdx;
        gsap.set(track, { yPercent: -finalIdx * 100 });
        return;
      }

      gsap.to(track, {
        yPercent: -targetTrackIdx * 100,
        duration: TRANSITION_DURATION_S,
        ease: 'power3.inOut',
        onComplete: () => {
          if (targetTrackIdx === total + 1) {
            trackIndexRef.current = 1;
            gsap.set(track, { yPercent: -100 });
          } else if (targetTrackIdx === 0) {
            trackIndexRef.current = total;
            gsap.set(track, { yPercent: -total * 100 });
          }
        },
      });
    },
    [animateMetricsSwap, isReducedMotion, total]
  );

  const stepNext = useCallback(
    (fromUser = false) => {
      if (fromUser) setIsPlaying(false);
      let currentTrack = trackIndexRef.current;
      if (currentTrack === total + 1) {
        currentTrack = 1;
        if (trackRef.current) gsap.set(trackRef.current, { yPercent: -100 });
        trackIndexRef.current = 1;
      }
      const nextTrack = currentTrack + 1;
      const nextReal = nextTrack > total ? 0 : nextTrack - 1;
      moveTrackTo(nextTrack, nextReal);
    },
    [moveTrackTo, total]
  );

  const stepPrev = useCallback(
    (fromUser = false) => {
      if (fromUser) setIsPlaying(false);
      let currentTrack = trackIndexRef.current;
      if (currentTrack === 0) {
        currentTrack = total;
        if (trackRef.current) {
          gsap.set(trackRef.current, { yPercent: -total * 100 });
        }
        trackIndexRef.current = total;
      }
      const prevTrack = currentTrack - 1;
      const prevReal = prevTrack < 1 ? total - 1 : prevTrack - 1;
      moveTrackTo(prevTrack, prevReal);
    },
    [moveTrackTo, total]
  );

  const goToIndex = useCallback(
    (targetRealIdx) => {
      setIsPlaying(false);
      const safeIdx = ((targetRealIdx % total) + total) % total;
      moveTrackTo(safeIdx + 1, safeIdx);
    },
    [moveTrackTo, total]
  );

  const togglePlay = useCallback(() => {
    setIsPlaying((prev) => {
      const next = !prev;
      showFlash(next ? 'playing' : 'paused');
      if (next) setProgressKey((k) => k + 1);
      return next;
    });
  }, [showFlash]);

  // Automatic 3-second (3000ms) vertical Reels-style advancement
  useEffect(() => {
    if (!isPlaying) return;
    const timerId = window.setInterval(() => {
      stepNext(false);
    }, AUTOPLAY_INTERVAL_MS);
    return () => window.clearInterval(timerId);
  }, [isPlaying, stepNext]);

  // Mouse wheel & trackpad stepping inside the showcase (non-trapping at ends)
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const handleWheel = (e) => {
      if (Math.abs(e.deltaY) < 12) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;

      const scrollingDown = e.deltaY > 0;
      const scrollingUp = e.deltaY < 0;

      // Release scroll smoothly at first/last screenshot so page stays navigable
      if (scrollingDown && activeIndex >= total - 1) return;
      if (scrollingUp && activeIndex <= 0) return;

      const rect = el.getBoundingClientRect();
      const mostlyCentered = rect.top <= 120 && rect.bottom >= window.innerHeight - 120;
      if (!mostlyCentered) return;

      e.preventDefault();

      const now = performance.now();
      if (now - lastWheelRef.current < WHEEL_COOLDOWN_MS) return;
      lastWheelRef.current = now;

      if (scrollingDown) {
        stepNext(true);
      } else if (scrollingUp) {
        stepPrev(true);
      }
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, [activeIndex, stepNext, stepPrev, total]);

  // Mobile touch swipe up/down on the phone stage
  useEffect(() => {
    const phoneEl = phoneRef.current;
    if (!phoneEl) return;

    const onTouchStart = (e) => {
      touchStartYRef.current = e.touches[0].clientY;
      touchDeltaYRef.current = 0;
    };

    const onTouchMove = (e) => {
      if (touchStartYRef.current === null) return;
      const delta = touchStartYRef.current - e.touches[0].clientY;
      touchDeltaYRef.current = delta;
      if (Math.abs(delta) > 8) {
        e.preventDefault();
      }
    };

    const onTouchEnd = () => {
      const delta = touchDeltaYRef.current;
      touchStartYRef.current = null;
      touchDeltaYRef.current = 0;

      if (Math.abs(delta) < SWIPE_THRESHOLD_PX) return;
      if (delta > 0) {
        stepNext(true);
      } else {
        stepPrev(true);
      }
    };

    phoneEl.addEventListener('touchstart', onTouchStart, { passive: true });
    phoneEl.addEventListener('touchmove', onTouchMove, { passive: false });
    phoneEl.addEventListener('touchend', onTouchEnd, { passive: true });

    return () => {
      phoneEl.removeEventListener('touchstart', onTouchStart);
      phoneEl.removeEventListener('touchmove', onTouchMove);
      phoneEl.removeEventListener('touchend', onTouchEnd);
    };
  }, [stepNext, stepPrev]);

  // Scoped keyboard navigation (ArrowUp/ArrowDown only when this showcase is in view)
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

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        stepNext(true);
      } else if (e.key === 'ArrowUp') {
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

  const active = campaigns[activeIndex];
  const shortViews = formatAbbreviatedMetric(active.viewsDisplay);
  const shortReposts = formatAbbreviatedMetric(active.reposts);

  const metricItems = [
    {
      label: 'Likes',
      value: formatAbbreviatedMetric(active.likes),
      rawValue: active.likes,
      icon: Heart,
      highlight: true,
    },
    {
      label: 'Comments',
      value: formatAbbreviatedMetric(active.comments),
      rawValue: active.comments,
      icon: MessageCircle,
    },
    {
      label: 'Shares',
      value: formatAbbreviatedMetric(active.shares),
      rawValue: active.shares,
      icon: Send,
    },
    {
      label: 'Saves',
      value: formatAbbreviatedMetric(active.saves),
      rawValue: active.saves,
      icon: Bookmark,
    },
    ...(active.reposts
      ? [
          {
            label: 'Reposts',
            value: shortReposts,
            rawValue: active.reposts,
            icon: Repeat2,
          },
        ]
      : []),
  ];

  return (
    <section
      id="reels-showcase"
      ref={sectionRef}
      tabIndex={-1}
      aria-label="Instagram Reel Proof Showcase"
      aria-roledescription="carousel"
      className="relative min-h-[100svh] w-full flex flex-col justify-center bg-[#09152B] border-b border-white/10 overflow-x-clip overflow-y-hidden pt-[62px] pb-3 sm:pt-[70px] sm:pb-4 lg:pt-[70px] lg:pb-4 focus:outline-none"
    >
      {/* Subtle navy + gold atmospheric glow matching Avery Devis palette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 52% 48% at 36% 52%, rgba(198,161,74,0.14), rgba(15,32,64,0.28) 46%, transparent 74%), linear-gradient(180deg, #060E1F 0%, #09152B 48%, #071226 100%)',
        }}
      />

      {/* Inline keyframe for the 3-second active progress fill */}
      <style>{`
        @keyframes reel-proof-progress-fill {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }
        .reel-proof-progress-active {
          transform-origin: left center;
          animation: reel-proof-progress-fill ${AUTOPLAY_INTERVAL_MS}ms linear forwards;
        }
      `}</style>

      <div className="container-editorial relative z-10 flex flex-col items-center lg:grid lg:grid-cols-12 lg:gap-8 xl:gap-10 lg:items-center">
        {/* MOBILE TOP KICKER */}
        <div className="reels-stage-reveal flex lg:hidden w-full max-w-[360px] items-center justify-between gap-3 mb-1.5">
          <p className="inline-flex items-center gap-2 text-[10px] font-medium tracking-[0.22em] text-[#DFBE6C] uppercase">
            <span
              className={`w-1.5 h-1.5 rounded-full bg-[#DFBE6C] ${
                isPlaying ? 'animate-pulse' : 'opacity-60'
              }`}
            />
            <span>Real Posts, Real Numbers</span>
          </p>
          <span className="font-condensed text-xs tracking-[0.14em] text-white/70 tabular-nums">
            {active.number} / 0{total}
          </span>
        </div>

        {/* PHONE REELS STAGE — Slightly larger than previous version */}
        <div className="reels-stage-reveal lg:col-span-6 xl:col-span-6 flex flex-col items-center justify-center w-full">
          <div className="relative flex items-center justify-center gap-3 sm:gap-5">
            {/* Realistic Dark Smartphone Mockup */}
            <div className="relative p-[6px] sm:p-[8px] rounded-[2rem] sm:rounded-[2.65rem] bg-gradient-to-b from-[#1D2D4D] via-[#0B1426] to-[#050A14] border border-white/15 shadow-[0_32px_90px_rgba(0,0,0,0.72),0_0_0_1px_rgba(198,161,74,0.22),0_0_70px_rgba(198,161,74,0.14)]">
              {/* Slim top speaker bezel notch above screenshot so zero content is covered */}
              <div
                aria-hidden="true"
                className="flex items-center justify-center gap-1.5 pb-[4px] pt-[1px]"
              >
                <span className="w-8 sm:w-10 h-[3px] rounded-full bg-white/15" />
                <span className="w-[5px] h-[5px] rounded-full bg-[#1C2F52] ring-1 ring-white/15" />
              </div>

              {/* Screen viewport matching exact 458x1024 screenshot aspect ratio (slightly enlarged) */}
              <button
                ref={phoneRef}
                type="button"
                data-sfx="none"
                onClick={togglePlay}
                aria-label={
                  isPlaying
                    ? `Campaign ${active.number} by ${active.account}. Click to pause auto-scroll.`
                    : `Campaign ${active.number} by ${active.account}. Click to resume auto-scroll.`
                }
                style={{ touchAction: 'pan-x' }}
                className="relative block h-[min(54svh,510px)] sm:h-[min(68svh,720px)] lg:h-[min(79svh,880px)] aspect-[458/1024] w-auto rounded-[1.5rem] sm:rounded-[2.05rem] overflow-hidden bg-black cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DFBE6C]"
              >
                {/* Infinite vertical sliding track */}
                <div
                  ref={trackRef}
                  className="w-full h-full flex flex-col will-change-transform"
                  aria-live="off"
                >
                  {slides.map((slide, idx) => (
                    <div
                      key={`${slide.id}-${idx}`}
                      className="w-full h-full shrink-0 relative bg-black"
                      aria-hidden={idx !== activeIndex + 1}
                    >
                      <img
                        src={resolveImg(slide.imagePath)}
                        alt={`Instagram Reel campaign ${slide.number} by ${slide.rawAccount} with ${formatAbbreviatedMetric(slide.viewsDisplay)} views and ${formatAbbreviatedMetric(slide.likes)} likes`}
                        loading={idx <= 3 ? 'eager' : 'lazy'}
                        decoding="async"
                        draggable={false}
                        className="w-full h-full object-contain pointer-events-none select-none"
                      />
                    </div>
                  ))}
                </div>

                {/* Click Pause / Play feedback badge */}
                {statusFlash && (
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/20">
                    <span className="w-14 h-14 rounded-full bg-[#060E1F]/80 backdrop-blur-md border border-[#DFBE6C]/50 text-[#DFBE6C] flex items-center justify-center shadow-2xl">
                      {statusFlash === 'paused' ? (
                        <Pause className="w-6 h-6" />
                      ) : (
                        <Play className="w-6 h-6 ml-0.5" />
                      )}
                    </span>
                  </div>
                )}

                {/* Subtle paused corner badge when visitor pauses to inspect */}
                {!isPlaying && !statusFlash && (
                  <span className="pointer-events-none absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full bg-[#060E1F]/85 backdrop-blur-sm border border-[#DFBE6C]/40 text-[9px] font-medium tracking-[0.16em] text-[#DFBE6C] uppercase flex items-center gap-1">
                    <Pause className="w-2.5 h-2.5" />
                    Paused
                  </span>
                )}
              </button>

              {/* Slim bottom home bar bezel */}
              <div
                aria-hidden="true"
                className="flex items-center justify-center pt-[5px] pb-[1px]"
              >
                <span className="w-14 sm:w-16 h-[3px] rounded-full bg-white/20" />
              </div>
            </div>

            {/* Subtle vertical Up / Play-Pause / Down controls beside phone */}
            <div className="hidden sm:flex flex-col items-center gap-2.5">
              <button
                type="button"
                onClick={() => stepPrev(true)}
                aria-label="Previous screenshot (higher views)"
                className="w-10 h-10 rounded-full bg-white/[0.06] hover:bg-[#C6A14A] border border-white/15 hover:border-[#C6A14A] text-white hover:text-[#060E1F] flex items-center justify-center transition-all duration-200 cursor-pointer"
              >
                <ChevronUp className="w-5 h-5" />
              </button>
              <button
                type="button"
                data-sfx="none"
                onClick={togglePlay}
                aria-label={isPlaying ? 'Pause auto-scroll' : 'Resume auto-scroll'}
                title={isPlaying ? 'Pause auto-scroll' : 'Resume auto-scroll'}
                className="w-10 h-10 rounded-full bg-[#0F2040] hover:bg-[#142A52] border border-[#C6A14A]/50 text-[#DFBE6C] flex items-center justify-center transition-all duration-200 cursor-pointer"
              >
                {isPlaying ? (
                  <Pause className="w-4 h-4" />
                ) : (
                  <Play className="w-4 h-4 ml-0.5" />
                )}
              </button>
              <button
                type="button"
                onClick={() => stepNext(true)}
                aria-label="Next screenshot (lower views)"
                className="w-10 h-10 rounded-full bg-white/[0.06] hover:bg-[#C6A14A] border border-white/15 hover:border-[#C6A14A] text-white hover:text-[#060E1F] flex items-center justify-center transition-all duration-200 cursor-pointer"
              >
                <ChevronDown className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Progress Dots — directly under phone */}
          <div
            className="mt-2 sm:mt-3 flex items-center justify-center gap-1.5"
            role="tablist"
            aria-label="Select reel screenshot"
          >
            {campaigns.map((item, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Screenshot ${item.number}: ${item.account}, ${formatAbbreviatedMetric(item.viewsDisplay)} views`}
                  onClick={() => goToIndex(idx)}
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
                        isPlaying && !isReducedMotion ? 'reel-proof-progress-active' : ''
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* EDITORIAL METRICS & CONTROLS — Styled cleanly in Avery Devis palette */}
        <div className="reels-stage-reveal lg:col-span-6 xl:col-span-6 w-full max-w-[360px] sm:max-w-[480px] lg:max-w-none mt-2 lg:mt-0 flex flex-col items-center text-center lg:items-start lg:text-left">
          {/* Desktop kicker + campaign rank */}
          <div className="hidden lg:flex flex-wrap items-center gap-3 mb-4">
            <p className="inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.22em] text-[#DFBE6C] uppercase">
              <span
                className={`w-1.5 h-1.5 rounded-full bg-[#DFBE6C] ${
                  isPlaying ? 'animate-pulse' : 'opacity-60'
                }`}
              />
              <span>Real Posts, Real Numbers</span>
            </p>
            <span className="h-3 w-px bg-white/20" />
            <span className="text-[11px] font-medium tracking-[0.2em] text-white/75 uppercase tabular-nums">
              Proof {active.number} / 0{total}
            </span>
            <span className="px-2.5 py-0.5 rounded-full border border-[#C6A14A]/35 bg-[#C6A14A]/10 text-[10px] font-medium tracking-[0.16em] text-[#DFBE6C] uppercase">
              Highest → Lowest Views
            </span>
          </div>

          {/* Live animated campaign readout */}
          <div ref={metricsRef} className="w-full" aria-live="polite" aria-atomic="true">
            {/* Huge Gold Abbreviated Views Display (e.g. 13M+, 6M+, 4.9M+) */}
            <div className="flex items-baseline justify-center lg:justify-start gap-3">
              <span
                title={`${active.viewsDisplay} views`}
                className="font-condensed font-bold text-[#DFBE6C] tabular-nums tracking-[-0.01em] leading-[1.02] pb-0.5 text-[clamp(2.9rem,10.5vw,7.4rem)]"
              >
                {shortViews}
              </span>
            </div>

            <p className="mt-0.5 sm:mt-1.5 lg:mt-2 inline-flex items-center gap-1.5 sm:gap-2 text-[11px] sm:text-sm md:text-base font-medium tracking-wide text-[#E6EBF4]">
              <Eye className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#DFBE6C]" />
              <span>Views On This One Post</span>
            </p>

            {/* Account Name & optional screenshot caption */}
            <div className="mt-1.5 sm:mt-3.5 lg:mt-5 flex flex-col items-center lg:items-start gap-0.5 sm:gap-1">
              <div className="inline-flex flex-wrap items-center justify-center lg:justify-start gap-1.5 sm:gap-2 max-w-[320px] sm:max-w-none">
                <h2 className="font-condensed font-semibold text-white uppercase tracking-[0.02em] leading-[1.05] text-[clamp(1.2rem,3.4vw,2.75rem)]">
                  {active.account
                    .split(' & ')
                    .map((h) => `@${h}`)
                    .join(' & ')}
                </h2>
                {active.verified && (
                  <BadgeCheck
                    className="w-4 h-4 sm:w-6 sm:h-6 text-[#DFBE6C] shrink-0"
                    aria-label="Verified account"
                  />
                )}
                {active.tag && (
                  <span className="px-2 py-0.5 rounded-full border border-white/15 bg-white/[0.06] text-[10px] font-medium tracking-[0.14em] text-[#9AA7BD] uppercase">
                    {active.tag}
                  </span>
                )}
              </div>

              {active.caption && (
                <p className="text-[11px] sm:text-sm text-[#9AA7BD] line-clamp-1 max-w-[280px] sm:max-w-md">
                  {active.caption}
                </p>
              )}
              {shortReposts && (
                <p className="sm:hidden inline-flex items-center gap-1 text-[9.5px] font-medium tracking-[0.12em] text-white/65 uppercase tabular-nums">
                  <Repeat2 className="w-3 h-3 text-[#DFBE6C]/80" />
                  <span>{shortReposts} Reposts</span>
                </p>
              )}
            </div>

            {/* Verified engagement breakdown — clean hairline grid, zero card clutter */}
            <div className="mt-2 sm:mt-4 lg:mt-7 pt-2 sm:pt-4 border-t border-white/10 w-full">
              <div
                className={`grid grid-cols-4 gap-2 max-w-[276px] mx-auto sm:max-w-none sm:mx-0 sm:gap-5 lg:gap-4 ${
                  metricItems.length === 5 ? 'sm:grid-cols-5' : 'sm:grid-cols-4'
                }`}
              >
                {metricItems.map((metric) => {
                  const Icon = metric.icon;
                  return (
                    <div
                      key={metric.label}
                      title={metric.rawValue}
                      className={`flex-col items-center lg:items-start min-w-0 ${
                        metric.label === 'Reposts' ? 'hidden sm:flex' : 'flex'
                      }`}
                    >
                      <span className="inline-flex items-center gap-0.5 sm:gap-1 text-[8.5px] sm:text-[10px] font-medium tracking-[0.08em] sm:tracking-[0.14em] text-[#9AA7BD] uppercase whitespace-nowrap">
                        <Icon
                          className={`w-2.5 h-2.5 sm:w-3 sm:h-3 shrink-0 ${
                            metric.highlight ? 'text-[#DFBE6C]' : 'text-white/55'
                          }`}
                        />
                        <span>{metric.label}</span>
                      </span>
                      <span className="mt-0.5 sm:mt-1 font-condensed font-semibold text-white tabular-nums text-[clamp(1.1rem,2.5vw,2.1rem)] leading-none whitespace-nowrap">
                        {metric.value}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Controls row: mobile Prev/Play/Next + desktop Play/Pause & hints */}
          <div className="mt-2.5 sm:mt-5 lg:mt-8 pt-2.5 sm:pt-4 border-t border-white/10 w-full flex flex-wrap items-center justify-center lg:justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => stepPrev(true)}
                aria-label="Previous screenshot"
                className="sm:hidden w-8 h-8 rounded-full bg-white/[0.06] hover:bg-[#C6A14A] border border-white/15 text-white hover:text-[#060E1F] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronUp className="w-4 h-4" />
              </button>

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

              <button
                type="button"
                onClick={() => stepNext(true)}
                aria-label="Next screenshot"
                className="sm:hidden w-8 h-8 rounded-full bg-white/[0.06] hover:bg-[#C6A14A] border border-white/15 text-white hover:text-[#060E1F] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronDown className="w-4 h-4" />
              </button>

              <span className="hidden sm:inline-block text-[11px] font-medium tracking-[0.14em] text-[#9AA7BD] uppercase pl-1">
                {isPlaying ? 'Auto-scrolling every 3s' : 'Auto-scroll paused'}
              </span>
            </div>

            <p className="hidden md:block md:pr-14 lg:pr-16 2xl:pr-0 text-[11px] tracking-[0.08em] text-white/45">
              {inView ? 'Scroll · Swipe · Up/Down · Click Reel' : 'Reel Proof Showcase'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReelsScreenshotShowcase;
