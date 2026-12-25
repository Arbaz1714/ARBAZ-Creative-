import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Mail,
  MessageCircle,
  Pause,
  Phone,
  Play,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  AGENCY,
  AGENCY_CONTACT,
  NETWORK_CATEGORIES,
  TOTAL_NETWORK_PAGES,
} from '../data/agencyData';
import InstagramIcon from './InstagramIcon';

const Hero = () => {
  const logoSrc = `${import.meta.env.BASE_URL}${AGENCY.logoPath}`;
  const videoSrc = `${import.meta.env.BASE_URL}videos/avery_devis_agency.mp4`;

  const videoRef = useRef(null);
  const [isMuted, setIsMuted] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [needsSoundClick, setNeedsSoundClick] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let cancelled = false;

    const startPlayback = async () => {
      try {
        video.muted = false;
        await video.play();
        if (!cancelled) {
          setIsMuted(false);
          setIsPlaying(true);
          setNeedsSoundClick(false);
        }
      } catch {
        // Browser blocked unmuted autoplay — start muted and prompt one-tap sound
        try {
          video.muted = true;
          await video.play();
          if (!cancelled) {
            setIsMuted(true);
            setIsPlaying(true);
            setNeedsSoundClick(true);
          }
        } catch {
          if (!cancelled) {
            setIsPlaying(false);
          }
        }
      }
    };

    startPlayback();

    return () => {
      cancelled = true;
    };
  }, []);

  const toggleSound = (e) => {
    e?.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !video.muted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted) {
      setNeedsSoundClick(false);
      if (video.paused) {
        video.play().catch(() => {});
        setIsPlaying(true);
      }
    }
  };

  const togglePlay = (e) => {
    e?.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const handleVideoFrameClick = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.muted) {
      video.muted = false;
      setIsMuted(false);
      setNeedsSoundClick(false);
      if (video.paused) {
        video.play().catch(() => {});
        setIsPlaying(true);
      }
      return;
    }
    togglePlay();
  };

  return (
    <section
      id="hero"
      className="relative min-h-[100svh] w-full pt-20 pb-10 flex flex-col justify-between bg-[#060E1F] overflow-hidden"
    >
      {/* Atmospheric Royal Navy + Subtle Gold Studio Glow (zero orange!) */}
      <div
        aria-hidden="true"
        className="hero-glow pointer-events-none absolute inset-x-0 top-0 h-[82%]"
        style={{
          background:
            'radial-gradient(65% 60% at 50% 38%, rgba(198,161,74,0.34) 0%, rgba(23,49,92,0.72) 48%, rgba(6,14,31,0) 84%), linear-gradient(180deg, #0D2144 0%, #091731 58%, #060E1F 100%)',
        }}
      />

      {/* Subtle top-edge horizon highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[72px] h-px bg-gradient-to-r from-transparent via-[#DFBE6C]/30 to-transparent"
      />

      {/* Center Editorial Composition */}
      <div className="relative z-10 container-editorial flex-1 flex flex-col justify-between gap-6">
        {/* Top Micro Identity Row */}
        <div className="hero-fade flex items-center justify-between gap-4 pt-2">
          <div className="inline-flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-[#DFBE6C]" />
            <span className="text-[11px] font-medium tracking-[0.22em] text-[#DFBE6C] uppercase">
              {AGENCY.name}
            </span>
          </div>
          <span className="hidden sm:inline-block text-[11px] tracking-[0.18em] text-white/65 uppercase">
            {AGENCY.year} Edition
          </span>
        </div>

        {/* Flanked Typography + Centered 16:9 Showcase Intro Video */}
        <div className="relative w-full flex flex-col md:flex-row items-center justify-center gap-4 md:gap-5 lg:gap-7 my-auto">
          {/* Left Wordmark */}
          <span
            aria-hidden="true"
            className="hero-wordmark font-condensed font-bold uppercase text-[clamp(3.2rem,8.4vw,7.8rem)] leading-[0.82] tracking-[-0.02em] text-white select-none hidden md:block shrink-0"
          >
            AVERY
          </span>

          {/* Centered 16:9 Showcase Intro Video */}
          <div className="hero-portrait relative z-20 w-full max-w-[540px] md:max-w-none md:w-[440px] lg:w-[530px] xl:w-[590px] shrink-0">
            <div className="group relative aspect-video w-full rounded-2xl overflow-hidden bg-[#060E1F] border border-[#C6A14A]/55 shadow-[0_24px_60px_rgba(0,0,0,0.52)]">
              <video
                ref={videoRef}
                src={videoSrc}
                autoPlay
                loop
                playsInline
                preload="auto"
                onClick={handleVideoFrameClick}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                className="w-full h-full object-cover cursor-pointer"
              />

              {/* Subtle bottom gradient for clean control legibility */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#060E1F]/70 to-transparent"
              />

              {/* Minimal Sound & Play Controls */}
              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? 'Pause video' : 'Play video'}
                  className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#060E1F]/80 hover:bg-[#060E1F] border border-white/25 text-white transition-colors cursor-pointer backdrop-blur-sm"
                >
                  {isPlaying ? (
                    <Pause className="w-3.5 h-3.5" />
                  ) : (
                    <Play className="w-3.5 h-3.5 ml-0.5" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={toggleSound}
                  aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold tracking-[0.06em] uppercase transition-all cursor-pointer backdrop-blur-sm ${
                    isMuted
                      ? 'bg-[#C6A14A] hover:bg-[#DFBE6C] text-[#060E1F] shadow-md'
                      : 'bg-[#060E1F]/80 hover:bg-[#060E1F] border border-white/25 text-white'
                  }`}
                >
                  {isMuted ? (
                    <>
                      <VolumeX className="w-3.5 h-3.5" />
                      <span>{needsSoundClick ? 'Tap for Sound' : 'Muted'}</span>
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

            {/* Mobile-only full wordmark below video */}
            <p
              aria-hidden="true"
              className="md:hidden mt-4 mb-2 text-center font-condensed font-bold uppercase text-4xl sm:text-5xl leading-none tracking-[-0.01em] text-white"
            >
              AVERY <span className="text-[#DFBE6C]">DEVIS</span>
            </p>
          </div>

          {/* Right Wordmark */}
          <span
            aria-hidden="true"
            className="hero-wordmark font-condensed font-bold uppercase text-[clamp(3.2rem,8.4vw,7.8rem)] leading-[0.82] tracking-[-0.02em] text-[#DFBE6C] select-none hidden md:block shrink-0"
          >
            DEVIS
          </span>
        </div>

        {/* Lower Split Bar: Left Headline & CTAs / Right Agency Emblem Card */}
        <div className="relative z-30 grid grid-cols-1 lg:grid-cols-12 gap-6 items-end pb-1">
          {/* Left Side: Headline, Supporting Text, Primary Contact Buttons */}
          <div className="hero-fade lg:col-span-7 flex flex-col items-start">
            <p className="inline-flex items-center gap-2 text-[10px] sm:text-[11px] font-medium tracking-[0.22em] text-[#DFBE6C] uppercase mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#DFBE6C]" />
              <span>Let&apos;s Work Together</span>
            </p>

            <h1 className="font-condensed font-semibold uppercase text-white text-[clamp(1.95rem,3.6vw,3.05rem)] leading-[0.98] tracking-[0.01em] max-w-2xl">
              {AGENCY.headline}
            </h1>

            <p className="mt-2 text-xs sm:text-sm text-[#CBD5E7] tracking-[0.02em]">
              {AGENCY.supportingLine}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-3 w-full sm:w-auto">
              <a
                href={AGENCY_CONTACT.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2.5 pl-5 pr-1.5 py-1.5 rounded-full bg-[#C6A14A] hover:bg-[#DFBE6C] text-[#060E1F] text-xs font-semibold tracking-[0.05em] uppercase transition-all duration-200 hover:-translate-y-0.5 w-full sm:w-auto"
              >
                <InstagramIcon className="w-3.5 h-3.5 shrink-0" />
                <span>Visit Our Instagram</span>
                <span className="w-7 h-7 rounded-full bg-[#060E1F] text-white flex items-center justify-center">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </a>

              <a
                href={AGENCY_CONTACT.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white/[0.08] hover:bg-white text-white hover:text-[#060E1F] border border-white/25 text-xs font-medium tracking-[0.05em] uppercase transition-all duration-200 hover:-translate-y-0.5 w-full sm:w-auto"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#DFBE6C]" />
                <span>WhatsApp Enquiry</span>
              </a>
            </div>

            {/* Clean Email Link */}
            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-[#A9B7CF]">
              <a
                href={AGENCY_CONTACT.emailHref}
                className="inline-flex items-center gap-1.5 hover:text-[#DFBE6C] transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#C6A14A]" />
                <span>{AGENCY_CONTACT.email}</span>
              </a>
              <span className="hidden sm:inline text-white/25">|</span>
              <a
                href={AGENCY_CONTACT.phoneHref}
                className="inline-flex items-center gap-1.5 hover:text-[#DFBE6C] transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#C6A14A]" />
                <span>{AGENCY_CONTACT.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Right Side: Official Logo Emblem & Verified Network Card (with clearance for floating WhatsApp pill) */}
          <div className="hero-fade lg:col-span-5 flex lg:justify-end">
            <div className="lg:mr-28 xl:mr-0 w-full max-w-[320px] rounded-2xl bg-[#0B1934]/85 backdrop-blur-md border border-white/15 p-3.5 flex items-center gap-3.5 shadow-[0_18px_40px_rgba(0,0,0,0.32)]">
              <div className="logo-plaque rounded-xl w-16 h-16 p-1.5 shrink-0 flex items-center justify-center">
                <img
                  src={logoSrc}
                  alt="Avery Devis Agency Official Crest"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[10px] font-medium tracking-[0.16em] text-[#DFBE6C] uppercase">
                  Official Agency Network
                </p>
                <p className="font-condensed text-2xl font-semibold text-white leading-tight mt-0.5">
                  {TOTAL_NETWORK_PAGES.toLocaleString()} Pages
                </p>
                <div className="mt-1 flex flex-wrap items-center gap-1.5">
                  <span className="px-2 py-0.5 rounded-full bg-white/10 text-[10px] text-white/85">
                    {NETWORK_CATEGORIES.length} Categories
                  </span>
                  <a
                    href="#network"
                    className="px-2 py-0.5 rounded-full border border-[#C6A14A]/50 text-[10px] text-[#DFBE6C] hover:bg-[#C6A14A] hover:text-[#060E1F] transition-colors"
                  >
                    Explore
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
