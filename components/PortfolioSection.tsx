"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Play,
  Maximize2,
  ArrowUpRight,
  Camera,
  Film,
  Sparkles,
} from "lucide-react";
import {
  PHOTO_PORTFOLIO,
  VIDEO_PORTFOLIO,
  SITE_CONFIG,
  type VideoItem,
} from "@/data/sunesis-content";
import { ViewfinderBrackets } from "./ViewfinderBrackets";

type FilterTab = "All" | "Photography" | "Video Editing";

const FILTER_TABS: FilterTab[] = ["All", "Video Editing", "Photography"];

interface VideoCardProps {
  video: VideoItem;
  idx: number;
  onSelect: (video: VideoItem) => void;
}

function VideoCard({ video, idx, onSelect }: VideoCardProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const handleMouseEnter = () => {
    const el = videoRef.current;
    if (!el) return;
    el.play()
      .then(() => setIsPlaying(true))
      .catch(() => {
        // Ignore autoplay interruption
      });
  };

  const handleMouseLeave = () => {
    const el = videoRef.current;
    if (!el) return;
    el.pause();
    setIsPlaying(false);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: idx * 0.08 }}
      onClick={() => onSelect(video)}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="group relative cursor-pointer overflow-hidden rounded-2xl border border-black/[0.08] bg-white shadow-sm dark:border-white/[0.08] dark:bg-[#141414] dark:shadow-none transition-colors duration-300 hover:border-[#B47814]/60 dark:hover:border-[#E5A93C]/50"
    >
      <div className="relative aspect-video w-full overflow-hidden bg-black">
        <Image
          src={video.poster}
          alt={video.title}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className={`object-cover ${
            video.posterFocalClass ?? "object-center"
          } transition-all duration-700 ease-out group-hover:scale-105 brightness-[0.78] group-hover:brightness-[0.65] ${
            isPlaying ? "opacity-0" : "opacity-100"
          }`}
        />

        {/* Hover Live Video Preview (muted) */}
        <video
          ref={videoRef}
          src={video.src}
          muted
          loop
          playsInline
          preload="metadata"
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
            isPlaying ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
        />

        <ViewfinderBrackets />

        {/* Top Badges */}
        <div className="absolute top-4 left-4 right-4 z-20 flex items-center justify-between">
          <span className="rounded-full border border-white/15 bg-black/65 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#F5F5F5] backdrop-blur-md">
            {video.category}
          </span>
          <span className="rounded-full bg-[#E5A93C]/90 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#0A0A0A]">
            {isPlaying ? "PREVIEWING" : video.duration}
          </span>
        </div>

        {/* Center Play Trigger */}
        <div className="absolute inset-0 z-20 flex items-center justify-center">
          <div
            className={`flex h-16 w-16 items-center justify-center rounded-full border border-white/25 bg-black/55 text-[#F5F5F5] backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:border-[#E5A93C] group-hover:bg-[#E5A93C] group-hover:text-[#0A0A0A] ${
              isPlaying ? "opacity-80 scale-95" : "opacity-100"
            }`}
          >
            <Play className="h-6 w-6 fill-current ml-1" />
          </div>
        </div>

        {/* Bottom Gradient */}
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/60 via-black/20 to-transparent dark:from-[#141414] dark:via-[#141414]/40 dark:to-transparent" />
      </div>

      {/* Card Metadata */}
      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="font-display text-xl font-bold text-[#121212] dark:text-[#F5F5F5] group-hover:text-[#B47814] dark:group-hover:text-[#E5A93C] transition-colors">
              {video.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
              {video.description}
            </p>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-black/[0.07] dark:border-white/[0.06] pt-4 font-mono text-[11px] text-[#52525B] dark:text-[#A1A1AA]">
          <span>
            {video.resolution} · {video.fps}
          </span>
          <span className="text-[#B47814] dark:text-[#E5A93C] group-hover:translate-x-1 transition-transform">
            PLAY FILM →
          </span>
        </div>
      </div>
    </motion.article>
  );
}

interface PortfolioSectionProps {
  onSelectVideo: (video: VideoItem) => void;
  onSelectPhotoIndex: (index: number) => void;
}

export function PortfolioSection({
  onSelectVideo,
  onSelectPhotoIndex,
}: PortfolioSectionProps) {
  const [activeTab, setActiveTab] = useState<FilterTab>("All");

  const showVideos = activeTab === "All" || activeTab === "Video Editing";
  const showPhotos = activeTab === "All" || activeTab === "Photography";

  return (
    <section
      id="work"
      className="relative border-t border-black/[0.07] bg-[#FAF8F5] dark:border-white/[0.06] dark:bg-[#0A0A0A] py-24 sm:py-32 transition-colors duration-300"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Header + Filter Tabs */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#B47814] dark:text-[#E5A93C]">
              SELECTED WORKS · ARCHIVE 2025–2026
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#121212] dark:text-[#F5F5F5] sm:text-5xl">
              Visuals That Connect &amp; Convert
            </h2>
          </div>

          {/* Animated Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter portfolio by category"
            className="inline-flex w-fit items-center gap-1 rounded-full border border-black/10 bg-white shadow-xs dark:border-white/10 dark:bg-[#141414] dark:shadow-none p-1.5"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`relative rounded-full px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                    isActive
                      ? "text-[#0A0A0A]"
                      : "text-[#52525B] hover:text-[#121212] dark:text-[#A1A1AA] dark:hover:text-[#F5F5F5]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="portfolioFilterPill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-[#E5A93C]"
                    />
                  )}
                  <span className="relative z-10">{tab}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* VIDEO PRODUCTION & EDITING SHOWCASE */}
        {showVideos && (
          <div className="mt-14" id="showreel">
            <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Film className="h-4 w-4 text-[#B47814] dark:text-[#E5A93C]" />
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#121212] dark:text-[#F5F5F5]">
                  Featured Films &amp; Video Edits
                </span>
              </div>
              <span className="font-mono text-xs text-[#52525B] dark:text-[#A1A1AA]">
                0{VIDEO_PORTFOLIO.length} REELS
              </span>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {VIDEO_PORTFOLIO.map((video, idx) => (
                <VideoCard
                  key={video.id}
                  video={video}
                  idx={idx}
                  onSelect={onSelectVideo}
                />
              ))}
            </div>
          </div>
        )}

        {/* PHOTOGRAPHY BENTO / MASONRY GALLERY */}
        {showPhotos && (
          <div className={showVideos ? "mt-20" : "mt-14"}>
            <div className="mb-6 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Camera className="h-4 w-4 text-[#B47814] dark:text-[#E5A93C]" />
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#121212] dark:text-[#F5F5F5]">
                  Photography Frames
                </span>
              </div>
              <span className="font-mono text-xs text-[#52525B] dark:text-[#A1A1AA]">
                CLICK ANY FRAME TO EXPAND
              </span>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12 auto-rows-[260px] sm:auto-rows-[280px]">
              {PHOTO_PORTFOLIO.map((photo, idx) => {
                const pattern = idx % 6;
                const spanClasses =
                  pattern === 0
                    ? "lg:col-span-5 lg:row-span-2"
                    : pattern === 1
                    ? "lg:col-span-7 lg:row-span-1"
                    : pattern === 2
                    ? "lg:col-span-4 lg:row-span-2"
                    : pattern === 3
                    ? "lg:col-span-3 lg:row-span-1"
                    : pattern === 4
                    ? "lg:col-span-5 lg:row-span-1"
                    : "lg:col-span-3 lg:row-span-1";

                return (
                  <motion.button
                    key={photo.id}
                    type="button"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.5, delay: (idx % 6) * 0.06 }}
                    onClick={() => onSelectPhotoIndex(idx)}
                    className={`group relative overflow-hidden rounded-2xl border border-black/[0.08] bg-[#ECE7DE] dark:border-white/[0.08] dark:bg-[#141414] text-left cursor-pointer ${spanClasses}`}
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 40vw"
                      className={`object-cover ${
                        photo.focalClass ?? "object-center"
                      } transition-transform duration-700 ease-out group-hover:scale-105`}
                    />

                    <ViewfinderBrackets />

                    {/* Hover Overlay */}
                    <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95" />

                    <div className="absolute top-4 right-4 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/55 text-[#F5F5F5] opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100">
                      <Maximize2 className="h-4 w-4" />
                    </div>

                    <div className="absolute inset-x-0 bottom-0 z-20 p-5">
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#E5A93C]">
                        {photo.category} · {photo.meta.lens}
                      </span>
                      <h3 className="mt-1 font-display text-lg font-bold text-[#F5F5F5]">
                        {photo.title}
                      </h3>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        )}

        {/* DEDICATED EXPLORE FULL ARCHIVE BAR */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="mt-16 overflow-hidden rounded-2xl border border-[#E5A93C]/35 bg-gradient-to-r from-[#FFFDF9] via-[#FBF3E2] to-[#FFFDF9] dark:border-[#E5A93C]/25 dark:from-[#141414] dark:via-[#171510] dark:to-[#141414] p-6 sm:p-8"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.22em] text-[#B47814] dark:text-[#E5A93C]">
                <Sparkles className="h-3.5 w-3.5" />
                Explore Full Archive
              </div>
              <h3 className="mt-2 font-display text-2xl font-bold text-[#121212] dark:text-[#F5F5F5]">
                Want to see more photography galleries &amp; daily reels?
              </h3>
              <p className="mt-1.5 text-sm text-[#52525B] dark:text-[#A1A1AA]">
                Browse our complete high-resolution Pixieset photo library and follow our latest edits on Instagram.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              {SITE_CONFIG.externalLinks.map((platform) => (
                <a
                  key={platform.name}
                  href={platform.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 rounded-xl border border-black/10 bg-white/90 px-5 py-3.5 transition-all duration-200 hover:border-[#B47814] hover:bg-[#E5A93C]/10 dark:border-white/12 dark:bg-[#0A0A0A]/80 dark:hover:border-[#E5A93C] dark:hover:bg-[#E5A93C]/10"
                >
                  <div>
                    <div className="text-sm font-semibold text-[#121212] dark:text-[#F5F5F5] group-hover:text-[#B47814] dark:group-hover:text-[#E5A93C] transition-colors">
                      {platform.name}
                    </div>
                    <div className="font-mono text-[11px] text-[#52525B] dark:text-[#A1A1AA]">
                      {platform.handle}
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#B47814] dark:text-[#E5A93C] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
