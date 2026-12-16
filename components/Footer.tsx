import Image from "next/image";
import { Mail, Camera } from "lucide-react";
import { SITE_CONFIG } from "@/data/sunesis-content";

export function Footer() {
  const year = 2026;
  const whatsappUrl = `https://wa.me/${
    SITE_CONFIG.whatsappNumber
  }?text=${encodeURIComponent(SITE_CONFIG.whatsappPrefill)}`;

  const socialChannels = [
    {
      name: "Instagram",
      label: "Message on Instagram",
      href: "https://www.instagram.com/emmasunesis2025/",
      external: true,
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4"
          aria-hidden="true"
        >
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      ),
    },
    {
      name: "YouTube",
      label: "Watch on YouTube",
      href: SITE_CONFIG.youtubeUrl,
      external: true,
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4"
          aria-hidden="true"
        >
          <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
          <path d="m10 15 5-3-5-3z" />
        </svg>
      ),
    },
    {
      name: "WhatsApp",
      label: "Chat on WhatsApp",
      href: whatsappUrl,
      external: true,
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4"
          aria-hidden="true"
        >
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
      ),
    },
    {
      name: "Email",
      label: "Send an Email",
      href: `mailto:${SITE_CONFIG.email}`,
      external: false,
      icon: <Mail className="h-4 w-4" aria-hidden="true" />,
    },
    {
      name: "Pixieset",
      label: "Browse Pixieset Gallery",
      href: "https://engracedcityalc2026.pixieset.com/websitepictures/",
      external: true,
      icon: <Camera className="h-4 w-4" aria-hidden="true" />,
    },
  ];

  return (
    <footer className="border-t border-black/[0.08] bg-[#FAF8F5] dark:border-white/[0.08] dark:bg-[#0A0A0A] py-12 transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          {/* Brand Logo & Promise */}
          <div className="flex flex-col gap-3">
            <div className="relative h-9 w-32">
              <Image
                src="/images/sunesis-logo.png"
                alt="Sunesis Media"
                fill
                sizes="130px"
                className="object-contain object-left invert mix-blend-multiply dark:invert-0 dark:mix-blend-screen"
              />
            </div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#52525B] dark:text-[#A1A1AA]">
              {SITE_CONFIG.promise}
            </p>
          </div>

          {/* Quick Section Links */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#52525B] dark:text-[#A1A1AA]"
          >
            <a
              href="#work"
              className="hover:text-[#121212] dark:hover:text-[#F5F5F5] transition-colors"
            >
              Work
            </a>
            <a
              href="#services"
              className="hover:text-[#121212] dark:hover:text-[#F5F5F5] transition-colors"
            >
              Services
            </a>
            <a
              href="#about"
              className="hover:text-[#121212] dark:hover:text-[#F5F5F5] transition-colors"
            >
              About
            </a>
            <a
              href="#contact"
              className="hover:text-[#121212] dark:hover:text-[#F5F5F5] transition-colors"
            >
              Contact
            </a>
          </nav>

          {/* Direct Social & Messaging Icons */}
          <div className="flex flex-col gap-2.5 md:items-end">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#B47814] dark:text-[#E5A93C]">
              Message &amp; Connect
            </span>
            <div className="flex items-center gap-2.5">
              {socialChannels.map((channel) => (
                <a
                  key={channel.name}
                  href={channel.href}
                  target={channel.external ? "_blank" : undefined}
                  rel={channel.external ? "noopener noreferrer" : undefined}
                  aria-label={channel.label}
                  title={channel.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-black/12 bg-white text-[#121212] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B47814] hover:bg-[#E5A93C] hover:text-[#0A0A0A] dark:border-white/12 dark:bg-[#141414] dark:text-[#F5F5F5] dark:hover:border-[#E5A93C] dark:hover:bg-[#E5A93C] dark:hover:text-[#0A0A0A]"
                >
                  {channel.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-8 flex flex-col gap-2 border-t border-black/[0.07] dark:border-white/[0.07] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[11px] text-[#71717A]">
            © {year} {SITE_CONFIG.brandName}. All rights reserved.
          </p>
          <p className="font-mono text-[11px] text-[#71717A]">
            {SITE_CONFIG.location}
          </p>
        </div>
      </div>
    </footer>
  );
}
