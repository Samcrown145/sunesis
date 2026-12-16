"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { SITE_CONFIG } from "@/data/sunesis-content";
import { ThemeToggle } from "./ThemeToggle";

const NAV_LINKS = [
  { label: "Work", href: "#work", caption: "Films & Photography" },
  { label: "Showreel", href: "#showreel", caption: "Watch 4K Reels" },
  { label: "Services", href: "#services", caption: "Photo, Video, Edit & Subtitles" },
  { label: "About", href: "#about", caption: "Who We Are" },
  { label: "Contact", href: "#contact", caption: "Free Consultation" },
];

interface NavbarProps {
  onOpenShowreel: () => void;
}

export function Navbar({ onOpenShowreel }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled || mobileOpen
            ? "bg-[#FAF8F5]/92 dark:bg-[#0A0A0A]/92 backdrop-blur-xl border-b border-black/[0.08] dark:border-white/[0.08] py-3"
            : "bg-gradient-to-b from-[#0A0A0A]/85 via-[#0A0A0A]/40 to-transparent py-5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
          {/* Brand Logo */}
          <a
            href="#top"
            onClick={() => setMobileOpen(false)}
            className="group relative flex items-center gap-3 focus:outline-none"
            aria-label="Sunesis Media Home"
          >
            <div className="relative h-10 w-32 sm:h-11 sm:w-36 overflow-hidden">
              <Image
                src="/images/sunesis-logo.png"
                alt="Sunesis Media Logo"
                fill
                priority
                sizes="150px"
                className={`object-contain object-left transition-all duration-200 group-hover:opacity-90 ${
                  scrolled || mobileOpen
                    ? "invert mix-blend-multiply dark:invert-0 dark:mix-blend-screen"
                    : "mix-blend-screen"
                }`}
              />
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Primary">
            {NAV_LINKS.map((link) => {
              const linkClass = scrolled
                ? "text-sm font-medium text-[#52525B] hover:text-[#121212] dark:text-[#A1A1AA] dark:hover:text-[#F5F5F5] transition-colors"
                : "text-sm font-medium text-white/80 hover:text-white transition-colors";

              return link.label === "Showreel" ? (
                <button
                  key={link.label}
                  type="button"
                  onClick={onOpenShowreel}
                  className={`${linkClass} cursor-pointer`}
                >
                  {link.label}
                </button>
              ) : (
                <a
                  key={link.label}
                  href={link.href}
                  className={linkClass}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Desktop CTA, Theme Switcher & Animated Mobile Hamburger Button */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <ThemeToggle overHero={!scrolled && !mobileOpen} />

            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#E5A93C] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#0A0A0A] transition-all duration-200 hover:bg-[#f0ba55] hover:shadow-[0_0_24px_rgba(229,169,60,0.35)]"
            >
              Book a Shoot
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className={`relative inline-flex md:hidden h-10 w-10 items-center justify-center rounded-full border transition-all duration-300 cursor-pointer ${
                mobileOpen
                  ? "border-[#E5A93C] bg-[#E5A93C]/15"
                  : scrolled
                  ? "border-black/15 bg-black/[0.04] hover:border-[#B47814] dark:border-white/15 dark:bg-[#141414]/85 dark:hover:border-[#E5A93C]/60"
                  : "border-white/20 bg-black/45 hover:border-[#E5A93C]/60"
              }`}
            >
              <span className="sr-only">Menu</span>
              <div className="flex h-4 w-5 flex-col items-end justify-between">
                <span
                  className={`block h-[1.5px] rounded-full transition-all duration-300 origin-center ${
                    mobileOpen
                      ? "w-5 translate-y-[7px] rotate-45 bg-[#E5A93C]"
                      : scrolled
                      ? "w-5 bg-[#121212] dark:bg-[#F5F5F5]"
                      : "w-5 bg-[#F5F5F5]"
                  }`}
                />
                <span
                  className={`block h-[1.5px] rounded-full bg-[#E5A93C] transition-all duration-200 ${
                    mobileOpen ? "w-0 opacity-0" : "w-3.5 opacity-100"
                  }`}
                />
                <span
                  className={`block h-[1.5px] rounded-full transition-all duration-300 origin-center ${
                    mobileOpen
                      ? "w-5 -translate-y-[7px] -rotate-45 bg-[#E5A93C]"
                      : scrolled
                      ? "w-5 bg-[#121212] dark:bg-[#F5F5F5]"
                      : "w-5 bg-[#F5F5F5]"
                  }`}
                />
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* Sleek Top-Down Cinema Dropdown Sheet (Mobile) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 z-40 md:hidden bg-black/75 backdrop-blur-md pt-[68px] px-4"
          >
            <motion.div
              initial={{ opacity: 0, y: -18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -14, scale: 0.98 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="mx-auto mt-3 max-w-md overflow-hidden rounded-2xl border border-black/10 bg-[#FAF8F5]/98 shadow-[0_24px_80px_rgba(0,0,0,0.28)] dark:border-white/12 dark:bg-[#111111]/95 dark:shadow-[0_24px_80px_rgba(0,0,0,0.85)] backdrop-blur-xl"
            >
              {/* Viewfinder Accent Top Bar */}
              <div className="flex items-center justify-between border-b border-black/[0.08] dark:border-white/[0.07] px-5 py-3">
                <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#B47814] dark:text-[#E5A93C]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#E5A93C]" />
                  STUDIO NAVIGATION
                </span>
                <span className="font-mono text-[10px] text-[#71717A]">
                  SUNESIS MEDIA
                </span>
              </div>

              {/* Staggered Links */}
              <nav className="divide-y divide-black/[0.06] dark:divide-white/[0.06] px-2 py-2" aria-label="Mobile Navigation">
                {NAV_LINKS.map((link, idx) => {
                  const content = (
                    <div className="flex w-full items-center justify-between rounded-xl px-4 py-3.5 transition-colors hover:bg-black/[0.04] dark:hover:bg-white/[0.04] active:bg-[#E5A93C]/10">
                      <div className="flex items-baseline gap-3.5">
                        <span className="font-mono text-[11px] text-[#B47814] dark:text-[#E5A93C]">
                          0{idx + 1}
                        </span>
                        <div>
                          <div className="font-display text-lg font-bold text-[#121212] dark:text-[#F5F5F5]">
                            {link.label}
                          </div>
                          <div className="font-mono text-[10px] text-[#71717A]">
                            {link.caption}
                          </div>
                        </div>
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-[#52525B] dark:text-[#A1A1AA]" />
                    </div>
                  );

                  return (
                    <motion.div
                      key={link.label}
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.04 * idx, duration: 0.22 }}
                    >
                      {link.label === "Showreel" ? (
                        <button
                          type="button"
                          onClick={() => {
                            setMobileOpen(false);
                            onOpenShowreel();
                          }}
                          className="w-full text-left cursor-pointer"
                        >
                          {content}
                        </button>
                      ) : (
                        <a
                          href={link.href}
                          onClick={() => setMobileOpen(false)}
                          className="block"
                        >
                          {content}
                        </a>
                      )}
                    </motion.div>
                  );
                })}
              </nav>

              {/* Footer Actions inside Dropdown */}
              <div className="border-t border-black/[0.08] bg-[#F3EFE8] dark:border-white/[0.08] dark:bg-[#0B0B0B] p-4 space-y-3">
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-[#E5A93C] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-[#0A0A0A] shadow-[0_0_24px_rgba(229,169,60,0.28)]"
                >
                  Book a Shoot
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <div className="grid grid-cols-3 gap-2">
                  {SITE_CONFIG.externalLinks.map((ext) => (
                    <a
                      key={ext.name}
                      href={ext.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-center gap-1.5 rounded-xl border border-black/10 bg-white px-3 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-[#52525B] hover:border-[#B47814] hover:text-[#121212] dark:border-white/10 dark:bg-[#141414] dark:text-[#A1A1AA] dark:hover:border-[#E5A93C]/50 dark:hover:text-[#F5F5F5]"
                    >
                      <span>{ext.name.split(" ")[0]}</span>
                      <ExternalLink className="h-3 w-3 text-[#B47814] dark:text-[#E5A93C]" />
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
