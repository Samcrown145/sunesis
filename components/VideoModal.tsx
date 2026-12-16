"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Film } from "lucide-react";
import type { VideoItem } from "@/data/sunesis-content";

interface VideoModalProps {
  video: VideoItem | null;
  playlist: VideoItem[];
  onSelectVideo: (video: VideoItem) => void;
  onClose: () => void;
}

export function VideoModal({
  video,
  playlist,
  onSelectVideo,
  onClose,
}: VideoModalProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (!video || !videoRef.current) return;
    videoRef.current.play().catch(() => {
      // Browser may block unmuted autoplay; native controls remain available
    });
  }, [video]);

  useEffect(() => {
    if (!video) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [video, onClose]);

  return (
    <AnimatePresence>
      {video && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 sm:p-6 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={`Playing ${video.title}`}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl overflow-hidden rounded-2xl border border-white/10 bg-[#111111] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#E5A93C]">
                  <Film className="h-3.5 w-3.5" />
                  <span>{video.category}</span>
                  <span className="text-white/30">·</span>
                  <span className="text-[#A1A1AA]">{video.resolution}</span>
                </div>
                <h3 className="mt-1 truncate font-display text-lg sm:text-xl font-bold text-[#F5F5F5]">
                  {video.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close video player"
                className="ml-4 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#F5F5F5] transition-colors hover:border-[#E5A93C] hover:text-[#E5A93C] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Video Player */}
            <div className="relative aspect-video w-full bg-black">
              <video
                ref={videoRef}
                key={video.id}
                src={video.src}
                poster={video.poster}
                controls
                autoPlay
                playsInline
                preload="auto"
                className="h-full w-full object-contain"
              />
            </div>

            {/* Description & Quick Reel Switcher */}
            <div className="border-t border-white/10 px-5 py-4">
              <p className="text-sm text-[#A1A1AA]">{video.description}</p>

              {playlist.length > 1 && (
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span className="mr-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#A1A1AA]">
                    Switch Reel:
                  </span>
                  {playlist.map((item) => {
                    const active = item.id === video.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => onSelectVideo(item)}
                        className={`rounded-full px-3.5 py-1.5 font-mono text-[11px] transition-all cursor-pointer ${
                          active
                            ? "bg-[#E5A93C] text-[#0A0A0A] font-semibold"
                            : "border border-white/10 bg-[#1A1A1A] text-[#A1A1AA] hover:border-white/25 hover:text-[#F5F5F5]"
                        }`}
                      >
                        {item.title.split("—")[0].trim()}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
