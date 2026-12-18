"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  MessageCircle,
  Mail,
  ExternalLink,
  Send,
  CheckCircle2,
  MapPin,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/sunesis-content";

const SERVICE_OPTIONS = [
  "Portrait / Product / Event / Fitness Photography",
  "Full 4K Video Production",
  "Video Editing & Color Grading",
  "Subtitling & Multilingual Captioning",
  "Full Brand Campaign (Photo + Video)",
];

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const whatsappDirectUrl = `https://wa.me/${
    SITE_CONFIG.whatsappNumber
  }?text=${encodeURIComponent(SITE_CONFIG.whatsappPrefill)}`;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const formWhatsappUrl = `https://wa.me/${
    SITE_CONFIG.whatsappNumber
  }?text=${encodeURIComponent(
    `Hello Sunesis Media! My name is ${name || "a client"} (${
      email || "no email"
    }). I'm interested in: ${service}. Project details: ${
      message || "Let's discuss!"
    }`
  )}`;

  return (
    <section
      id="contact"
      className="relative border-t border-black/[0.07] bg-[#F3EFE8] dark:border-white/[0.06] dark:bg-[#0C0C0C] py-24 sm:py-32 transition-colors duration-300"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left CTA & Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-5 flex flex-col justify-between"
          >
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.24em] text-[#B47814] dark:text-[#E5A93C]">
                BOOK A FREE CONSULTATION
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-[#121212] dark:text-[#F5F5F5] sm:text-5xl">
                {SITE_CONFIG.ctaHeadline}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                {SITE_CONFIG.ctaSubtext} Whether you need a studio shoot, event coverage, or remote post-production editing, let&apos;s bring your story to life.
              </p>

              {/* Direct WhatsApp Button */}
              <div className="mt-8">
                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-3 rounded-full bg-[#E5A93C] px-8 py-4 text-xs font-bold uppercase tracking-[0.16em] text-[#0A0A0A] transition-all duration-300 hover:bg-[#f0ba55] hover:shadow-[0_0_32px_rgba(229,169,60,0.4)]"
                >
                  <MessageCircle className="h-4 w-4" />
                  Book Directly on WhatsApp
                </a>
              </div>
            </div>

            {/* Direct Contact Details */}
            <div className="mt-10 space-y-3 border-t border-black/[0.08] dark:border-white/[0.08] pt-8">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="flex items-center gap-3 text-sm text-[#27272A] hover:text-[#B47814] dark:text-[#D4D4D8] dark:hover:text-[#E5A93C] transition-colors"
              >
                <Mail className="h-4 w-4 text-[#B47814] dark:text-[#E5A93C]" />
                <span>{SITE_CONFIG.email}</span>
              </a>

              <a
                href={whatsappDirectUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-[#27272A] hover:text-[#B47814] dark:text-[#D4D4D8] dark:hover:text-[#E5A93C] transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-[#B47814] dark:text-[#E5A93C]" />
                <span>{SITE_CONFIG.whatsappDisplay} (WhatsApp)</span>
              </a>

              <div className="flex items-center gap-3 text-sm text-[#52525B] dark:text-[#A1A1AA]">
                <MapPin className="h-4 w-4 text-[#B47814] dark:text-[#E5A93C]" />
                <span>{SITE_CONFIG.location}</span>
              </div>

              <div className="pt-3 flex flex-wrap gap-3">
                <a
                  href="https://www.instagram.com/emmasunesis2025/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-black/12 bg-white px-4 py-2 font-mono text-xs text-[#121212] hover:border-[#B47814] hover:text-[#B47814] dark:border-white/12 dark:bg-[#141414] dark:text-[#F5F5F5] dark:hover:border-[#E5A93C] dark:hover:text-[#E5A93C] transition-colors"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-3.5 w-3.5"
                    aria-hidden="true"
                  >
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                  {SITE_CONFIG.instagramHandle}
                </a>

                <a
                  href={SITE_CONFIG.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-black/12 bg-white px-4 py-2 font-mono text-xs text-[#121212] hover:border-[#B47814] hover:text-[#B47814] dark:border-white/12 dark:bg-[#141414] dark:text-[#F5F5F5] dark:hover:border-[#E5A93C] dark:hover:text-[#E5A93C] transition-colors"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-3.5 w-3.5"
                    aria-hidden="true"
                  >
                    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                    <path d="m10 15 5-3-5-3z" />
                  </svg>
                  {SITE_CONFIG.youtubeHandle}
                </a>

                <a
                  href="https://engracedcityalc2026.pixieset.com/websitepictures/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-black/12 bg-white px-4 py-2 font-mono text-xs text-[#121212] hover:border-[#B47814] hover:text-[#B47814] dark:border-white/12 dark:bg-[#141414] dark:text-[#F5F5F5] dark:hover:border-[#E5A93C] dark:hover:text-[#E5A93C] transition-colors"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Pixieset Gallery
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="min-w-0 lg:col-span-7"
          >
            <div className="overflow-hidden rounded-2xl border border-black/[0.08] bg-white shadow-sm dark:border-white/[0.08] dark:bg-[#141414] dark:shadow-none p-6 sm:p-9">
              {submitted ? (
                <div className="py-10 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#E5A93C]/15 text-[#B47814] dark:text-[#E5A93C]">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-bold text-[#121212] dark:text-[#F5F5F5]">
                    Brief Ready to Send!
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm text-[#52525B] dark:text-[#A1A1AA]">
                    Thanks, <span className="text-[#121212] dark:text-[#F5F5F5]">{name}</span>. Send your brief straight to our studio WhatsApp or email for the fastest response.
                  </p>

                  <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={formWhatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#E5A93C] px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#0A0A0A] hover:bg-[#f0ba55]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Send via WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="rounded-full border border-black/15 px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#52525B] hover:text-[#121212] dark:border-white/15 dark:text-[#A1A1AA] dark:hover:text-[#F5F5F5] cursor-pointer"
                    >
                      Edit Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="flex items-center justify-between border-b border-black/[0.07] dark:border-white/[0.07] pb-4">
                    <h3 className="font-display text-xl font-bold text-[#121212] dark:text-[#F5F5F5]">
                      Project Inquiry
                    </h3>
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#B47814] dark:text-[#E5A93C]">
                      FREE CONSULTATION
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div className="min-w-0">
                      <label
                        htmlFor="contact-name"
                        className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#52525B] dark:text-[#A1A1AA]"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Tunde Adeyemi"
                        className="mt-2 block w-full max-w-full min-w-0 box-border rounded-xl border border-black/12 bg-[#FAF8F5] px-4 py-3 text-base sm:text-sm text-[#121212] placeholder:text-[#A1A1AA] focus:border-[#B47814] focus:outline-none dark:border-white/10 dark:bg-[#0A0A0A] dark:text-[#F5F5F5] dark:placeholder:text-[#52525B] dark:focus:border-[#E5A93C]"
                      />
                    </div>

                    <div className="min-w-0">
                      <label
                        htmlFor="contact-email"
                        className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#52525B] dark:text-[#A1A1AA]"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@brand.com"
                        className="mt-2 block w-full max-w-full min-w-0 box-border rounded-xl border border-black/12 bg-[#FAF8F5] px-4 py-3 text-base sm:text-sm text-[#121212] placeholder:text-[#A1A1AA] focus:border-[#B47814] focus:outline-none dark:border-white/10 dark:bg-[#0A0A0A] dark:text-[#F5F5F5] dark:placeholder:text-[#52525B] dark:focus:border-[#E5A93C]"
                      />
                    </div>
                  </div>

                  <div className="min-w-0">
                    <label
                      htmlFor="contact-service"
                      className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#52525B] dark:text-[#A1A1AA]"
                    >
                      Service Needed
                    </label>
                    <select
                      id="contact-service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="mt-2 block w-full max-w-full min-w-0 box-border truncate rounded-xl border border-black/12 bg-[#FAF8F5] px-4 py-3 text-base sm:text-sm text-[#121212] focus:border-[#B47814] focus:outline-none dark:border-white/10 dark:bg-[#0A0A0A] dark:text-[#F5F5F5] dark:focus:border-[#E5A93C]"
                    >
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt} className="bg-white dark:bg-[#0A0A0A]">
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="min-w-0">
                    <label
                      htmlFor="contact-message"
                      className="block font-mono text-[11px] uppercase tracking-[0.16em] text-[#52525B] dark:text-[#A1A1AA]"
                    >
                      Tell Us About Your Vision, Date &amp; Deliverables
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your shoot date, event type, footage link, or campaign goals..."
                      className="mt-2 block h-32 max-h-32 w-full max-w-full min-w-0 box-border overflow-y-auto break-words rounded-xl border border-black/12 bg-[#FAF8F5] px-4 py-3 text-base sm:text-sm text-[#121212] placeholder:text-[#A1A1AA] focus:border-[#B47814] focus:outline-none dark:border-white/10 dark:bg-[#0A0A0A] dark:text-[#F5F5F5] dark:placeholder:text-[#52525B] dark:focus:border-[#E5A93C] resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#121212] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-[#FAF8F5] transition-all duration-200 hover:bg-[#E5A93C] hover:text-[#0A0A0A] dark:bg-[#F5F5F5] dark:text-[#0A0A0A] dark:hover:bg-[#E5A93C] cursor-pointer"
                  >
                    <Send className="h-3.5 w-3.5" />
                    Submit Project Inquiry
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
