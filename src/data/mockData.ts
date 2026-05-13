export interface Product {
  id: string;
  name: string;
  tagline: string;
  category: 'Platform' | 'Design System' | 'API Solutions' | 'Analytics';
  description: string;
  price: string;
  features: string[];
  metrics: string;
  imageUrl: string;
  badge?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  date: string;
  author: {
    name: string;
    role: string;
    avatar: string;
  };
  image: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
  rating: number;
}

export const BRAND_INFO = {
  name: "Auraflow",
  tagline: "The Premium Digital Engine for Modern Enterprises",
  mission: "We transform fragmented legacy workflows into beautifully organized high-converting digital platforms.",
  address: "742 Evergreen Terrace, Innovation District, Suite 400",
  email: "hello@auraflow.io",
  phone: "+1 (800) 555-AURA"
};

export const PRODUCTS: Product[] = [
  {
    id: "nexus-cloud",
    name: "Nexus Cloud Pro",
    tagline: "Autonomous Workflow Orchestration",
    category: "Platform",
    description: "Connect enterprise microservices with real-time visual logic routing. Zero config required with auto-scaling infrastructure.",
    price: "$299/mo",
    features: [
      "Sub-millisecond data pipelines",
      "End-to-end client workspace isolation",
      "Native SSO & SLA guarantees",
      "Real-time visual node debugger"
    ],
    metrics: "+340% Throughput",
    imageUrl: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&auto=format&fit=crop&q=80",
    badge: "Most Popular"
  },
  {
    id: "aura-ui",
    name: "Aura Component Engine",
    tagline: "Pixel-Perfect Design Tokens",
    category: "Design System",
    description: "A gorgeous, fully accessible design suite equipped with adaptive micro-interactions and dark mode presets.",
    price: "$149/mo",
    features: [
      "Over 450 premium customizable components",
      "Figma to Code token sync via Webhooks",
      "Strict WCAG AAA contrast ready",
      "Ultra lightweight package footprints"
    ],
    metrics: "98% Faster Dev",
    imageUrl: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&auto=format&fit=crop&q=80",
    badge: "New Release"
  },
  {
    id: "pulse-api",
    name: "Pulse Edge Broker",
    tagline: "Hyper-distributed Caching Node",
    category: "API Solutions",
    description: "Route your API traffic through optimized geo-distributed relay centers to slash international response latencies.",
    price: "$499/mo",
    features: [
      "32 Global presence clusters",
      "Instant payload compression algorithms",
      "Advanced Bot Mitigation shield",
      "Granular telemetry streams"
    ],
    metrics: "12ms Global Latency",
    imageUrl: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop&q=80"
  },
  {
    id: "clarity-bi",
    name: "Clarity Deep Intelligence",
    tagline: "Predictive Customer Retention",
    category: "Analytics",
    description: "Translate chaotic session replays into definitive high-probability conversion insights with automated heuristics.",
    price: "$899/mo",
    features: [
      "AI-driven drop-off pattern triggers",
      "One-click cohort generator",
      "Unlimited custom event dimensions",
      "Export directly to standard CRM sinks"
    ],
    metrics: "4.2x ROI Boost",
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80",
    badge: "Enterprise"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    quote: "The visual transformation that Auraflow engineered didn't just update our look—it simplified our user funnel so dramatically that checkout drop-offs fell by 42% in month one.",
    author: "Elena Rostova",
    role: "VP of Digital Growth",
    company: "Stellaris SaaS",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    rating: 5
  },
  {
    id: "2",
    quote: "Gone are the dense technical tables and messy menu items. Our clients rave about the clean layouts and generous whitespace. It instantly positioned us as an enterprise leader.",
    author: "Marcus Thorne",
    role: "Head of Product",
    company: "OmniGrid Systems",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    rating: 5
  },
  {
    id: "3",
    quote: "We were worried about site speed with a redesigned interface, but Auraflow delivered blazing fast load times and absolute mobile perfection.",
    author: "Sarah Jenkins",
    role: "Creative Director",
    company: "Vanguard Studio",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80",
    rating: 5
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "ux-psychology",
    title: "The Psychology of Space: How Generous Layouts Drive Purchase Trust",
    excerpt: "Why dense interfaces trigger cognitive overload, and how modern conversion funnels replace visual friction with effortless scannability.",
    category: "UX Research",
    readTime: "5 min read",
    date: "May 12, 2026",
    author: {
      name: "Dr. Alistair Vance",
      role: "Principal UX Architect",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80"
    },
    image: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=800&auto=format&fit=crop&q=80"
  },
  {
    id: "micro-interactions",
    title: "Micro-interactions That Convert: Turning Clicks Into Delight",
    excerpt: "Small animations build subconscious brand affinity. Here is our breakdown of 10 modern hover transitions used by leading SaaS apps.",
    category: "Design Systems",
    readTime: "7 min read",
    date: "April 28, 2026",
    author: {
      name: "Chloe Chen",
      role: "Interaction Director",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80"
    },
    image: "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=800&auto=format&fit=crop&q=80"
  },
  {
    id: "core-web-vitals",
    title: "Blazing SEO: Rebuilding Enterprise Apps for Perfect Core Web Vitals",
    excerpt: "A deep dive into optimized image formats, layout shift prevention, and semantic CSS structures that yield top search engine discovery.",
    category: "Frontend Dev",
    readTime: "11 min read",
    date: "March 15, 2026",
    author: {
      name: "Devon Tinsley",
      role: "Lead Performance Engineer",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80"
    },
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format&fit=crop&q=80"
  }
];

export const STYLE_GUIDE_TOKENS = {
  colors: [
    { name: "Brand Primary", hex: "#4F46E5", usage: "Primary CTAs, Key Action states, Accents", tailwind: "bg-indigo-600" },
    { name: "Brand Deep", hex: "#0F172A", usage: "Headings, High contrast text, Dark mode backgrounds", tailwind: "bg-slate-900" },
    { name: "Brand Soft Muted", hex: "#F8FAFC", usage: "Generous whitespace backdrops, Inner cards", tailwind: "bg-slate-50" },
    { name: "Success Mint", hex: "#10B981", usage: "Positive conversions, Live Status badges", tailwind: "bg-emerald-500" },
    { name: "Warning Amber", hex: "#F59E0B", usage: "Alert messages, Warning triggers", tailwind: "bg-amber-500" },
    { name: "Subtle Line Slate", hex: "#E2E8F0", usage: "Dividers, Subtle card framing", tailwind: "bg-slate-200" }
  ],
  typography: [
    { level: "Hero Display", size: "text-5xl / text-6xl / text-7xl", weight: "ExtraBold (800)", style: "Tracking tight, clean leading" },
    { level: "Section Header", size: "text-3xl / text-4xl", weight: "Bold (700)", style: "Crisp visibility, clear visual hierarchy" },
    { level: "Body Text", size: "text-base / text-lg", weight: "Regular (400) / Medium (500)", style: "Highly accessible contrast ratio" },
    { level: "Micro-Label", size: "text-xs / text-sm", weight: "SemiBold (600)", style: "Uppercase track-widened tags" }
  ],
  buttons: [
    { name: "Premium Solid CTA", desc: "Rounded padding, soft gradient transition, custom shadow triggers" },
    { name: "Ghost / Outline", desc: "Border transparency support, crisp backdrop highlight on hover" },
    { name: "Micro Interaction Icon", desc: "Smooth rotation and scaling feedback on interactive taps" }
  ]
};

// Representation of the legacy site before redesign to demo transformation
export const LEGACY_SITE_DATA = {
  headerLinks: ["Home Page", "About Us Info", "Product List Matrix", "Downloadable PDF Specs", "Contact Info/Form", "Old Portal Login"],
  heroTitle: "WELCOME TO AURAFLOW SYSTEMS CORPORATE HOME PAGE v3.4",
  heroBody: "Auraflow systems is a multi tier solutions software package designed to facilitate integration across corporate network branches. Please browse the sidebar links or read our text updates below to locate document specifications. For urgent sales dial extension 4.",
  newsTicker: "+++ UPDATE 04/2024: New drivers available for Legacy System Module 8 +++ SITE NOTICE: Scheduled downtime on Friday 2AM +++",
  clunkyFeatures: [
    { title: "Module A-11", desc: "Base platform execution protocol interface unit." },
    { title: "Module B-22", desc: "Database synchronization interface package with ODBC bindings." },
    { title: "Module C-33", desc: "Legacy reporting interface terminal output support." },
    { title: "Module D-44", desc: "Standard administrative backup archiving zip trigger utility." }
  ]
};
