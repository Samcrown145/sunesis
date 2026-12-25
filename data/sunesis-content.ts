export interface PhotoItem {
  id: string;
  title: string;
  category: "Portrait" | "Product" | "Event" | "Editorial";
  aspect: "tall" | "wide" | "square";
  src: string;
  alt: string;
  /** CSS object-position class to keep faces/subjects perfectly framed */
  focalClass?: string;
  meta: {
    camera: string;
    lens: string;
    year: string;
  };
}

export interface VideoItem {
  id: string;
  title: string;
  category: "Event Film" | "Fitness Production" | "Wedding & Event" | "Religious Events";
  description: string;
  src: string;
  /** Poster image shown before playback so initial page load stays fast */
  poster: string;
  /** Optional CSS object-position class to frame faces/subjects cleanly in 16:9 */
  posterFocalClass?: string;
  duration: string;
  resolution: string;
  fps: string;
  year: string;
  featuredInHero?: boolean;
}

export interface ServicePillar {
  id: string;
  number: string;
  title: string;
  tagline: string;
  summary: string;
  highlights: {
    name: string;
    detail: string;
    perfectFor?: string;
  }[];
  workflow?: {
    title: string;
    steps: { step: string; label: string; detail: string }[];
  };
  callout?: {
    stat: string;
    label: string;
    languages?: string[];
  };
}

export interface FaqItem {
  question: string;
  answer: string;
}

/**
 * CLIENT CONTACT & EXTERNAL LINKS
 * Update `whatsappNumber`, `email`, and `location` below with your final studio details.
 */
export const SITE_CONFIG = {
  siteUrl: "https://sunesismedia.org",
  brandName: "Sunesis Media",
  tagline: "We Tell Stories That People Remember.",
  heroSubtitle:
    "Sunesis Media is a full-service video and photography production company. We help brands, businesses, creators, and individuals capture moments, tell powerful stories, and create visuals that inspire action.",
  promise: "Quality Visuals. Powerful Storytelling. On-time Delivery.",
  ctaHeadline: "Ready To Create Something Amazing?",
  ctaSubtext:
    "Let's bring your vision to life. Book a free consultation today.",
  // Live studio WhatsApp number (international format for wa.me links, no '+' or spaces)
  whatsappNumber: "2348155425441",
  whatsappDisplay: "+234 815 542 5441",
  whatsappPrefill:
    "Hello Sunesis Media! I'd love to book a free consultation for a photography/video project.",
  email: "emmasunesis2025@gmail.com",
  location: "Lagos, Nigeria · Available Worldwide",
  instagramHandle: "@emmasunesis2025",
  youtubeHandle: "@EmmaSunesis",
  youtubeUrl: "https://www.youtube.com/@EmmaSunesis",
  externalLinks: [
    {
      name: "Pixieset Photo Gallery",
      handle: "Full Photography Archive",
      href: "https://engracedcityalc2026.pixieset.com/websitepictures/",
      description: "Browse high-resolution client galleries & recent shoots",
    },
    {
      name: "Instagram",
      handle: "@emmasunesis2025",
      href: "https://www.instagram.com/emmasunesis2025/",
      description: "Behind-the-scenes, reels, portraits & latest edits",
    },
    {
      name: "YouTube",
      handle: "@EmmaSunesis",
      href: "https://www.youtube.com/@EmmaSunesis",
      description: "Full 4K films, wedding highlights, documentaries & edits",
    },
  ],
};

/**
 * REAL CLIENT VIDEOS (Hosted on Cloudinary for fast global streaming)
 */
export const VIDEO_PORTFOLIO: VideoItem[] = [
  {
    id: "cubbes-dinner",
    title: "Cubbes Dinner Highlights",
    category: "Event Film",
    description:
      "Cinematic event coverage and highlight film capturing atmosphere, emotion, key moments, and dynamic energy.",
    src: "https://res.cloudinary.com/ufax9ztr/video/upload/f_auto,q_auto/v1797435886/CUBBES_DINNER_HIGHLIGHTS_1.mp4",
    poster: "/images/untitled-0849.jpg",
    duration: "HIGHLIGHT REEL",
    resolution: "4K UHD",
    fps: "24 FPS",
    year: "2025",
    featuredInHero: true,
  },
  {
    id: "mary-and-joseph",
    title: "Mary & Joseph",
    category: "Wedding & Event",
    description:
      "Emotional wedding and celebration film crafted with cinematic color grading, intimate storytelling, and seamless sound mixing.",
    src: "https://res.cloudinary.com/ufax9ztr/video/upload/f_auto,q_auto/v1797438238/Mary_Joseph_1_1_1.mp4",
    poster: "/images/untitled-8091.jpg",
    posterFocalClass: "object-[50%_15%]",
    duration: "FEATURE FILM",
    resolution: "4K UHD",
    fps: "24 FPS",
    year: "2025",
  },
  {
    id: "full-body-workout",
    title: "Full Body Workout — Fitness Production",
    category: "Fitness Production",
    description:
      "High-energy fitness video production featuring dynamic camera angles, beat-synced pacing, crisp audio, and bold motivational cuts.",
    src: "https://res.cloudinary.com/ufax9ztr/video/upload/f_auto,q_auto/v1797434239/Full_Body_Workout_Final.mp4",
    poster:
      "https://res.cloudinary.com/ufax9ztr/video/upload/f_auto,q_auto/v1797434239/Full_Body_Workout_Final.jpg",
    duration: "FITNESS REEL",
    resolution: "4K UHD",
    fps: "60 FPS",
    year: "2025",
  },
  {
    id: "uncover-school-outreach",
    title: "Uncover (School Outreach)",
    category: "Religious Events",
    description:
      "Religious event and outreach coverage weaving authentic moments, community impact, and powerful visual storytelling.",
    src: "https://res.cloudinary.com/ufax9ztr/video/upload/f_auto,q_auto/v1797434887/UNCOVER_SCHOOL_OUTREACH.mp4",
    poster:
      "https://res.cloudinary.com/ufax9ztr/video/upload/f_auto,q_auto/v1797434887/UNCOVER_SCHOOL_OUTREACH.jpg",
    duration: "RELIGIOUS EVENTS",
    resolution: "4K UHD",
    fps: "24 FPS",
    year: "2025",
  },
];

/**
 * REAL CLIENT PHOTOGRAPHY (located in /public/images/)
 */
export const PHOTO_PORTFOLIO: PhotoItem[] = [
  {
    id: "photo-traditional-couple",
    title: "Royal Gold & Crimson",
    category: "Event",
    aspect: "tall",
    src: "/images/untitled-8091.jpg",
    alt: "Traditional wedding couple portrait in gold and crimson attire by Sunesis Media",
    focalClass: "object-top",
    meta: { camera: "CANON EOS", lens: "85MM F/1.8", year: "2025" },
  },
  {
    id: "photo-groom-essentials",
    title: "Groom's Essentials — Fragrance & Leather",
    category: "Product",
    aspect: "wide",
    src: "/images/_MG_9985.jpg",
    alt: "Moody commercial detail shot of leather dress shoes, fragrance bottle, and watch by Sunesis Media",
    focalClass: "object-center",
    meta: { camera: "CANON EOS", lens: "50MM F/1.4", year: "2025" },
  },
  {
    id: "photo-groom-portrait",
    title: "Champagne Elegance — Traditional Couple",
    category: "Portrait",
    aspect: "tall",
    src: "/images/traditional-couple-champagne.jpg",
    alt: "Traditional wedding couple portrait in champagne gold attire by Sunesis Media",
    focalClass: "object-top",
    meta: { camera: "CANON EOS", lens: "85MM F/1.8", year: "2025" },
  },
  {
    id: "photo-bridal-staircase",
    title: "Grand Staircase — Bridal Editorial",
    category: "Editorial",
    aspect: "tall",
    src: "/images/IMG_1638(1).jpg",
    alt: "Bride in white lace gown framed beneath chandelier and tall windows by Sunesis Media",
    focalClass: "object-center",
    meta: { camera: "CANON EOS", lens: "35MM F/1.8", year: "2025" },
  },
  {
    id: "photo-cubbes-team",
    title: "Cubbes Launch — Brand Event",
    category: "Event",
    aspect: "wide",
    src: "/images/untitled-0849.jpg",
    alt: "Corporate brand event photography for Cubbes team by Sunesis Media",
    focalClass: "object-top",
    meta: { camera: "CANON EOS", lens: "35MM F/1.8", year: "2025" },
  },
  {
    id: "photo-bride-blessing",
    title: "Bride's Blessing — Cultural Moment",
    category: "Event",
    aspect: "tall",
    src: "/images/untitled-6236.jpg",
    alt: "Joyful traditional bride surrounded by family blessings by Sunesis Media",
    focalClass: "object-top",
    meta: { camera: "CANON EOS", lens: "85MM F/1.8", year: "2025" },
  },
  {
    id: "photo-traditional-flatlay",
    title: "Iyawo Attire & Accessories Flatlay",
    category: "Product",
    aspect: "square",
    src: "/images/untitled-7957%20(1).jpg",
    alt: "Styled flatlay of traditional beaded attire, red heels, clutch, and jewelry by Sunesis Media",
    focalClass: "object-center",
    meta: { camera: "CANON EOS", lens: "35MM F/2.0", year: "2025" },
  },
  {
    id: "photo-studio-portrait",
    title: "Confidence & Class — Studio Portrait",
    category: "Portrait",
    aspect: "tall",
    src: "/images/studio-portrait-couple.jpg",
    alt: "Traditional couple studio portrait in gold and crimson attire by Sunesis Media",
    focalClass: "object-top",
    meta: { camera: "CANON EOS", lens: "50MM F/1.8", year: "2025" },
  },
  {
    id: "photo-wedding-embrace",
    title: "Forever Begins — Wedding Portrait",
    category: "Event",
    aspect: "tall",
    src: "/images/untitled-0515.jpg",
    alt: "Intimate couple embrace and forehead kiss at wedding ceremony by Sunesis Media",
    focalClass: "object-top",
    meta: { camera: "CANON EOS", lens: "85MM F/1.8", year: "2025" },
  },
  {
    id: "photo-bridal-bouquet",
    title: "Bridal Details — Rings & Bouquet",
    category: "Product",
    aspect: "square",
    src: "/images/untitled-2-2.jpg",
    alt: "White bridal bouquet, wedding rings, heels, and timepiece flatlay by Sunesis Media",
    focalClass: "object-center",
    meta: { camera: "CANON EOS", lens: "50MM F/1.8", year: "2025" },
  },
  {
    id: "photo-cubbes-ambassador",
    title: "Cubbes Ambassador — Event Portrait",
    category: "Event",
    aspect: "square",
    src: "/images/untitled-0401.jpg",
    alt: "Brand ambassador portrait at Cubbes event by Sunesis Media",
    focalClass: "object-top",
    meta: { camera: "CANON EOS", lens: "35MM F/1.8", year: "2025" },
  },
  {
    id: "photo-crystal-heels",
    title: "Crystal Bow — Bridal Detail",
    category: "Product",
    aspect: "square",
    src: "/images/IMG_2951(1).jpg",
    alt: "Close-up editorial still of crystal-embellished bridal heels by Sunesis Media",
    focalClass: "object-center",
    meta: { camera: "CANON EOS", lens: "50MM MACRO", year: "2025" },
  },
];

/**
 * FOUR CORE SERVICE PILLARS (Sourced directly from Sunesis Media PDF)
 */
export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: "photography",
    number: "01",
    title: "Photography Services",
    tagline: "We Capture It All, Beautifully.",
    summary:
      "Timeless, high-resolution imagery crafted with editorial lighting and keen attention to emotion, detail, and brand identity.",
    highlights: [
      {
        name: "Portrait Photography",
        detail:
          "Personal branding, corporate headshots, family, graduation, and creative portraits with confidence and class.",
        perfectFor: "Professionals, Entrepreneurs, Creatives, Families",
      },
      {
        name: "Product Photography",
        detail:
          "Clean, conversion-focused product visuals built for websites, e-commerce, social media, and advertising.",
        perfectFor: "Online Stores, Fashion, Beauty & Food Brands",
      },
      {
        name: "Event Photography",
        detail:
          "Full coverage of weddings, corporate conferences, birthdays, concerts, and church programs — never missing a moment.",
        perfectFor: "Weddings, Corporate Events, Parties, Concerts",
      },
      {
        name: "Fitness & Lifestyle Photography",
        detail:
          "Powerful gym portraits, transformation photos, action shots, fashion, real estate, food, and documentary photography.",
        perfectFor: "Gyms, Trainers, Athletes, Fitness Brands",
      },
    ],
  },
  {
    id: "video-production",
    number: "02",
    title: "Video Production",
    tagline: "From Idea To Final Film, We Handle It All.",
    summary:
      "End-to-end 4K video production with professional lighting, crisp sound design, and story-first direction.",
    highlights: [
      {
        name: "Company Profile & Product Videos",
        detail:
          "Showcase your mission, team, and products in real-life use to build trust and drive measurable sales.",
      },
      {
        name: "Event Production & Highlight Films",
        detail:
          "Cinematic highlight reels, full coverage videos, and after-movies that keep your biggest moments alive.",
      },
      {
        name: "Scroll-Stopping Video Ads & Explainers",
        detail:
          "Short, persuasive ads for Instagram, TikTok, YouTube & TV, plus clear under-2-minute explainers and tutorials.",
      },
      {
        name: "Fitness Video Production & Testimonials",
        detail:
          "High-energy workout routines, gym promos, coaching programs, and authentic client testimonial stories.",
      },
    ],
  },
  {
    id: "video-editing",
    number: "03",
    title: "Video Editing & Post-Production",
    tagline: "Already Shot Your Footage? We'll Make It Look Amazing.",
    summary:
      "You focus on creating — we turn raw footage into polished, cinematic, high-retention videos ready to publish worldwide.",
    highlights: [
      {
        name: "Wedding & Event Editing",
        detail:
          "Emotional highlight reels, full ceremony edits, cinematic color grading, and professional music & sound mixing.",
      },
      {
        name: "YouTube, Reels, TikTok & Shorts",
        detail:
          "Clean pacing, hook-driven first 3 seconds, motion graphics, sound effects, and click-worthy thumbnails.",
      },
      {
        name: "Fitness, Corporate & Ad Edits",
        detail:
          "Beat-synced workout edits with rep counters, branded corporate cuts, and persuasive commercial campaigns.",
      },
      {
        name: "Documentary & Podcast Editing",
        detail:
          "Multi-camera podcast edits, clean audio mastering, and emotionally structured documentary storytelling.",
      },
    ],
    workflow: {
      title: "How Our Editing Works",
      steps: [
        {
          step: "01",
          label: "Send Your Footage",
          detail: "Upload raw files effortlessly via Google Drive or WeTransfer.",
        },
        {
          step: "02",
          label: "Share Your Vision",
          detail: "Tell us your preferred style, music mood, duration, and deadline.",
        },
        {
          step: "03",
          label: "We Edit & Deliver",
          detail: "You review, we refine to perfection, and you publish with confidence.",
        },
      ],
    },
  },
  {
    id: "subtitling",
    number: "04",
    title: "Subtitling & Captioning",
    tagline: "Make Every Word Count. Make Every Video Understood.",
    summary:
      "Accurate, stylish burnt-in open captions and SEO-ready SRT/VTT files for social media, YouTube, corporate training, and documentaries.",
    highlights: [
      {
        name: "Social Media & YouTube Subtitling",
        detail:
          "Bold word-by-word captions for Reels/TikTok/Shorts and clean long-form subtitles with full SRT files for YouTube SEO.",
      },
      {
        name: "Corporate, Movie & Documentary",
        detail:
          "Precise, time-coded subtitles crafted to match the emotional cadence of interviews, webinars, and films.",
      },
      {
        name: "Multilingual Subtitling",
        detail:
          "Expand your global and regional reach with accurate translations and native-quality captioning.",
      },
      {
        name: "Burnt-In & SRT / VTT Delivery",
        detail:
          "Choose custom-styled open captions baked into the video or separate uploadable subtitle files.",
      },
    ],
    callout: {
      stat: "85%",
      label:
        "of videos on social media are watched on mute. Subtitles boost watch time, accessibility, and shares.",
      languages: ["English", "French", "Spanish", "Yoruba", "Igbo", "Hausa"],
    },
  },
];

export const WHY_CHOOSE_US = [
  {
    title: "Creative Storytelling",
    description: "We don't just shoot — we craft stories that connect and convert.",
  },
  {
    title: "Premium 4K Quality",
    description: "Cinema-grade 4K video, studio lighting, and pristine sound design.",
  },
  {
    title: "Fast Turnaround",
    description: "Dependable workflows that deliver on time, every single time.",
  },
  {
    title: "Affordable Packages",
    description: "High-impact production value tailored to fit your project budget.",
  },
  {
    title: "End-To-End Production",
    description: "From creative concept and shooting to editing, color, and subtitling.",
  },
];

export const ABOUT_CONTENT = {
  eyebrow: "WHO WE ARE",
  headline: "Every brand has a story. Every moment deserves to be captured beautifully.",
  paragraphs: [
    "At Sunesis Media, we are a creative team of photographers, videographers, and editors passionate about producing high-quality visuals that connect, convert, and leave a lasting impression.",
    "From a single executive portrait or high-energy fitness reel to a full wedding film or commercial brand campaign, we bring creativity, professionalism, and excellence to every frame.",
  ],
  promise: "Quality Visuals. Powerful Storytelling. On-time Delivery.",
  // Placeholder behind-the-camera portrait — swap with your team/founder photo in /public/images/
  portraitSrc:
    "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1000&q=85",
  portraitAlt: "Sunesis Media photographer and filmmaker holding a cinema camera",
  stats: [
    { value: "4K", label: "Cinema Delivery" },
    { value: "100%", label: "On-Time Turnaround" },
    { value: "6+", label: "Subtitle Languages" },
    { value: "360°", label: "Shoot to Final Edit" },
  ],
};

/**
 * FREQUENTLY ASKED QUESTIONS (Structured for Visitors, Google Search & AI Overviews)
 */
export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "What is Sunesis Media?",
    answer:
      "Sunesis Media is a full-service photography, 4K video production, video editing, and multilingual subtitling studio based in Lagos, Nigeria and serving clients worldwide. Founded by creative director Emma Sunesis, the studio helps brands, businesses, creators, and individuals capture moments and craft visual stories that connect and convert.",
  },
  {
    question: "What services does Sunesis Media offer?",
    answer:
      "Sunesis Media specializes in four core disciplines: Photography (portraits, product, weddings, corporate events, and fitness), 4K Video Production (brand profiles, event highlight films, commercial ads, and fitness videos), Video Editing & Post-Production (wedding films, YouTube, Reels, TikTok, documentaries, and podcasts), and Subtitling & Captioning (burnt-in captions and SRT/VTT files).",
  },
  {
    question: "Where is Sunesis Media located, and do you work with international clients?",
    answer:
      "Sunesis Media is based in Lagos, Nigeria for on-location photography and 4K video shoots, and works remotely with clients worldwide for video editing, color grading, sound mixing, and multilingual subtitling.",
  },
  {
    question: "How does Sunesis Media’s remote video editing process work?",
    answer:
      "Clients upload their raw footage via Google Drive or WeTransfer, share their creative vision, preferred pacing, music mood, and deadline, and Sunesis Media edits, color-grades, and delivers polished, publication-ready 4K videos with revisions included.",
  },
  {
    question: "Which languages does Sunesis Media support for video subtitling?",
    answer:
      "Sunesis Media produces accurate burnt-in open captions and SEO-ready SRT/VTT subtitle files in English, French, Spanish, Yoruba, Igbo, and Hausa for social media, YouTube, corporate training, and documentaries.",
  },
  {
    question: "How can I contact or book Sunesis Media?",
    answer:
      "You can book a free consultation through the inquiry form on sunesismedia.org, call or message Sunesis Media directly on WhatsApp at +234 815 542 5441, or email emmasunesis2025@gmail.com. You can also connect with Sunesis Media on Instagram (@emmasunesis2025), watch 4K films on YouTube (@EmmaSunesis), and browse full photo galleries on Pixieset.",
  },
];
