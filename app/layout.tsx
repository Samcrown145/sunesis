import type { Metadata, Viewport } from "next";
import { Syne, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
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

const SITE_URL = "https://sunesismedia.com";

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
    "Sunesis Media",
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
  authors: [{ name: "Sunesis Media" }],
  creator: "Sunesis Media",
  publisher: "Sunesis Media",
  alternates: {
    canonical: "/",
  },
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
        url: "/images/sunesis-logo.png",
        width: 1200,
        height: 630,
        alt: "Sunesis Media — Photography & Video Production",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sunesis Media | Photography & Video Production Studio",
    description:
      "Quality Visuals. Powerful Storytelling. On-time Delivery. Full-service photography, video production, editing, and subtitling.",
    images: ["/images/sunesis-logo.png"],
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
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#organization`,
      name: "Sunesis Media",
      url: SITE_URL,
      logo: `${SITE_URL}/images/sunesis-logo.png`,
      image: `${SITE_URL}/images/sunesis-logo.png`,
      description:
        "Sunesis Media is a full-service video and photography production company helping brands, businesses, creators, and individuals capture moments and tell powerful stories.",
      slogan: "We Tell Stories That People Remember.",
      email: "emmasunesis2025@gmail.com",
      telephone: "+2348155425441",
      priceRange: "$$",
      areaServed: ["Nigeria", "Worldwide (Remote Editing & Subtitling)"],
      sameAs: [
        "https://www.instagram.com/emmasunesis2025/",
        "https://www.youtube.com/@EmmaSunesis",
        "https://engracedcityalc2026.pixieset.com/websitepictures/",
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
    },
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#founder`,
      name: "Emma Sunesis",
      jobTitle: "Creative Director, Photographer & Video Editor",
      worksFor: {
        "@id": `${SITE_URL}/#organization`,
      },
      sameAs: [
        "https://www.instagram.com/emmasunesis2025/",
        "https://www.youtube.com/@EmmaSunesis",
      ],
      knowsAbout: [
        "Photography",
        "Cinematography",
        "Video Editing",
        "Color Grading",
        "Multilingual Subtitling",
      ],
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
