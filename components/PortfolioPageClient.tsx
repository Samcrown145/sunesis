"use client";

import { useState } from "react";
import {
  PHOTO_PORTFOLIO,
  VIDEO_PORTFOLIO,
  type VideoItem,
} from "@/data/sunesis-content";
import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { PortfolioSection } from "./PortfolioSection";
import { ServicesSection } from "./ServicesSection";
import { AboutSection } from "./AboutSection";
import { FaqSection } from "./FaqSection";
import { ContactSection } from "./ContactSection";
import { Footer } from "./Footer";
import { VideoModal } from "./VideoModal";
import { LightboxModal } from "./LightboxModal";

export function PortfolioPageClient() {
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);

  const openDefaultShowreel = () => {
    setActiveVideo(VIDEO_PORTFOLIO[0]);
  };

  return (
    <div className="relative min-h-screen bg-[#FAF8F5] text-[#121212] dark:bg-[#0A0A0A] dark:text-[#F5F5F5] transition-colors duration-300">
      <Navbar onOpenShowreel={openDefaultShowreel} />

      <main>
        <Hero onWatchReel={openDefaultShowreel} />
        <PortfolioSection
          onSelectVideo={(video) => setActiveVideo(video)}
          onSelectPhotoIndex={(index) => setActivePhotoIndex(index)}
        />
        <ServicesSection />
        <AboutSection />
        <FaqSection />
        <ContactSection />
      </main>

      <Footer />

      <VideoModal
        video={activeVideo}
        playlist={VIDEO_PORTFOLIO}
        onSelectVideo={(video) => setActiveVideo(video)}
        onClose={() => setActiveVideo(null)}
      />

      <LightboxModal
        photos={PHOTO_PORTFOLIO}
        activeIndex={activePhotoIndex}
        onChangeIndex={(idx) => setActivePhotoIndex(idx)}
        onClose={() => setActivePhotoIndex(null)}
      />
    </div>
  );
}
