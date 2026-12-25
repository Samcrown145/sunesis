"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Play, ArrowDown, Film, Video, VideoOff, Volume2, VolumeX } from "lucide-react";
import { SITE_CONFIG, VIDEO_PORTFOLIO } from "@/data/sunesis-content";

interface HeroProps {
  onWatchReel: () => void;
}

export function Hero({ onWatchReel }: HeroProps) {
  const heroVideo =
    VIDEO_PORTFOLIO.find((v) => v.featuredInHero) ?? VIDEO_PORTFOLIO[0];

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoEnabled, setVideoEnabled] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    if (videoEnabled) {
      el.play().catch(() => {
        // Ignore autoplay interruption
      });
    } else {
      el.pause();
    }
  }, [videoEnabled]);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
    }
  }, [isMuted]);

  return (
    <section
      id="top"
      className="relative flex min-h-screen w-full items-end overflow-hidden bg-[#0A0A0A] pt-28 pb-16 sm:pb-24"
    >
      {/* Full-Bleed Background Media (Video + Still Fallback) */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {/* Crisp Editorial Still (visible when video is toggled OFF or loading) */}
        <Image
          src={heroVideo.poster}
          alt={heroVideo.title}
          fill
          priority
          sizes="100vw"
          className={`object-cover object-top scale-[1.03] brightness-[0.38] contrast-[1.08] transition-opacity duration-700 ${
            videoEnabled ? "opacity-40" : "opacity-100"
          }`}
        />

        {/* Auto-Playing Background Video */}
        <video
          ref={videoRef}
          autoPlay
          muted={isMuted}
          loop
          playsInline
          preload="metadata"
          poster={heroVideo.poster}
          className={`h-full w-full object-cover scale-[1.03] brightness-[0.52] contrast-[1.08] transition-opacity duration-700 ${
            videoEnabled ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
        >
          <source src={heroVideo.src} type="video/mp4" />
        </video>

        {/* Cinematic Dark Gradient Vignettes */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/55 to-[#0A0A0A]/45" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/88 via-[#0A0A0A]/35 to-transparent" />
      </div>

      {/* Subtle Cinema Viewfinder HUD Frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-24 bottom-8 z-10 hidden lg:block"
      >
        <span className="absolute top-0 left-0 h-6 w-6 border-t border-l border-white/25" />
        <span className="absolute top-0 right-0 h-6 w-6 border-t border-r border-white/25" />
        <span className="absolute bottom-0 left-0 h-6 w-6 border-b border-l border-white/25" />
        <span className="absolute bottom-0 right-0 h-6 w-6 border-b border-r border-white/25" />

        <div className="absolute top-3 left-5 flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-white/60">
          <span
            className={`h-2 w-2 rounded-full ${
              videoEnabled ? "bg-[#E5A93C] animate-pulse" : "bg-zinc-500"
            }`}
          />
          {videoEnabled ? "REC · 4K UHD" : "STILL MODE · STANDBY"}
        </div>
       
      </div>

      {/* Foreground Editorial Content */}
      <div className="relative z-20 mx-auto w-full max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl"
        >
          {/* Studio Role Tag */}
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#141414]/70 px-4 py-1.5 backdrop-blur-md">
            <Film className="h-3.5 w-3.5 text-[#E5A93C]" />
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#F5F5F5]">
              Sunesis Media · Photography · Video Production · Editing
            </span>
          </div>

          {/* Primary Headline */}
          <h1 className="font-display text-4xl font-bold leading-[1.03] tracking-tight text-[#F5F5F5] sm:text-6xl lg:text-7xl">
            We Tell Stories
            <span className="block text-[#E5A93C]">That People Remember.</span>
          </h1>

          {/* Subtitle from Client Document */}
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#D4D4D8] sm:text-lg">
            {SITE_CONFIG.heroSubtitle}
          </p>

          {/* Actions */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onWatchReel}
              className="group inline-flex items-center gap-3 rounded-full bg-[#E5A93C] px-7 py-4 text-xs font-bold uppercase tracking-[0.16em] text-[#0A0A0A] transition-all duration-300 hover:bg-[#f0ba55] hover:shadow-[0_0_32px_rgba(229,169,60,0.4)] cursor-pointer"
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0A0A0A]/15 transition-transform duration-300 group-hover:scale-110">
                <Play className="h-3 w-3 fill-current ml-0.5" />
              </span>
              Watch Full Reel
            </button>

            <a
              href="#work"
              className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/[0.04] px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#F5F5F5] backdrop-blur-md transition-all duration-300 hover:border-[#E5A93C] hover:bg-[#E5A93C]/10"
            >
              View Portfolio
              <ArrowDown className="h-3.5 w-3.5 text-[#E5A93C]" />
            </a>
          </div>
        </motion.div>

        {/* Bottom Metadata Strip + Background Video Toggle Controls */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#A1A1AA]">
            {SITE_CONFIG.promise}
          </p>

          {/* Video On/Off & Sound Toggle Controls */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              role="switch"
              aria-checked={videoEnabled}
              onClick={() => setVideoEnabled((prev) => !prev)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.15em] backdrop-blur-md transition-all cursor-pointer ${
                videoEnabled
                  ? "border-[#E5A93C]/50 bg-[#E5A93C]/15 text-[#F5F5F5]"
                  : "border-white/15 bg-[#141414]/80 text-[#A1A1AA] hover:text-[#F5F5F5]"
              }`}
            >
              {videoEnabled ? (
                <Video className="h-3.5 w-3.5 text-[#E5A93C]" />
              ) : (
                <VideoOff className="h-3.5 w-3.5 text-[#A1A1AA]" />
              )}
              <span>BG Video: {videoEnabled ? "ON" : "OFF"}</span>
            </button>

            {videoEnabled && (
              <button
                type="button"
                onClick={() => setIsMuted((prev) => !prev)}
                aria-label={isMuted ? "Unmute background video" : "Mute background video"}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#141414]/80 px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.15em] text-[#A1A1AA] backdrop-blur-md transition-colors hover:border-[#E5A93C]/50 hover:text-[#F5F5F5] cursor-pointer"
              >
                {isMuted ? (
                  <VolumeX className="h-3.5 w-3.5" />
                ) : (
                  <Volume2 className="h-3.5 w-3.5 text-[#E5A93C]" />
                )}
                <span className="hidden sm:inline">
                  {isMuted ? "Muted" : "Sound On"}
                </span>
              </button>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
