import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, ChevronRight, Plus, X, Sparkles } from 'lucide-react';

interface CinematicHeroProps {
  onOpenConsultation: () => void;
  onExploreCare: () => void;
  onOpenProsthetics?: () => void;
  onOpenVisualizer?: () => void;
}

export const CinematicHero: React.FC<CinematicHeroProps> = ({
  onOpenConsultation,
  onExploreCare,
  onOpenProsthetics,
  onOpenVisualizer,
}) => {
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [isHotspotOpen, setIsHotspotOpen] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);
  const hotspotTriggerRef = useRef<HTMLButtonElement>(null);
  const hotspotPopoverRef = useRef<HTMLDivElement>(null);
  // Detect mobile viewport once on mount to avoid source swapping or remounting during playback
  const isMobile = useRef(typeof window !== 'undefined' && window.matchMedia('(max-width: 640px)').matches).current;

  // Check for prefers-reduced-motion
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handler = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', handler);
      return () => mediaQuery.removeEventListener('change', handler);
    }
  }, []);

  // Section 7: Loop safety handler ensuring continuous smooth loop without blank/stutter
  const handleTimeUpdate = () => {
    const video = videoRef.current;
    if (!video || !video.duration) return;
    if (video.duration - video.currentTime < 0.04) {
      video.currentTime = 0;
      video.play().catch(() => {});
    }
  };

  // Autoplay kick-off on mount
  useEffect(() => {
    if (prefersReducedMotion) return;
    const video = videoRef.current;
    if (!video) return;

    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setVideoLoaded(true);
        })
        .catch(() => {
          // Autoplay policy prevented immediate playback - poster remains visible
        });
    }
  }, [prefersReducedMotion]);

  // Hotspot outside click and Escape key listeners
  useEffect(() => {
    if (!isHotspotOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsHotspotOpen(false);
        hotspotTriggerRef.current?.focus();
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (
        hotspotPopoverRef.current &&
        !hotspotPopoverRef.current.contains(e.target as Node) &&
        hotspotTriggerRef.current &&
        !hotspotTriggerRef.current.contains(e.target as Node)
      ) {
        setIsHotspotOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isHotspotOpen]);

  return (
    <section
      id="hero-section"
      className="relative w-full h-[100svh] min-h-[700px] lg:min-h-[760px] flex items-center overflow-hidden bg-[#102A34] -mt-[92px] sm:-mt-[98px]"
      aria-label="PRECIZON Prosthetics and Orthotics Introduction"
    >
      {/* =========================================================================
          BACKGROUND VIDEO & POSTER LAYER (Full-bleed, object-fit: cover)
          Responsive crop: runner and carbon prosthetic leg remain visible at all breakpoints
      ========================================================================== */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
        {/* Instant Poster Layer (z-0: Always visible as stable base so hero never has an empty/black state) */}
        <img
          src="/assets/hero_runner_poster.jpg"
          alt="Adult runner with modern carbon-fibre prosthetic leg running on track"
          className="absolute inset-0 w-full h-full object-cover object-[68%_center] sm:object-[62%_center] lg:object-[65%_center] z-0 opacity-100"
          loading="eager"
          fetchPriority="high"
        />

        {/* Video Element - z-10: Above poster. Mounts once and remains mounted for hero lifecycle */}
        {!prefersReducedMotion && (
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            poster="/assets/hero_runner_poster.jpg"
            onLoadedData={() => setVideoLoaded(true)}
            onCanPlay={() => setVideoLoaded(true)}
            onPlaying={() => setVideoLoaded(true)}
            onTimeUpdate={handleTimeUpdate}
            className={`absolute inset-0 w-full h-full object-cover object-[68%_center] sm:object-[62%_center] lg:object-[65%_center] z-10 transition-opacity duration-500 ${
              videoLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            aria-hidden="true"
          >
            {isMobile && (
              <source src="/assets/hero_runner_mobile.mp4" type="video/mp4" />
            )}
            <source src="/assets/hero_runner_desktop.webm" type="video/webm" />
            <source src="/assets/hero_runner_desktop.mp4" type="video/mp4" />
          </video>
        )}

        {/* -----------------------------------------------------------------------
            COLOR GRADING & DIRECTIONAL OVERLAYS (z-20: Above video and poster)
            Desktop: Left ~75-88% Graphite Navy, Middle ~45-65%, Right ~8-15%
            Ensures text readability while keeping the runner and prosthetic clearly visible
        ------------------------------------------------------------------------ */}
        {/* Desktop Left-to-Right Horizontal Gradient */}
        <div
          className="hidden md:block absolute inset-0 z-20 pointer-events-none"
          style={{
            background:
              'linear-gradient(90deg, rgba(16,42,52,0.88) 0%, rgba(16,42,52,0.68) 38%, rgba(16,42,52,0.32) 65%, rgba(16,42,52,0.08) 100%)',
          }}
        />

        {/* Mobile / Tablet Vertical Gradient to preserve leg visibility while protecting text */}
        <div
          className="md:hidden absolute inset-0 z-20 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(16,42,52,0.82) 0%, rgba(16,42,52,0.65) 45%, rgba(16,42,52,0.82) 100%)',
          }}
        />

        {/* Top Header Transition Overlay */}
        <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-[#102A34]/90 via-[#102A34]/50 to-transparent z-20 pointer-events-none" />

        {/* Subtle Bottom Tonal Transition into Warm Bone (#F6F5F1) */}
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#F6F5F1] via-[#F6F5F1]/20 to-transparent z-20 pointer-events-none" />
      </div>

      {/* =========================================================================
          HERO CONTENT CONTAINER (Positioned LEFT, Vertically slightly below center)
          Desktop horizontal position: ~7vw - 9vw
          Max text width: ~620 - 680px
      ========================================================================== */}
      <div className="relative z-30 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:pl-[8vw] pt-32 sm:pt-36 lg:pt-40 pb-16 lg:pb-20">
        <div className="max-w-[660px] space-y-6 sm:space-y-7">
          
          {/* 1. EYEBROW & AI TRY-ON HIGHLIGHT */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center space-x-2.5">
              <span className="w-2 h-2 rounded-full bg-[#287A78] shadow-[0_0_8px_rgba(40,122,120,0.6)]" aria-hidden="true" />
              <span className="text-xs sm:text-[13px] font-bold uppercase tracking-[0.18em] text-[#75AAA7]">
                PRECISION PROSTHETICS &amp; ORTHOTICS
              </span>
            </div>

            {onOpenVisualizer && (
              <button
                type="button"
                onClick={onOpenVisualizer}
                className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#75AAA7]/25 hover:bg-[#75AAA7]/40 border border-[#75AAA7]/60 text-white text-[11px] font-bold tracking-wide transition-all shadow-md backdrop-blur-md cursor-pointer group"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#38BDF8] group-hover:rotate-12 transition-transform" />
                <span>✨ AI Virtual Try-On: Wear on Hand or Leg</span>
                <ChevronRight className="w-3.5 h-3.5 text-[#75AAA7] group-hover:translate-x-0.5 transition-transform" />
              </button>
            )}
          </div>

          {/* 2. MAIN HEADLINE */}
          <h1 className="text-[2.6rem] leading-[1.08] sm:text-5xl md:text-6xl lg:text-[4.6rem] xl:text-[5.2rem] font-editorial font-medium tracking-tight text-[#F6F5F1] lg:leading-[1.03]">
            Move with confidence.
            <span className="block font-editorial italic font-normal text-[#B8D3D0] mt-1 sm:mt-1.5">
              Live with independence.
            </span>
          </h1>

          {/* 3. DESCRIPTION */}
          <p className="text-base sm:text-lg lg:text-[1.18rem] text-[#F6F5F1]/90 max-w-[560px] leading-relaxed font-normal">
            Personalised prosthetic, orthotic and rehabilitation care designed around your movement and everyday life.
          </p>

          {/* 4. ACTIONS */}
          <div className="pt-2 sm:pt-3 flex flex-wrap items-center gap-3.5 sm:gap-4">
            {/* AI Try-On Action Button */}
            {onOpenVisualizer && (
              <button
                onClick={onOpenVisualizer}
                id="hero-tryon-btn"
                type="button"
                className="inline-flex items-center justify-center px-7 sm:px-8 py-4 rounded-[9px] text-xs font-bold uppercase tracking-wider text-[#102A34] bg-[#75AAA7] hover:bg-[#5E9592] active:bg-[#4D827F] transition-all duration-200 shadow-lg hover:shadow-2xl hover:-translate-y-0.5 group cursor-pointer focus:outline-hidden focus-visible:ring-2 focus-visible:ring-white border border-[#A8CCC9]"
              >
                <Sparkles className="w-4 h-4 mr-2 text-[#102A34]" aria-hidden="true" />
                <span>Wear on Hand or Leg (AI Try-On)</span>
                <ArrowRight
                  className="w-4 h-4 ml-2 transition-transform duration-200 group-hover:translate-x-1 text-[#102A34]"
                  aria-hidden="true"
                />
              </button>
            )}

            {/* Primary Consultation CTA */}
            <button
              onClick={onOpenConsultation}
              id="hero-book-btn"
              type="button"
              className="inline-flex items-center justify-center px-7 sm:px-8 py-4 rounded-[9px] text-xs font-bold uppercase tracking-wider text-[#102A34] bg-[#F6F5F1] hover:bg-white active:bg-[#EDF2F1] transition-all duration-200 shadow-md hover:shadow-xl hover:-translate-y-0.5 group cursor-pointer focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#287A78]"
            >
              <span>Book a Consultation</span>
              <ArrowRight
                className="w-4 h-4 ml-2.5 transition-transform duration-200 group-hover:translate-x-1 text-[#102A34]"
                aria-hidden="true"
              />
            </button>

            {/* Secondary CTA */}
            <button
              onClick={onExploreCare}
              id="hero-explore-btn"
              type="button"
              className="inline-flex items-center justify-center px-6 sm:px-7 py-4 rounded-[9px] text-xs font-semibold uppercase tracking-wider text-[#F6F5F1] bg-white/10 hover:bg-white/15 active:bg-white/20 border border-white/25 hover:border-white/40 backdrop-blur-xs transition-all duration-200 group cursor-pointer focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#75AAA7]"
            >
              <span>Explore Our Care</span>
              <ChevronRight
                className="w-4 h-4 ml-1.5 text-[#75AAA7] group-hover:text-white transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>

        </div>
      </div>

      {/* =========================================================================
          OPTIONAL PROSTHETIC INFO HOTSPOT (Subtle single interactive point)
          Positioned near the prosthetic leg on the right side
      ========================================================================== */}
      <div className="absolute right-[8%] sm:right-[14%] lg:right-[18%] bottom-[26%] sm:bottom-[30%] lg:bottom-[32%] z-30">
        <div className="relative">
          <button
            ref={hotspotTriggerRef}
            type="button"
            onClick={() => setIsHotspotOpen((prev) => !prev)}
            id="prosthetic-info-hotspot-btn"
            aria-haspopup="dialog"
            aria-expanded={isHotspotOpen}
            aria-label="View prosthetic movement engineering details"
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#102A34]/80 hover:bg-[#102A34] text-[#F6F5F1] hover:text-white border border-[#A8B2B5]/50 hover:border-[#75AAA7] flex items-center justify-center shadow-lg backdrop-blur-sm transition-all duration-200 hover:scale-105 group cursor-pointer focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#75AAA7]"
          >
            {/* Subtle soft pulsating ring */}
            <span className="absolute -inset-1 rounded-full border border-[#75AAA7]/40 animate-ping pointer-events-none" />
            <Plus className={`w-4 h-4 transition-transform duration-300 ${isHotspotOpen ? 'rotate-45' : ''}`} />
          </button>

          {/* Premium Popover */}
          {isHotspotOpen && (
            <div
              ref={hotspotPopoverRef}
              role="dialog"
              aria-label="Designed for movement"
              className="absolute bottom-full right-0 sm:right-auto sm:left-1/2 sm:-translate-x-1/2 mb-3 w-72 sm:w-80 p-5 bg-[#102A34]/95 text-[#F6F5F1] rounded-2xl shadow-2xl border border-[#A8B2B5]/30 backdrop-blur-md z-50 animate-in fade-in zoom-in-95 duration-150"
            >
              <div className="flex items-start justify-between pb-2 border-b border-white/10">
                <div className="flex items-center space-x-2">
                  <span className="w-2 h-2 rounded-full bg-[#75AAA7]" />
                  <h4 className="text-sm font-bold text-[#F6F5F1] tracking-wide">
                    Designed for movement
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setIsHotspotOpen(false)}
                  className="text-[#A8B2B5] hover:text-white p-1 rounded-md transition-colors"
                  aria-label="Close information popover"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              <p className="py-3 text-xs text-[#F6F5F1]/85 leading-relaxed">
                Modern prosthetic systems combine personalised fitting, alignment and component selection to support functional mobility.
              </p>

              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setIsHotspotOpen(false);
                    if (onOpenProsthetics) {
                      onOpenProsthetics();
                    } else {
                      onExploreCare();
                    }
                  }}
                  className="inline-flex items-center text-xs font-bold text-[#75AAA7] hover:text-[#B8D3D0] transition-colors group cursor-pointer"
                >
                  <span>Explore Prosthetics</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* =========================================================================
          SCROLL INDICATOR (Subtle line & text at bottom-left/bottom-center)
      ========================================================================== */}
      <div className="absolute bottom-6 left-4 sm:left-6 lg:left-[8vw] z-30 hidden sm:block">
        <button
          type="button"
          onClick={onExploreCare}
          className="flex items-center space-x-3 text-left group cursor-pointer focus:outline-hidden focus-visible:ring-1 focus-visible:ring-[#75AAA7] rounded-sm py-1"
          aria-label="Scroll to explore our care"
        >
          <div className="w-8 h-[1px] bg-[#A8B2B5]/60 group-hover:w-12 group-hover:bg-[#75AAA7] transition-all duration-300" />
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#A8B2B5]/80 group-hover:text-[#F6F5F1] transition-colors">
            SCROLL TO EXPLORE
          </span>
        </button>
      </div>
    </section>
  );
};
