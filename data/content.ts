// All core brand facts, services, differentiators, clients, and contact info
// are sourced directly from the G Creation Agency Profile (2026) brochure.

export const brand = {
  name: "G Creation",
  tagline: "Digital Marketing Agency",
  profileLine: "Agency Profile · 2026",
  year: "2026",
};

export const navigation = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Approach", href: "#approach" },
  { label: "Studio", href: "#studio" },
  { label: "Contact", href: "#contact" },
] as const;

export const hero = {
  headline: ["Build the Brand.", "Grow your Business."],
  sub: "Full-service digital marketing that helps brands get found, get trusted and turn attention into customers.",
  pills: ["Strategy-led", "Content-first", "Measurable results"],
  primaryCta: "Discuss Your Project",
  secondaryCta: "Meet Our Clients",
};

export type ShowreelChapter = {
  id: string;
  index: string;
  title: string;
  shortLabel: string;
  timecode: string;
  startSec: number;
  durationSec: number;
  caption: string;
  src: string;
  alt: string;
  aspect: "16:9" | "9:16" | "3:2";
  width: number;
  height: number;
};

export const showreel = {
  title: "Studio Craft & Capability Reel",
  totalDurationSec: 24,
  totalTimecode: "00:24",
  posterSrc: "/images/v2/hero-studio-reel.jpg",
  videoSrc: undefined as string | undefined,
  pendingNote:
    "Full sound-mixed agency showreel clip ([M-01]) connects directly here once supplied.",
};

export const showreelChapters: ShowreelChapter[] = [
  {
    id: "brand-systems",
    index: "01",
    title: "Brand Systems",
    shortLabel: "01 Brand Systems",
    timecode: "00:00",
    startSec: 0,
    durationSec: 6,
    caption: "Studio Craft · Direction & Editing Suite",
    src: "/images/v2/hero-studio-reel.jpg",
    alt: "Studio Craft & Production Capability: G Creation creative studio editing suite and brand direction workspace",
    aspect: "16:9",
    width: 1344,
    height: 756,
  },
  {
    id: "social-reels",
    index: "02",
    title: "Social Reels",
    shortLabel: "02 Social Reels",
    timecode: "00:06",
    startSec: 6,
    durationSec: 6,
    caption: "Studio Craft · Vertical 9:16 Reel Production",
    src: "/images/v2/service-social-reel.jpg",
    alt: "Studio Craft & Production Capability: Vertical social reel capture and mobile motion framing",
    aspect: "9:16",
    width: 756,
    height: 1344,
  },
  {
    id: "search-maps",
    index: "03",
    title: "Search & Maps",
    shortLabel: "03 Search & Maps",
    timecode: "00:12",
    startSec: 12,
    durationSec: 6,
    caption: "Studio Craft · Search Strategy & Local Visibility",
    src: "/images/v2/service-seo-desk.jpg",
    alt: "Studio Craft & Production Capability: Search strategy desk and organic ranking analysis workspace",
    aspect: "3:2",
    width: 1248,
    height: 832,
  },
  {
    id: "film-production",
    index: "04",
    title: "Film & Production",
    shortLabel: "04 Film & Production",
    timecode: "00:18",
    startSec: 18,
    durationSec: 6,
    caption: "Studio Craft · Cinema Rig & Colour-Grading Suite",
    src: "/images/v2/service-video-production.jpg",
    alt: "Studio Craft & Production Capability: Cinema camera rig and studio lighting setup",
    aspect: "16:9",
    width: 1344,
    height: 756,
  },
];

export type FrameworkStep = {
  key: "discover" | "strategize" | "create" | "launch" | "optimize";
  title: string;
  description: string;
  focusArea: string;
  deliverables: string[];
};

export const framework: FrameworkStep[] = [
  {
    key: "discover",
    title: "Discover",
    description: "Audit audience, market and competitors.",
    focusArea: "Research & Diagnostics",
    deliverables: ["Audience insights", "Market landscape", "Competitor benchmark"],
  },
  {
    key: "strategize",
    title: "Strategize",
    description: "Set goals, channels and a clear plan.",
    focusArea: "Channel Architecture",
    deliverables: ["Goal alignment", "Channel mix", "Execution roadmap"],
  },
  {
    key: "create",
    title: "Create",
    description: "Content, video and brand assets.",
    focusArea: "Story & Production",
    deliverables: ["Content assets", "Video production", "Brand visuals"],
  },
  {
    key: "launch",
    title: "Launch",
    description: "Publish, rank and reach the right audience.",
    focusArea: "Market Activation",
    deliverables: ["Campaign rollout", "Search visibility", "Audience reach"],
  },
  {
    key: "optimize",
    title: "Optimize",
    description: "Track performance and refine monthly.",
    focusArea: "Compounding Growth",
    deliverables: ["Performance tracking", "Monthly reporting", "Continuous refinement"],
  },
];

export type ServiceMedia = {
  src: string;
  alt: string;
  aspect: "16:10" | "9:16" | "4:5" | "16:9";
  caption: string;
  width: number;
  height: number;
};

export type Service = {
  id: string;
  title: string;
  shortLabel: string;
  description: string;
  icon: "search" | "share" | "person" | "pin" | "video";
  tags: string[];
  outcome: string;
  media: ServiceMedia;
};

export const services: Service[] = [
  {
    id: "seo",
    title: "Search Engine Optimization",
    shortLabel: "SEO & Organic Search",
    description:
      "Keyword and competitor research, on-page and content optimization, and regular ranking and traffic reports.",
    icon: "search",
    tags: ["Keyword & competitor research", "On-page optimization", "Ranking & traffic reports"],
    outcome: "Get found by high-intent searchers",
    media: {
      src: "/images/v2/service-seo-desk.jpg",
      alt: "Studio Craft & Production Capability: Search strategy desk and editorial analytics workspace",
      aspect: "16:10",
      caption: "Studio Craft · Search Strategy & Editorial Analytics",
      width: 1248,
      height: 832,
    },
  },
  {
    id: "social-media",
    title: "Social Media Marketing",
    shortLabel: "Social & Reels",
    description:
      "Content calendars, posts and reels, community management and steady audience growth.",
    icon: "share",
    tags: ["Content calendars", "Posts & reels", "Community management"],
    outcome: "Build daily attention and audience trust",
    media: {
      src: "/images/v2/service-social-reel.jpg",
      alt: "Studio Craft & Production Capability: Vertical 9:16 social media reel filming setup",
      aspect: "9:16",
      caption: "Studio Craft · Vertical 9:16 Reel Production",
      width: 756,
      height: 1344,
    },
  },
  {
    id: "personal-branding",
    title: "Personal Branding",
    shortLabel: "Founder Positioning",
    description:
      "Positioning for founders, experts and leaders, with thought-leadership content and a credible presence.",
    icon: "person",
    tags: ["Founder positioning", "Thought leadership", "Credible digital presence"],
    outcome: "Turn leadership voice into authority",
    media: {
      src: "/images/v2/service-personal-brand.jpg",
      alt: "Studio Craft & Production Capability: Executive interview and speaking lighting setup",
      aspect: "4:5",
      caption: "Studio Craft · Executive Positioning & Interview Lighting",
      width: 864,
      height: 1152,
    },
  },
  {
    id: "google-business",
    title: "Google Business Optimization",
    shortLabel: "Local Maps Visibility",
    description:
      "Profile set-up and optimization, review management and stronger local search visibility.",
    icon: "pin",
    tags: ["Profile setup & optimization", "Review management", "Local search visibility"],
    outcome: "Capture nearby high-intent customers",
    media: {
      src: "/images/v2/service-google-business.jpg",
      alt: "Studio Craft & Production Capability: On-location hospitality and storefront photography shoot",
      aspect: "16:10",
      caption: "Studio Craft · On-Location Storefront & Local Capture",
      width: 1248,
      height: 832,
    },
  },
  {
    id: "video-production",
    title: "Video Production",
    shortLabel: "Reels & Brand Films",
    description:
      "Scripting, shooting support and professional editing: reels, promos and brand films.",
    icon: "video",
    tags: ["Scripting & shooting support", "Reels & promos", "Brand films & editing"],
    outcome: "Tell stories people watch and remember",
    media: {
      src: "/images/v2/service-video-production.jpg",
      alt: "Studio Craft & Production Capability: Cinema camera rig and colour-grading production suite",
      aspect: "16:9",
      caption: "Studio Craft · Cinema Rig & Colour-Grading Suite",
      width: 1344,
      height: 756,
    },
  },
];

export type Differentiator = {
  key: "integrated" | "strategy" | "accountable";
  title: string;
  description: string;
};

export const differentiators: Differentiator[] = [
  {
    key: "integrated",
    title: "Integrated execution",
    description:
      "SEO, social media, branding, Google Business and video are planned as one connected system.",
  },
  {
    key: "strategy",
    title: "Business-focused strategy",
    description:
      "Plans are shaped around your goals, market and budget rather than a fixed template.",
  },
  {
    key: "accountable",
    title: "Direct accountability",
    description:
      "Work directly with Gopi across strategy, creative direction and ongoing refinement.",
  },
];

export const studioCraft = {
  src: "/images/v2/studio-craft-atmosphere.jpg",
  width: 864,
  height: 1152,
  alt: "Behind-the-scenes studio craft and production atmosphere at G Creation",
  caption: "Studio Craft & Production Environment · G Creation",
};

export type ClientMedia = {
  src: string;
  alt: string;
  summary: string;
};

export type Client = {
  name: string;
  category: string;
  sector: "speaking" | "realestate" | "travels" | "holidays";
  dossierStatus: string;
  media?: ClientMedia;
};

export const clients: Client[] = [
  {
    name: "Story Carpet",
    category: "Public speaking",
    sector: "speaking",
    dossierStatus:
      "Verified client partner in public speaking. Client campaign media & case summary pending owner [A-01]/[A-02].",
  },
  {
    name: "Green Carpet",
    category: "Real estate",
    sector: "realestate",
    dossierStatus:
      "Verified client partner in real estate. Client campaign media & case summary pending owner [A-01]/[A-02].",
  },
  {
    name: "SBLT",
    category: "Tour and travels",
    sector: "travels",
    dossierStatus:
      "Verified client partner in tour and travels. Client campaign media & case summary pending owner [A-01]/[A-02].",
  },
  {
    name: "Oyg Holidays",
    category: "Tour and holiday packages",
    sector: "holidays",
    dossierStatus:
      "Verified client partner in tour and holiday packages. Client campaign media & case summary pending owner [A-01]/[A-02].",
  },
];

export type EngagementModel = {
  id: string;
  badge: string;
  title: string;
  description: string;
  highlights: string[];
  featured?: boolean;
};

export const engagementModels: EngagementModel[] = [
  {
    id: "long-term",
    badge: "Ongoing Retainer",
    title: "Long-term partnership",
    description:
      "Ongoing marketing, content and reporting that compound visibility and trust.",
    highlights: [
      "Monthly strategy & growth optimization",
      "Consistent content & channel execution",
      "Transparent monthly performance reporting",
    ],
    featured: true,
  },
  {
    id: "short-term",
    badge: "Focused Sprint",
    title: "Short-term project",
    description:
      "Focused campaigns, launches and video productions with a clear scope and date.",
    highlights: [
      "Defined deliverables & timeline",
      "Campaign launches & brand films",
      "Direct founder-led execution",
    ],
    featured: false,
  },
];

export const contact = {
  heading: "Let's build your growth plan.",
  subheading:
    "Speak directly with the founder about your goals, timeline, and the channels that matter most for your brand.",
  name: "Gopi",
  role: "Founder, G Creation Digital Marketing Agency",
  phone: "+91 9952960393",
  phoneHref: "tel:+919952960393",
  whatsappHref: "https://wa.me/919952960393",
  email: "gopi10896@gmail.com",
  emailHref: "mailto:gopi10896@gmail.com",
};

export const footer = {
  line: "G Creation Digital Marketing Agency",
};
