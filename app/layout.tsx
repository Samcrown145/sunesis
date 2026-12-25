import type { Metadata, Viewport } from "next";
import { Syne, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import {
  FAQ_ITEMS,
  SERVICE_PILLARS,
  SITE_CONFIG,
  VIDEO_PORTFOLIO,
} from "@/data/sunesis-content";
import "./globals.css";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const SITE_URL = SITE_CONFIG.siteUrl;

export const viewport: Viewport = {
  themeColor: "#0A0A0A",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Sunesis Media | Photography, Video Production & Video Editing Studio",
    template: "%s | Sunesis Media",
  },
  description:
    "Sunesis Media is a full-service photography, 4K video production, video editing, and multilingual subtitling studio. We tell stories that people remember — from portraits, products, events, and fitness shoots to commercial films and social reels.",
  keywords: [
    "Sunesis",
    "Sunesis Media",
    "Emma Sunesis",
    "Photography Studio",
    "Video Production Company",
    "Video Editor",
    "Portrait Photography",
    "Product Photography",
    "Event Photography",
    "Fitness Photography",
    "Wedding Video Editing",
    "YouTube Video Editing",
    "Reels and TikTok Editing",
    "Multilingual Subtitling",
    "Lagos Photographer",
    "Nigeria Video Production",
  ],
  authors: [{ name: "Sunesis Media", url: SITE_URL }],
  creator: "Sunesis Media",
  publisher: "Sunesis Media",
  alternates: {
    canonical: SITE_URL,
  },
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION }
    : undefined,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Sunesis Media",
    title: "Sunesis Media — We Tell Stories That People Remember",
    description:
      "Full-service photography, 4K video production, post-production editing, and subtitling for brands, creators, events, and individuals.",
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "Sunesis Media — Photography & Video Production Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sunesis Media | Photography & Video Production Studio",
    description:
      "Quality Visuals. Powerful Storytelling. On-time Delivery. Full-service photography, video production, editing, and subtitling.",
    images: ["/images/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: "Sunesis Media",
      alternateName: ["Sunesis", "Sunesis Media Studio"],
      description: SITE_CONFIG.heroSubtitle,
      inLanguage: "en",
      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },
    },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#organization`,
      name: "Sunesis Media",
      alternateName: "Sunesis",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/icon.png`,
        width: 192,
        height: 192,
      },
      image: `${SITE_URL}/images/og-image.png`,
      description: SITE_CONFIG.heroSubtitle,
      slogan: SITE_CONFIG.tagline,
      email: SITE_CONFIG.email,
      telephone: "+2348155425441",
      priceRange: "$$",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Lagos",
        addressRegion: "Lagos",
        addressCountry: "NG",
      },
      areaServed: [
        { "@type": "City", name: "Lagos" },
        { "@type": "Country", name: "Nigeria" },
        "Worldwide",
      ],
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: "+2348155425441",
          email: SITE_CONFIG.email,
          url: `https://wa.me/${SITE_CONFIG.whatsappNumber}`,
          contactType: "customer service",
          areaServed: ["NG", "Worldwide"],
          availableLanguage: [
            "English",
            "French",
            "Spanish",
            "Yoruba",
            "Igbo",
            "Hausa",
          ],
        },
        {
          "@type": "ContactPoint",
          telephone: "+2348155425441",
          url: `https://wa.me/${SITE_CONFIG.whatsappNumber}`,
          contactType: "bookings",
          description: "Direct WhatsApp booking and consultation line",
          availableLanguage: ["English", "Yoruba", "Igbo", "Hausa"],
        },
      ],
      founder: {
        "@id": `${SITE_URL}/#founder`,
      },
      sameAs: [
        "https://www.instagram.com/emmasunesis2025/",
        "https://www.youtube.com/@EmmaSunesis",
        "https://engracedcityalc2026.pixieset.com/websitepictures/",
        `https://wa.me/${SITE_CONFIG.whatsappNumber}`,
      ],
      serviceType: [
        "Portrait Photography",
        "Product Photography",
        "Event Photography",
        "Fitness Photography",
        "Video Production",
        "Video Editing",
        "Subtitling & Captioning",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Sunesis Media Production Services",
        itemListElement: SERVICE_PILLARS.map((pillar) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: pillar.title,
            description: pillar.summary,
          },
        })),
      },
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#founder`,
      name: "Emma Sunesis",
      jobTitle: "Founder, Creative Director, Photographer & Video Editor",
      url: SITE_URL,
      telephone: "+2348155425441",
      email: SITE_CONFIG.email,
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+2348155425441",
        email: SITE_CONFIG.email,
        url: `https://wa.me/${SITE_CONFIG.whatsappNumber}`,
        contactType: "bookings",
        availableLanguage: ["English", "Yoruba", "Igbo", "Hausa"],
      },
      worksFor: {
        "@id": `${SITE_URL}/#organization`,
      },
      sameAs: [
        "https://www.instagram.com/emmasunesis2025/",
        "https://www.youtube.com/@EmmaSunesis",
        "https://engracedcityalc2026.pixieset.com/websitepictures/",
        `https://wa.me/${SITE_CONFIG.whatsappNumber}`,
      ],
      knowsAbout: [
        "Photography",
        "Cinematography",
        "Video Editing",
        "Color Grading",
        "Multilingual Subtitling",
      ],
    },
    ...VIDEO_PORTFOLIO.map((video) => ({
      "@type": "VideoObject",
      "@id": `${SITE_URL}/#video-${video.id}`,
      name: `${video.title} — Sunesis Media`,
      description: video.description,
      thumbnailUrl: video.poster.startsWith("http")
        ? video.poster
        : `${SITE_URL}${video.poster}`,
      contentUrl: video.src,
      uploadDate: `${video.year}-01-01T00:00:00Z`,
      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },
    })),
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: FAQ_ITEMS.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('sunesis-theme');
    var isLight = stored === 'light';
    var root = document.documentElement;
    if (isLight) {
      root.classList.remove('dark');
    } else {
      root.classList.add('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${syne.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable} dark`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-[#FAF8F5] text-[#121212] dark:bg-[#0A0A0A] dark:text-[#F5F5F5] antialiased selection:bg-[#E5A93C]/30 selection:text-[#121212] dark:selection:text-[#F5F5F5]">
        <div className="film-grain" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
