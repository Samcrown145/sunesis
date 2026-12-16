"use client";

import { motion } from "framer-motion";
import {
  Camera,
  Video,
  Scissors,
  Captions,
  CheckCircle2,
  Globe2,
  ArrowRight,
} from "lucide-react";
import { SERVICE_PILLARS, WHY_CHOOSE_US } from "@/data/sunesis-content";

const PILLAR_ICONS = {
  photography: Camera,
  "video-production": Video,
  "video-editing": Scissors,
  subtitling: Captions,
} as const;

export function ServicesSection() {
  const editingPillar = SERVICE_PILLARS.find((p) => p.id === "video-editing");
  const subtitlingPillar = SERVICE_PILLARS.find((p) => p.id === "subtitling");

  return (
    <section
      id="services"
      className="relative border-t border-black/[0.07] bg-[#F3EFE8] dark:border-white/[0.06] dark:bg-[#0C0C0C] py-24 sm:py-32 transition-colors duration-300"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#B47814] dark:text-[#E5A93C]">
            OUR CRAFT &amp; CAPABILITIES
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#121212] dark:text-[#F5F5F5] sm:text-5xl">
            End-to-End Production, Built For Impact
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
            From studio portraits and live events to 4K brand films, scroll-stopping social edits, and multilingual captions — every discipline works seamlessly under one roof.
          </p>
        </div>

        {/* 4 Service Pillars Grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {SERVICE_PILLARS.map((pillar, idx) => {
            const Icon =
              PILLAR_ICONS[pillar.id as keyof typeof PILLAR_ICONS] ?? Camera;

            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="group relative flex flex-col justify-between rounded-2xl border border-black/[0.08] bg-white shadow-sm dark:border-white/[0.08] dark:bg-[#141414] dark:shadow-none p-7 sm:p-8 transition-colors duration-300 hover:border-[#B47814]/50 dark:hover:border-[#E5A93C]/45"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#E5A93C]/35 bg-[#E5A93C]/12 text-[#B47814] dark:border-[#E5A93C]/25 dark:bg-[#E5A93C]/10 dark:text-[#E5A93C]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-sm text-[#52525B] dark:text-[#A1A1AA]">
                      /{pillar.number}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-bold text-[#121212] dark:text-[#F5F5F5]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 font-mono text-xs uppercase tracking-[0.14em] text-[#B47814] dark:text-[#E5A93C]">
                    {pillar.tagline}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                    {pillar.summary}
                  </p>

                  {/* Sub-service breakdown */}
                  <ul className="mt-6 space-y-4 border-t border-black/[0.07] dark:border-white/[0.07] pt-6">
                    {pillar.highlights.map((item) => (
                      <li key={item.name} className="flex items-start gap-3">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#B47814] dark:text-[#E5A93C]" />
                        <div>
                          <div className="text-sm font-semibold text-[#121212] dark:text-[#F5F5F5]">
                            {item.name}
                          </div>
                          <p className="mt-0.5 text-xs leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                            {item.detail}
                          </p>
                          {item.perfectFor && (
                            <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#B47814] dark:text-[#E5A93C]/85">
                              Perfect for: {item.perfectFor}
                            </p>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 pt-4 border-t border-black/[0.07] dark:border-white/[0.06]">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#121212] hover:text-[#B47814] dark:text-[#F5F5F5] dark:hover:text-[#E5A93C] transition-colors"
                  >
                    Inquire About {pillar.title.split(" ")[0]}
                    <ArrowRight className="h-3.5 w-3.5 text-[#B47814] dark:text-[#E5A93C]" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* EDITING WORKFLOW & MULTILINGUAL SUBTITLING CALLOUT */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* How Our Editing Works */}
          {editingPillar?.workflow && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="rounded-2xl border border-black/[0.08] bg-white shadow-sm dark:border-white/[0.08] dark:bg-[#141414] dark:shadow-none p-7 sm:p-8 lg:col-span-7"
            >
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#B47814] dark:text-[#E5A93C]">
                REMOTE POST-PRODUCTION WORKFLOW
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-[#121212] dark:text-[#F5F5F5]">
                {editingPillar.workflow.title}
              </h3>

              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {editingPillar.workflow.steps.map((s) => (
                  <div
                    key={s.step}
                    className="rounded-xl border border-black/[0.07] bg-[#FAF8F5] dark:border-white/[0.07] dark:bg-[#0E0E0E] p-4"
                  >
                    <span className="font-mono text-xs font-semibold text-[#B47814] dark:text-[#E5A93C]">
                      STEP {s.step}
                    </span>
                    <div className="mt-2 font-display text-base font-bold text-[#121212] dark:text-[#F5F5F5]">
                      {s.label}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                      {s.detail}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* 85% Mute Stat + Multilingual Subtitling */}
          {subtitlingPillar?.callout && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex flex-col justify-between rounded-2xl border border-[#E5A93C]/35 bg-gradient-to-br from-[#FBF3E2] to-white dark:border-[#E5A93C]/25 dark:from-[#17140E] dark:to-[#141414] p-7 sm:p-8 lg:col-span-5"
            >
              <div>
                <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#B47814] dark:text-[#E5A93C]">
                  <Globe2 className="h-4 w-4" />
                  Why Subtitling Matters
                </div>
                <div className="mt-4 flex items-baseline gap-3">
                  <span className="font-display text-5xl font-extrabold text-[#B47814] dark:text-[#E5A93C]">
                    {subtitlingPillar.callout.stat}
                  </span>
                  <span className="text-sm font-medium text-[#121212] dark:text-[#F5F5F5]">
                    watched on mute
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                  {subtitlingPillar.callout.label}
                </p>
              </div>

              {subtitlingPillar.callout.languages && (
                <div className="mt-6 flex flex-wrap gap-2">
                  {subtitlingPillar.callout.languages.map((lang) => (
                    <span
                      key={lang}
                      className="rounded-full border border-black/10 bg-white/90 px-3 py-1 font-mono text-[11px] text-[#121212] dark:border-white/10 dark:bg-[#0A0A0A]/80 dark:text-[#F5F5F5]"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </div>

        {/* WHY CHOOSE SUNESIS MEDIA */}
        <div className="mt-16 border-t border-black/[0.08] dark:border-white/[0.08] pt-14">
          <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#B47814] dark:text-[#E5A93C]">
                WHY CHOOSE SUNESIS MEDIA
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold text-[#121212] dark:text-[#F5F5F5] sm:text-3xl">
                Built on Precision, Speed &amp; Storytelling
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {WHY_CHOOSE_US.map((item, idx) => (
              <div
                key={item.title}
                className="rounded-xl border border-black/[0.08] bg-white shadow-xs dark:border-white/[0.07] dark:bg-[#141414] dark:shadow-none p-5"
              >
                <span className="font-mono text-[11px] text-[#B47814] dark:text-[#E5A93C]">
                  0{idx + 1}
                </span>
                <h4 className="mt-2 font-display text-base font-bold text-[#121212] dark:text-[#F5F5F5]">
                  {item.title}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
