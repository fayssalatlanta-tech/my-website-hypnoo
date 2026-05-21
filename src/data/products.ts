export type ProductCategory = "hypnosis" | "binaural" | "focus-music";

export type Product = {
  slug: string;
  title: string;
  subtitle: string;
  category: ProductCategory;
  categoryLabel: string;
  price: number;
  originalPrice?: number;
  description: string;
  features: string[];
  frequency?: string;
  duration: string;
  previewUrl?: string;
  gumroadUrl: string;
  isFeatured?: boolean;
  isBundle?: boolean;
};

export const CATEGORY_OPTIONS: { value: ProductCategory | "all"; label: string }[] = [
  { value: "all", label: "All Products" },
  { value: "hypnosis", label: "Hypnosis Sessions" },
  { value: "binaural", label: "Binaural Tech" },
  { value: "focus-music", label: "Focus & Productivity" },
];

export const products: Product[] = [
  // ── Hypnosis Sessions ──────────────────────────────────────────
  {
    slug: "destroy-self-doubt",
    title: "Destroy Self-Doubt",
    subtitle: "Neural Override Protocol",
    category: "hypnosis",
    categoryLabel: "Hypnosis Session",
    price: 29.99,
    description:
      "A deep hypnotic session engineered to dismantle limiting belief architectures and install unshakeable self-trust at the subconscious level.",
    features: [
      "45-minute guided hypnosis with binaural underlayer",
      "Theta-wave induction for deep subconscious access",
      "Progressive belief-rewrite protocol",
      "Integration prompts PDF included",
    ],
    frequency: "Theta (4-8 Hz)",
    duration: "45 min",
    gumroadUrl: "https://gumroad.com/l/YOUR_PRODUCT_1",
    isFeatured: true,
  },
  {
    slug: "sleep-reprogramming",
    title: "Sleep Reprogramming",
    subtitle: "Overnight Neural Patch",
    category: "hypnosis",
    categoryLabel: "Hypnosis Session",
    price: 24.99,
    description:
      "Designed for nightly use. This session activates during your sleep cycle to rewrite legacy mental code while your conscious firewall is offline.",
    features: [
      "60-minute sleep-optimized hypnosis",
      "Delta-wave entrainment for deep sleep integration",
      "Whispered affirmation layering technique",
      "Safe fade-out — won't disrupt sleep cycles",
    ],
    frequency: "Delta (0.5-4 Hz)",
    duration: "60 min",
    gumroadUrl: "https://gumroad.com/l/YOUR_PRODUCT_2",
  },
  {
    slug: "confidence-override",
    title: "Confidence Override",
    subtitle: "Identity Architecture Upgrade",
    category: "hypnosis",
    categoryLabel: "Hypnosis Session",
    price: 29.99,
    description:
      "Collapse the gap between who you are and who you want to be. This protocol targets core identity structures and installs confidence at the root level.",
    features: [
      "40-minute deep trance session",
      "Alpha-Theta crossover technique",
      "Future-self visualization protocol",
      "Post-session anchoring guide (PDF)",
    ],
    frequency: "Alpha-Theta (6-10 Hz)",
    duration: "40 min",
    gumroadUrl: "https://gumroad.com/l/YOUR_PRODUCT_3",
    isFeatured: true,
  },
  {
    slug: "anxiety-dissolve",
    title: "Anxiety Dissolve",
    subtitle: "Nervous System Reset",
    category: "hypnosis",
    categoryLabel: "Hypnosis Session",
    price: 24.99,
    description:
      "A calming neural reset that targets anxiety loops at their source. Deactivate fight-or-flight overreaction and restore baseline calm.",
    features: [
      "35-minute guided session",
      "Vagal tone optimization through breathwork + suggestion",
      "Amygdala desensitization protocol",
      "Emergency 5-min quick-calm bonus track",
    ],
    frequency: "Alpha (8-12 Hz)",
    duration: "35 min",
    gumroadUrl: "https://gumroad.com/l/YOUR_PRODUCT_4",
  },

  // ── Binaural Tech ──────────────────────────────────────────────
  {
    slug: "gamma-focus-40hz",
    title: "Gamma Focus 40Hz",
    subtitle: "Peak Cognitive Performance",
    category: "binaural",
    categoryLabel: "Binaural Tech",
    price: 14.99,
    description:
      "Pure 40Hz gamma binaural stimulation — the frequency associated with peak focus, enhanced memory, and heightened cognitive processing.",
    features: [
      "30-minute pure binaural tone session",
      "Calibrated 40Hz gamma frequency",
      "Minimal ambient padding — pure signal",
      "Ideal for study, deep work, or creative tasks",
    ],
    frequency: "Gamma (40 Hz)",
    duration: "30 min",
    gumroadUrl: "https://gumroad.com/l/YOUR_PRODUCT_5",
    isFeatured: true,
  },
  {
    slug: "theta-healing-waves",
    title: "Theta Healing Waves",
    subtitle: "Deep Meditation Entrainment",
    category: "binaural",
    categoryLabel: "Binaural Tech",
    price: 14.99,
    description:
      "Theta-frequency binaural beats designed to induce deep meditative states, enhance creativity, and facilitate emotional processing.",
    features: [
      "45-minute theta entrainment",
      "6Hz carrier frequency with gentle ambient wash",
      "Perfect for meditation, journaling, or pre-sleep",
      "Headphones required for binaural effect",
    ],
    frequency: "Theta (6 Hz)",
    duration: "45 min",
    gumroadUrl: "https://gumroad.com/l/YOUR_PRODUCT_6",
  },
  {
    slug: "alpha-relaxation-protocol",
    title: "Alpha Relaxation Protocol",
    subtitle: "Stress Dissolution Frequency",
    category: "binaural",
    categoryLabel: "Binaural Tech",
    price: 12.99,
    description:
      "10Hz alpha binaural beats to dissolve tension, reduce cortisol, and promote calm alertness. Your daily mental reset button.",
    features: [
      "25-minute alpha session",
      "10Hz frequency — calm alertness sweet spot",
      "Light nature soundscape overlay",
      "Use during breaks or post-work wind-down",
    ],
    frequency: "Alpha (10 Hz)",
    duration: "25 min",
    gumroadUrl: "https://gumroad.com/l/YOUR_PRODUCT_7",
  },

  // ── Focus & Productivity Music ─────────────────────────────────
  {
    slug: "deep-work-mode",
    title: "Deep Work Mode",
    subtitle: "Engineered Focus Soundtrack",
    category: "focus-music",
    categoryLabel: "Focus & Productivity",
    price: 9.99,
    description:
      "Ambient electronic soundscape with embedded isochronic tones — designed to lock you into flow state for extended deep work sessions.",
    features: [
      "90-minute continuous mix",
      "Embedded isochronic pulses (non-intrusive)",
      "No lyrics, no distractions",
      "Loopable for all-day focus",
    ],
    frequency: "Beta-Gamma (14-40 Hz)",
    duration: "90 min",
    gumroadUrl: "https://gumroad.com/l/YOUR_PRODUCT_8",
    isFeatured: true,
  },
  {
    slug: "flow-state-ambient",
    title: "Flow State Ambient",
    subtitle: "Creative Work Companion",
    category: "focus-music",
    categoryLabel: "Focus & Productivity",
    price: 9.99,
    description:
      "Textured ambient music with subtle alpha-wave binaural undertones. Designed for creative tasks — writing, design, coding.",
    features: [
      "60-minute ambient session",
      "Alpha-frequency binaural underlayer",
      "Organic textures + soft synths",
      "Optimized for creative flow",
    ],
    frequency: "Alpha (10 Hz)",
    duration: "60 min",
    gumroadUrl: "https://gumroad.com/l/YOUR_PRODUCT_9",
  },
  {
    slug: "study-boost-lofi",
    title: "Study Boost Lo-Fi",
    subtitle: "Cognitive Enhancement Beats",
    category: "focus-music",
    categoryLabel: "Focus & Productivity",
    price: 9.99,
    description:
      "Lo-fi beats layered with subtle gamma binaural frequencies. Familiar enough to keep you comfortable, enhanced enough to boost retention.",
    features: [
      "120-minute study session",
      "Lo-fi hip-hop with 40Hz gamma sublayer",
      "Pomodoro-friendly chapter marks",
      "Calm energy — no crash",
    ],
    frequency: "Gamma (40 Hz)",
    duration: "120 min",
    gumroadUrl: "https://gumroad.com/l/YOUR_PRODUCT_10",
  },

  // ── Bundles ────────────────────────────────────────────────────
  {
    slug: "full-neural-upgrade-pack",
    title: "Full Neural Upgrade Pack",
    subtitle: "Complete System Override",
    category: "hypnosis",
    categoryLabel: "Bundle",
    price: 99.99,
    originalPrice: 149.99,
    description:
      "Every product in one package. All hypnosis sessions, all binaural tracks, all focus music — the complete neural architecture upgrade.",
    features: [
      "All 4 hypnosis sessions included",
      "All 3 binaural tech tracks included",
      "All 3 focus & productivity albums included",
      "Future updates included free",
      "Save over $50 vs individual purchase",
    ],
    duration: "10+ hours total",
    gumroadUrl: "https://gumroad.com/l/YOUR_BUNDLE_1",
    isFeatured: true,
    isBundle: true,
  },
  {
    slug: "productivity-stack",
    title: "Productivity Stack",
    subtitle: "Work Performance Bundle",
    category: "focus-music",
    categoryLabel: "Bundle",
    price: 39.99,
    originalPrice: 54.96,
    description:
      "The ultimate work performance bundle: Gamma Focus 40Hz + Deep Work Mode + Flow State Ambient + Study Boost Lo-Fi. Everything you need for peak output.",
    features: [
      "4 tracks optimized for work & study",
      "Binaural + isochronic focus tech",
      "5+ hours of content",
      "Save 27% vs individual",
    ],
    duration: "5+ hours total",
    gumroadUrl: "https://gumroad.com/l/YOUR_BUNDLE_2",
    isBundle: true,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(category: ProductCategory | "all"): Product[] {
  if (category === "all") return products;
  return products.filter((p) => p.category === category);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.isFeatured);
}

export function getRelatedProducts(currentSlug: string, limit = 3): Product[] {
  const current = getProductBySlug(currentSlug);
  if (!current) return products.slice(0, limit);
  return products
    .filter((p) => p.slug !== currentSlug && p.category === current.category)
    .slice(0, limit);
}
