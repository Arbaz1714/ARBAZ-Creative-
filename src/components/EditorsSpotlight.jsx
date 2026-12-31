import React, { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ChevronLeft,
  ChevronRight,
  Film,
  Pause,
  Play,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  EDITOR_CAPABILITIES,
  EDITOR_SPOTLIGHT_VIDEOS,
} from '../data/agencyData';

gsap.registerPlugin(ScrollTrigger);

const SWIPE_THRESHOLD_PX = 40;

const EditorsSpotlight = () => {
  const videos = EDITOR_SPOTLIGHT_VIDEOS;
  const total = videos.length;

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [videoRatio, setVideoRatio] = useState(4 / 5);
  const [statusFlash, setStatusFlash] = useState(null); // 'play' | 'pause' | 'sound-on' | 'sound-off' | null
  const [inView, setInView] = useState(false);

  const sectionRef = useRef(null);
  const frameRef = useRef(null);
  const videoRef = useRef(null);
  const metaRef = useRef(null);
  const flashTimerRef = useRef(null);
  const touchStartXRef = useRef(null);
  const touchDeltaXRef = useRef(0);
  const isFirstRenderRef = useRef(true);

  const base = import.meta.env.BASE_URL || '/';
  const resolveMedia = useCallback((path) => (path ? `${base}${path}` : null), [base]);

  const active = videos[activeIndex];
  const hasVideo = Boolean(active.videoPath);

  // Brief center feedback pill when toggling play/pause or audio
  const showFlash = useCallback((type) => {
    setStatusFlash(type);
    if (flashTimerRef.current) window.clearTimeout(flashTimerRef.current);
    flashTimerRef.current = window.setTimeout(() => setStatusFlash(null), 650);
  }, []);

  useEffect(() => {
    return () => {
      if (flashTimerRef.current) window.clearTimeout(flashTimerRef.current);
    };
  }, []);

  // ScrollTrigger entrance reveal + viewport visibility for smart muted autoplay
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.some(
          (entry) => entry.isIntersecting && entry.intersectionRatio >= 0.3
        );
        setInView(visible);
      },
      { threshold: [0, 0.3, 0.6] }
    );
    io.observe(el);

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return () => io.disconnect();

    const ctx = gsap.context(() => {
      gsap.from('.spotlight-reveal', {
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
  }, []);

  // Smooth transition animation whenever the active edit changes
  useEffect(() => {
    if (isFirstRenderRef.current) {
      isFirstRenderRef.current = false;
      return;
    }
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    if (frameRef.current) {
      gsap.fromTo(
        frameRef.current,
        { opacity: 0.35, scale: 0.975 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.42,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );
    }
    if (metaRef.current) {
      gsap.fromTo(
        metaRef.current,
        { y: 10, opacity: 0.25 },
        {
          y: 0,
          opacity: 1,
          duration: 0.35,
          ease: 'power2.out',
          clearProps: 'transform',
        }
      );
    }
  }, [activeIndex]);

  // Auto-play active video when section enters view; pause cleanly when off-screen
  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || !hasVideo) {
      setIsPlaying(false);
      return;
    }

    if (inView) {
      vid.muted = isMuted;
      const playPromise = vid.play();
      if (playPromise && typeof playPromise.then === 'function') {
        playPromise
          .then(() => setIsPlaying(true))
          .catch(() => {
            // Browser blocked unmuted autoplay; fall back cleanly to muted playback
            vid.muted = true;
            setIsMuted(true);
            vid
              .play()
              .then(() => setIsPlaying(true))
              .catch(() => setIsPlaying(false));
          });
      }
    } else {
      vid.pause();
      setIsPlaying(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, activeIndex, hasVideo]);

  // Keep DOM muted property synced whenever sound toggle changes
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const goToIndex = useCallback(
    (idx) => {
      setProgress(0);
      setActiveIndex(((idx % total) + total) % total);
    },
    [total]
  );

  const stepNext = useCallback(() => {
    goToIndex(activeIndex + 1);
  }, [activeIndex, goToIndex]);

  const stepPrev = useCallback(() => {
    goToIndex(activeIndex - 1);
  }, [activeIndex, goToIndex]);

  // When current video ends, advance to the next uploaded video (skipping empty slots)
  const handleVideoEnded = useCallback(() => {
    setProgress(1);
    for (let step = 1; step <= total; step += 1) {
      const candidateIdx = (activeIndex + step) % total;
      if (videos[candidateIdx].videoPath) {
        if (candidateIdx === activeIndex && videoRef.current) {
          videoRef.current.currentTime = 0;
          videoRef.current.play().catch(() => {});
          setProgress(0);
        } else {
          goToIndex(candidateIdx);
        }
        return;
      }
    }
  }, [activeIndex, goToIndex, total, videos]);

  const togglePlayPause = useCallback(() => {
    const vid = videoRef.current;
    if (!vid || !hasVideo) return;

    if (vid.paused) {
      vid
        .play()
        .then(() => {
          setIsPlaying(true);
          showFlash('play');
        })
        .catch(() => {});
    } else {
      vid.pause();
      setIsPlaying(false);
      showFlash('pause');
    }
  }, [hasVideo, showFlash]);

  const toggleSound = useCallback(
    (e) => {
      if (e) e.stopPropagation();
      const vid = videoRef.current;
      const nextMuted = !isMuted;
      setIsMuted(nextMuted);
      if (vid) {
        vid.muted = nextMuted;
        if (!nextMuted && vid.paused && hasVideo) {
          vid
            .play()
            .then(() => setIsPlaying(true))
            .catch(() => {});
        }
      }
      showFlash(nextMuted ? 'sound-off' : 'sound-on');
    },
    [hasVideo, isMuted, showFlash]
  );

  // Clicking the video frame enables audio first if playing muted, otherwise toggles play/pause
  const handleVideoAreaClick = useCallback(() => {
    const vid = videoRef.current;
    if (!vid || !hasVideo) return;

    if (!vid.paused && isMuted) {
      vid.muted = false;
      setIsMuted(false);
      showFlash('sound-on');
      return;
    }
    togglePlayPause();
  }, [hasVideo, isMuted, showFlash, togglePlayPause]);

  const handleTimeUpdate = useCallback(() => {
    const vid = videoRef.current;
    if (!vid || !vid.duration || Number.isNaN(vid.duration)) return;
    setProgress(Math.min(1, Math.max(0, vid.currentTime / vid.duration)));
  }, []);

  const handleLoadedMetadata = useCallback((e) => {
    const vid = e.currentTarget;
    if (vid.videoWidth && vid.videoHeight) {
      const natural = vid.videoWidth / vid.videoHeight;
      // Keep vertical/square proportions clamped cleanly so frame stays cinematic
      setVideoRatio(Math.min(1, Math.max(9 / 16, natural)));
    }
  }, []);

  // Touch swipe left/right on mobile to switch edits
  const handleTouchStart = (e) => {
    touchStartXRef.current = e.touches[0].clientX;
    touchDeltaXRef.current = 0;
  };

  const handleTouchMove = (e) => {
    if (touchStartXRef.current === null) return;
    touchDeltaXRef.current = e.touches[0].clientX - touchStartXRef.current;
  };

  const handleTouchEnd = () => {
    if (touchStartXRef.current === null) return;
    const dx = touchDeltaXRef.current;
    touchStartXRef.current = null;
    touchDeltaXRef.current = 0;

    if (Math.abs(dx) < SWIPE_THRESHOLD_PX) return;
    if (dx < 0) stepNext();
    else stepPrev();
  };

  // Keyboard arrows when section is visible or focused
  useEffect(() => {
    const onKeyDown = (e) => {
      if (!inView) return;
      const target = e.target;
      const isTyping =
        target instanceof HTMLElement &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable);
      if (isTyping) return;

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        stepNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        stepPrev();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [inView, stepNext, stepPrev]);

  return (
    <section
      id="editors-spotlight"
      ref={sectionRef}
      tabIndex={-1}
      aria-label="Editor's Spotlight Video Showcase"
      className="relative w-full bg-[#060E1F] border-b border-white/10 overflow-x-clip py-20 sm:py-24 lg:py-28 focus:outline-none"
    >
      {/* Subtle navy + gold cinematic glow (exact Avery Devis Agency palette) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 50% 42% at 50% 46%, rgba(198,161,74,0.13), rgba(15,32,64,0.28) 46%, transparent 74%), linear-gradient(180deg, #060E1F 0%, #0A1730 50%, #060E1F 100%)',
        }}
      />

      <div className="container-editorial relative z-10 flex flex-col items-center">
        {/* SECTION HEADER */}
        <header className="spotlight-reveal text-center max-w-3xl mb-10 sm:mb-12">
          <p className="inline-flex items-center gap-2 text-[10px] sm:text-[11px] font-medium tracking-[0.24em] text-[#DFBE6C] uppercase mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#DFBE6C]" />
            <span>Post-Production Showcase</span>
          </p>

          <h2 className="font-condensed font-bold uppercase text-white tracking-[0.02em] leading-[0.94] text-[clamp(2.5rem,6.5vw,4.75rem)]">
            Editor’s <span className="text-[#DFBE6C]">Spotlight</span>
          </h2>

          <p className="mt-2 font-serif-brand italic text-[#DFBE6C]/95 text-xl sm:text-2xl md:text-[1.7rem] tracking-wide">
            Where Creativity Meets Precision.
          </p>

          <p className="mt-3 text-xs sm:text-sm text-[#9AA7BD] tracking-[0.04em]">
            Professional Video Editing <span className="text-[#C6A14A]/60 mx-1">|</span> PC Editing{' '}
            <span className="text-[#C6A14A]/60 mx-1">|</span> Adobe After Effects{' '}
            <span className="text-[#C6A14A]/60 mx-1">|</span> Influencer &amp; Brand Edits
          </p>
        </header>

        {/* LARGE CINEMATIC 9:16 VIDEO STAGE */}
        <div
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          className="spotlight-reveal relative w-full flex items-center justify-center gap-3 sm:gap-7"
        >
          {/* Left Prev Arrow */}
          <button
            type="button"
            onClick={stepPrev}
            aria-label="Previous edited video"
            className="shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#0A1730]/85 hover:bg-[#C6A14A] border border-white/20 hover:border-[#C6A14A] text-white hover:text-[#060E1F] backdrop-blur-md flex items-center justify-center shadow-[0_10px_28px_rgba(0,0,0,0.45)] transition-all duration-200 cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          {/* Cinema Frame — dynamically matches real video aspect ratio with zero black bars */}
          <div
            ref={frameRef}
            style={{ aspectRatio: hasVideo ? String(videoRatio) : '4 / 5' }}
            className="relative w-[min(68vw,310px)] sm:w-[min(56vw,380px)] lg:w-[min(36vw,440px)] xl:w-[465px] max-h-[72svh] rounded-[1.5rem] sm:rounded-[1.9rem] overflow-hidden bg-[#040914] border border-[#C6A14A]/45 shadow-[0_32px_90px_rgba(0,0,0,0.75),0_0_70px_rgba(198,161,74,0.18)]"
          >
            {hasVideo ? (
              <div
                role="button"
                tabIndex={0}
                onClick={handleVideoAreaClick}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    togglePlayPause();
                  }
                }}
                aria-label={
                  isPlaying && isMuted
                    ? `${active.title}. Click to turn sound on.`
                    : `${active.title}. Click to ${isPlaying ? 'pause' : 'play'}.`
                }
                className="relative w-full h-full cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DFBE6C]"
              >
                <video
                  ref={videoRef}
                  key={active.id}
                  src={resolveMedia(active.videoPath)}
                  playsInline
                  muted={isMuted}
                  preload="auto"
                  onLoadedMetadata={handleLoadedMetadata}
                  onTimeUpdate={handleTimeUpdate}
                  onEnded={handleVideoEnded}
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  className="w-full h-full object-contain bg-[#040914]"
                />

                {/* Top gradient scrim for crisp badge legibility */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/65 via-black/25 to-transparent"
                />

                {/* Bottom subtle scrim for clean frame edge */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/70 via-black/20 to-transparent"
                />

                {/* Live center tap flash */}
                {statusFlash && (
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/20">
                    <span className="w-16 h-16 rounded-full bg-[#060E1F]/85 backdrop-blur-md border border-[#DFBE6C]/55 text-[#DFBE6C] flex items-center justify-center shadow-2xl">
                      {statusFlash === 'play' && <Play className="w-7 h-7 ml-0.5" />}
                      {statusFlash === 'pause' && <Pause className="w-7 h-7" />}
                      {statusFlash === 'sound-on' && <Volume2 className="w-7 h-7" />}
                      {statusFlash === 'sound-off' && <VolumeX className="w-7 h-7" />}
                    </span>
                  </div>
                )}

                {/* Subtle paused badge when paused */}
                {!isPlaying && !statusFlash && (
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                    <span className="w-16 h-16 rounded-full bg-[#060E1F]/80 backdrop-blur-md border border-[#DFBE6C]/60 text-[#DFBE6C] flex items-center justify-center shadow-2xl">
                      <Play className="w-7 h-7 ml-0.5" />
                    </span>
                  </div>
                )}

                {/* Tap-for-sound hint pill while muted & playing */}
                {isPlaying && isMuted && !statusFlash && (
                  <span className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap px-3 py-1 rounded-full bg-[#060E1F]/80 backdrop-blur-md border border-[#DFBE6C]/45 text-[10px] font-medium tracking-[0.14em] text-[#DFBE6C] uppercase flex items-center gap-1.5">
                    <VolumeX className="w-3 h-3" />
                    Tap for Sound
                  </span>
                )}
              </div>
            ) : (
              /* Clean branded upload slot for remaining edits (03–05) */
              <div className="w-full h-full flex flex-col items-center justify-center text-center px-6 bg-gradient-to-b from-[#0F2040] via-[#09152B] to-[#060E1F]">
                <span className="w-16 h-16 rounded-full bg-white/[0.05] border border-[#C6A14A]/45 flex items-center justify-center mb-4">
                  <Film className="w-7 h-7 text-[#DFBE6C]" />
                </span>
                <p className="font-condensed text-2xl sm:text-3xl uppercase tracking-[0.04em] text-white">
                  {active.title}
                </p>
                <p className="mt-1.5 text-xs text-[#9AA7BD] max-w-[200px]">
                  {active.subtitle}
                </p>
              </div>
            )}

            {/* Video Counter (01 / 03 … 03 / 03) */}
            <span className="pointer-events-none absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#060E1F]/80 backdrop-blur-md border border-[#DFBE6C]/45 text-[11px] font-condensed font-semibold tracking-[0.14em] text-[#DFBE6C] tabular-nums">
              {active.number} / 0{total}
            </span>

            {/* Visible Sound ON / OFF Button on player corner */}
            {hasVideo && (
              <button
                type="button"
                data-sfx="none"
                onClick={toggleSound}
                aria-label={isMuted ? 'Turn sound on' : 'Mute video sound'}
                aria-pressed={!isMuted}
                className={`absolute top-3.5 right-3.5 px-2.5 py-1 rounded-full backdrop-blur-md border text-[10px] font-semibold tracking-[0.12em] uppercase flex items-center gap-1.5 transition-colors cursor-pointer ${
                  isMuted
                    ? 'bg-[#060E1F]/80 border-white/25 text-white hover:border-[#DFBE6C] hover:text-[#DFBE6C]'
                    : 'bg-[#C6A14A] border-[#DFBE6C] text-[#060E1F]'
                }`}
              >
                {isMuted ? (
                  <>
                    <VolumeX className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Muted</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Sound On</span>
                  </>
                )}
              </button>
            )}
          </div>

          {/* Right Next Arrow */}
          <button
            type="button"
            onClick={stepNext}
            aria-label="Next edited video"
            className="shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#0A1730]/85 hover:bg-[#C6A14A] border border-white/20 hover:border-[#C6A14A] text-white hover:text-[#060E1F] backdrop-blur-md flex items-center justify-center shadow-[0_10px_28px_rgba(0,0,0,0.45)] transition-all duration-200 cursor-pointer"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>

        {/* 5 PROGRESS INDICATORS + ACTIVE EDIT TITLE + CONTROLS */}
        <div className="spotlight-reveal mt-5 sm:mt-6 flex flex-col items-center text-center w-full max-w-lg">
          {/* Progress Bars */}
          <div
            className="flex items-center justify-center gap-2 w-full max-w-[180px]"
            role="tablist"
            aria-label="Select edited video"
          >
            {videos.map((vid, idx) => {
              const isActive = idx === activeIndex;
              const isUploaded = Boolean(vid.videoPath);
              return (
                <button
                  key={vid.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Video ${vid.number}: ${vid.title}`}
                  onClick={() => goToIndex(idx)}
                  className={`relative h-[5px] flex-1 rounded-full overflow-hidden transition-all cursor-pointer ${
                    isActive
                      ? 'bg-white/20'
                      : isUploaded
                        ? 'bg-white/25 hover:bg-white/45'
                        : 'bg-white/10 hover:bg-white/25'
                  }`}
                >
                  {isActive && (
                    <span
                      className="absolute inset-y-0 left-0 rounded-full bg-[#DFBE6C] transition-[width] duration-150"
                      style={{
                        width: hasVideo ? `${Math.max(6, progress * 100)}%` : '100%',
                      }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Active Video Title & Label */}
          <div ref={metaRef} className="mt-4">
            <h3 className="font-condensed font-semibold uppercase text-white tracking-[0.02em] leading-none text-[clamp(1.5rem,3.4vw,2.25rem)]">
              {active.title}
            </h3>
            <p className="mt-1.5 text-xs sm:text-sm text-[#9AA7BD]">
              {active.subtitle}
            </p>
          </div>

          {/* Visible Play/Pause + Sound ON/OFF Control Bar */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              data-sfx="none"
              disabled={!hasVideo}
              onClick={togglePlayPause}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#C6A14A] hover:bg-[#DFBE6C] disabled:opacity-40 disabled:cursor-not-allowed text-[#060E1F] text-xs font-semibold tracking-[0.08em] uppercase transition-colors cursor-pointer"
            >
              {isPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 ml-0.5" />
                  <span>Play</span>
                </>
              )}
            </button>

            <button
              type="button"
              data-sfx="none"
              disabled={!hasVideo}
              onClick={toggleSound}
              aria-pressed={!isMuted}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.06] hover:bg-white/[0.12] disabled:opacity-40 disabled:cursor-not-allowed border border-white/20 text-white text-xs font-semibold tracking-[0.06em] uppercase transition-colors cursor-pointer"
            >
              {isMuted ? (
                <>
                  <VolumeX className="w-3.5 h-3.5 text-[#DFBE6C]" />
                  <span>Sound Off</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-3.5 h-3.5 text-[#DFBE6C]" />
                  <span>Sound On</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* EDITOR HIGHLIGHT AREA */}
        <div className="spotlight-reveal mt-12 sm:mt-14 pt-10 sm:pt-12 border-t border-white/10 w-full max-w-4xl flex flex-col items-center text-center">
          <p className="inline-flex items-center gap-2 text-[10px] sm:text-[11px] font-semibold tracking-[0.26em] text-[#DFBE6C] uppercase">
            <Sparkles className="w-3.5 h-3.5 text-[#DFBE6C]" />
            <span>Powered By Creative Excellence</span>
          </p>

          <p className="mt-3 text-sm sm:text-base text-[#E6EBF4] font-medium max-w-2xl leading-relaxed">
            Professional PC Editor{' '}
            <span className="text-[#C6A14A]/65 mx-1">|</span> Adobe After Effects Specialist{' '}
            <span className="text-[#C6A14A]/65 mx-1">|</span> Influencer &amp; Brand Video Editing
          </p>

          <ul className="mt-6 flex flex-wrap items-center justify-center gap-2 sm:gap-3 px-2 sm:px-0">
            {EDITOR_CAPABILITIES.map((capability) => (
              <li
                key={capability}
                className="px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full bg-[#0F2040]/75 border border-[#C6A14A]/30 text-[11px] sm:text-[13px] font-medium text-white/90 tracking-[0.02em]"
              >
                {capability}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default EditorsSpotlight;
