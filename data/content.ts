// All core brand facts, services, differentiators, clients, and contact info
// are sourced directly from the G Creation Agency Profile (2026) brochure.

export const brand = {
  name: "G Creation",
  tagline: "Digital Marketing Agency",
  profileLine: "Agency Profile · 2026",
  year: "2026",
};

export const navigation = [
  { label: "Framework", href: "#framework" },
  { label: "Services", href: "#services" },
  { label: "Why Us", href: "#why-us" },
  { label: "Clients", href: "#clients" },
  { label: "Engagement", href: "#engagement" },
] as const;

export const hero = {
  headline: ["Build the Brand.", "Grow your Business."],
  sub: "Full-service digital marketing that helps brands get found, get trusted and turn attention into customers.",
  pills: ["Strategy-led", "Content-first", "Measurable results"],
  primaryCta: "Start Your Growth Plan",
  secondaryCta: "Explore Services",
};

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

export type Service = {
  id: string;
  title: string;
  shortLabel: string;
  description: string;
  icon: "search" | "share" | "person" | "pin" | "video";
  tags: string[];
  outcome: string;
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
  },
];

export type Differentiator = {
  key: "integrated" | "story" | "strategy" | "reporting" | "reach" | "accountable";
  title: string;
  description: string;
};

export const differentiators: Differentiator[] = [
  {
    key: "integrated",
    title: "Integrated growth",
    description:
      "SEO, social, branding, Google Business and video planned together, so every channel supports the next.",
  },
  {
    key: "story",
    title: "Story-driven content",
    description:
      "Clear, engaging content and video that earns attention and builds trust with your audience.",
  },
  {
    key: "strategy",
    title: "Tailored strategy",
    description:
      "Plans built around your goals, market and budget, never a one-size-fits-all package.",
  },
  {
    key: "reporting",
    title: "Transparent reporting",
    description:
      "Regular updates on activity and performance, so you always know what is working.",
  },
  {
    key: "reach",
    title: "Local to global reach",
    description:
      "Google Business and SEO that put you in front of nearby customers and wider markets.",
  },
  {
    key: "accountable",
    title: "Flexible and accountable",
    description:
      "Direct access to the founder, with short-term projects or long-term partnerships.",
  },
];

export type Outcome = {
  title: string;
  detail: string;
  key: "visibility" | "leads" | "authority" | "performance";
};

export const outcomes: Outcome[] = [
  {
    title: "More visibility",
    detail: "Across search, maps, and social feeds",
    key: "visibility",
  },
  {
    title: "More qualified leads",
    detail: "Turning audience attention into inquiries",
    key: "leads",
  },
  {
    title: "Stronger brand authority",
    detail: "Consistent story, design, and leadership voice",
    key: "authority",
  },
  {
    title: "Measurable performance",
    detail: "Clear monthly reporting tied to real progress",
    key: "performance",
  },
];

export type Client = {
  name: string;
  category: string;
  sector: "speaking" | "realestate" | "travels" | "holidays";
};

export const clients: Client[] = [
  { name: "Story Carpet", category: "Public speaking", sector: "speaking" },
  { name: "Green Carpet", category: "Real estate", sector: "realestate" },
  { name: "SBLT", category: "Tour and travels", sector: "travels" },
  { name: "Oyg Holidays", category: "Tour and holiday packages", sector: "holidays" },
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
  line: "G Creation Digital Marketing Agency · Agency Profile 2026",
  confidential: "Confidential · Built for clarity, trust, and measurable growth.",
};
