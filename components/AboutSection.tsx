"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ABOUT_CONTENT } from "@/data/sunesis-content";
import { ViewfinderBrackets } from "./ViewfinderBrackets";

export function AboutSection() {
  return (
    <section
      id="about"
      className="relative border-t border-black/[0.07] bg-[#FAF8F5] dark:border-white/[0.06] dark:bg-[#0A0A0A] py-24 sm:py-32 transition-colors duration-300"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Framed Portrait */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-5"
          >
            <div className="group relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-black/10 bg-[#ECE7DE] dark:border-white/10 dark:bg-[#141414]">
              <Image
                src={ABOUT_CONTENT.portraitSrc}
                alt={ABOUT_CONTENT.portraitAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <ViewfinderBrackets alwaysVisible />

              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/85 via-transparent to-transparent" />

              <div className="absolute bottom-5 left-5 right-5 z-20 flex items-center justify-between rounded-xl border border-white/10 bg-black/70 px-4 py-3 backdrop-blur-md">
                <div>
                  <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#E5A93C]">
                    SUNESIS MEDIA STUDIO
                  </div>
                  <div className="text-xs font-medium text-[#F5F5F5]">
                    Photographers · Filmmakers · Editors
                  </div>
                </div>
                <span className="h-2.5 w-2.5 rounded-full bg-[#E5A93C]" />
              </div>
            </div>
          </motion.div>

          {/* Story, Promise & Stats */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-7"
          >
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#B47814] dark:text-[#E5A93C]">
              {ABOUT_CONTENT.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-[#121212] dark:text-[#F5F5F5] sm:text-5xl">
              {ABOUT_CONTENT.headline}
            </h2>

            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
              {ABOUT_CONTENT.paragraphs.map((text, i) => (
                <p key={i}>{text}</p>
              ))}
            </div>

            {/* Our Promise Quote */}
            <div className="mt-8 rounded-xl border-l-2 border-[#E5A93C] bg-white shadow-xs dark:bg-[#141414] dark:shadow-none px-6 py-5">
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#B47814] dark:text-[#E5A93C]">
                OUR PROMISE
              </div>
              <p className="mt-1.5 font-display text-xl font-bold text-[#121212] dark:text-[#F5F5F5]">
                {ABOUT_CONTENT.promise}
              </p>
            </div>

            {/* Key Metrics */}
            <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
              {ABOUT_CONTENT.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-black/[0.08] bg-white shadow-xs dark:border-white/[0.08] dark:bg-[#141414] dark:shadow-none p-4"
                >
                  <div className="font-display text-2xl font-extrabold text-[#B47814] dark:text-[#E5A93C] sm:text-3xl">
                    {stat.value}
                  </div>
                  <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#52525B] dark:text-[#A1A1AA]">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
