"use client";

import { useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Camera } from "lucide-react";
import type { PhotoItem } from "@/data/sunesis-content";

interface LightboxModalProps {
  photos: PhotoItem[];
  activeIndex: number | null;
  onChangeIndex: (index: number) => void;
  onClose: () => void;
}

export function LightboxModal({
  photos,
  activeIndex,
  onChangeIndex,
  onClose,
}: LightboxModalProps) {
  const activePhoto = activeIndex !== null ? photos[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") {
        onChangeIndex((activeIndex + 1) % photos.length);
      }
      if (e.key === "ArrowLeft") {
        onChangeIndex((activeIndex - 1 + photos.length) % photos.length);
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [activeIndex, photos.length, onChangeIndex, onClose]);

  return (
    <AnimatePresence>
      {activePhoto && activeIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/95 p-4 sm:p-8 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
        >
          {/* Close Button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close lightbox"
            className="absolute top-5 right-5 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#141414]/90 text-[#F5F5F5] hover:border-[#E5A93C] hover:text-[#E5A93C] transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Prev / Next Controls */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onChangeIndex((activeIndex - 1 + photos.length) % photos.length);
            }}
            aria-label="Previous photo"
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#141414]/80 text-[#F5F5F5] hover:border-[#E5A93C] hover:text-[#E5A93C] transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onChangeIndex((activeIndex + 1) % photos.length);
            }}
            aria-label="Next photo"
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#141414]/80 text-[#F5F5F5] hover:border-[#E5A93C] hover:text-[#E5A93C] transition-colors cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Framed Image */}
          <motion.div
            key={activePhoto.id}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[82vh] w-full max-w-5xl flex-col items-center"
          >
            <div className="relative h-[68vh] w-full overflow-hidden rounded-xl border border-white/10 bg-[#0D0D0D]">
              <Image
                src={activePhoto.src}
                alt={activePhoto.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 1024px"
                className="object-contain"
                priority
              />
            </div>

            <div className="mt-4 flex w-full flex-col gap-2 sm:flex-row sm:items-center sm:justify-between px-1">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E5A93C]">
                  {activePhoto.category} · {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(photos.length).padStart(2, "0")}
                </span>
                <h3 className="font-display text-lg font-bold text-[#F5F5F5]">
                  {activePhoto.title}
                </h3>
              </div>

              <div className="flex items-center gap-3 font-mono text-xs text-[#A1A1AA]">
                <Camera className="h-3.5 w-3.5 text-[#E5A93C]" />
                <span>{activePhoto.meta.camera}</span>
                <span className="text-white/25">·</span>
                <span>{activePhoto.meta.lens}</span>
                <span className="text-white/25">·</span>
                <span>{activePhoto.meta.year}</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
