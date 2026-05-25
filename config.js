/**
 * ═══════════════════════════════════════════════════════════════════
 *  AURUM — Premium Business Website Template
 *  Edit everything below. No need to touch HTML/CSS/JS files.
 * ═══════════════════════════════════════════════════════════════════
 */

/* ─── IMAGES — Paste your image URLs here only ────────────────────── */
const IMAGES = {
  heroDesktop:
    "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1920&q=80",
  heroMobile:
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
  aboutImage:
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80",
  ogCover:
    "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&q=80",

  serviceImages: [
    "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80",
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
    "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80",
    "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&q=80",
  ],

  galleryImages: [
    "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1200&q=80",
    "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&q=80",
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80",
    "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80",
    "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=800&q=80",
  ],

  testimonialAvatars: [
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
    "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
    "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&q=80",
  ],

  trainerImages: [
    "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&q=80",
    "https://images.unsplash.com/photo-1548690312-609cde9811f6?w=600&q=80",
    "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600&q=80",
  ],
};

const SITE_CONFIG = {
  /* ─── Brand ───────────────────────────────────────────────────── */
  brand: {
    name: "Aurum",
    tagline: "Elevate Your Vision",
    logoText: "AURUM",
    footerText: "Crafted for brands that demand excellence.",
    year: new Date().getFullYear(),
  },

  /* ─── Colors (CSS custom properties) ────────────────────────────── */
  colors: {
    bgPrimary: "#08080a",
    bgSecondary: "#0f0f12",
    bgElevated: "#16161a",
    bgCard: "rgba(255, 255, 255, 0.03)",
    textPrimary: "#f4f2ef",
    textSecondary: "#9a9690",
    textMuted: "#5c5955",
    accent: "#c4a574",
    accentHover: "#d4b88a",
    accentMuted: "rgba(196, 165, 116, 0.15)",
    border: "rgba(255, 255, 255, 0.08)",
    borderHover: "rgba(255, 255, 255, 0.15)",
    glow: "rgba(196, 165, 116, 0.25)",
    gradientStart: "#1a1814",
    gradientEnd: "#08080a",
  },

  /* ─── Typography (Google Fonts) ───────────────────────────────── */
  fonts: {
    display: "Cormorant Garamond",
    heading: "Syne",
    body: "Manrope",
  },

  /* ─── SEO — Home Page ─────────────────────────────────────────── */
  seo: {
    home: {
      title: "Aurum — Premium Business Template",
      description:
        "A cinematic luxury business website template for modern brands, agencies, studios, and elite businesses.",
      url: "https://yourdomain.com/",
    },
    gallery: {
      title: "Gallery — Aurum Premium Template",
      description:
        "Explore our curated visual gallery. Premium imagery and cinematic presentation.",
      url: "https://yourdomain.com/gallery.html",
    },
  },

  /* ─── Navigation ──────────────────────────────────────────────── */
  nav: {
    links: [
      { label: "About", href: "#about" },
      { label: "Services", href: "#services" },
      { label: "Gallery", href: "gallery.html" },
      { label: "Pricing", href: "#pricing" },
      { label: "Contact", href: "#contact" },
    ],
    cta: {
      label: "Get Started",
      href: "#contact",
    },
  },

  /* ─── Hero ────────────────────────────────────────────────────── */
  hero: {
    eyebrow: "Premium Business Template",
    title: "Where Vision",
    titleAccent: "Meets Excellence",
    subtitle:
      "A cinematic digital experience built for brands that refuse to blend in. Adaptable, luxurious, and conversion-focused.",
    primaryCta: { label: "Start Your Journey", href: "#contact" },
    secondaryCta: { label: "Explore Services", href: "#services" },
    scrollHint: "Scroll to discover",
  },

  /* ─── About ───────────────────────────────────────────────────── */
  about: {
    eyebrow: "About",
    title: "Built for Brands That Lead",
    description:
      "Aurum is a flexible premium template designed for gyms, agencies, cafes, creators, startups, and luxury brands. Every detail is engineered for clarity, trust, and conversion.",
    secondaryText:
      "Minimal by design. Powerful by intention. Your story deserves a stage that feels as refined as your offering.",
    imageAlt: "Premium brand environment",
    features: [
      { title: "Adaptable", text: "Works across industries without feeling generic." },
      { title: "Conversion-Ready", text: "Strategic layouts that guide visitors to action." },
      { title: "Cinematic", text: "Motion and depth that feel expensive, not loud." },
    ],
    cta: { label: "Learn More", href: "#services" },
  },

  /* ─── Services ────────────────────────────────────────────────── */
  services: {
    eyebrow: "Services",
    title: "What We Deliver",
    subtitle: "Curated offerings designed to elevate every touchpoint of your brand.",
    items: [
      {
        number: "01",
        title: "Brand Strategy",
        description:
          "Position your business with clarity and authority in a crowded market.",
      },
      {
        number: "02",
        title: "Digital Experience",
        description:
          "Cinematic interfaces that convert visitors into loyal clients.",
      },
      {
        number: "03",
        title: "Creative Direction",
        description:
          "Visual systems that feel cohesive, premium, and unmistakably yours.",
      },
      {
        number: "04",
        title: "Growth Systems",
        description:
          "Scalable frameworks built for long-term performance and scale.",
      },
    ],
  },

  /* ─── Stats ───────────────────────────────────────────────────── */
  stats: {
    eyebrow: "Impact",
    title: "Numbers That Speak",
    items: [
      { value: "150", suffix: "+", label: "Projects Delivered" },
      { value: "98", suffix: "%", label: "Client Satisfaction" },
      { value: "12", suffix: "+", label: "Years Experience" },
      { value: "40", suffix: "+", label: "Industry Awards" },
    ],
  },

  /* ─── Gallery Preview (Home — uses first 3 URLs from IMAGES.galleryImages) */
  galleryPreview: {
    eyebrow: "Gallery",
    title: "Visual Excellence",
    subtitle: "A glimpse into the aesthetic standard we uphold.",
    cta: { label: "View Full Gallery", href: "gallery.html" },
    previewCount: 3,
    altTexts: ["Gallery image 1", "Gallery image 2", "Gallery image 3"],
  },

  /* ─── Gallery Page (images from IMAGES.galleryImages) ──────────── */
  gallery: {
    eyebrow: "Gallery",
    title: "Curated Visuals",
    subtitle: "Every frame composed with intention and restraint.",
    backHome: { label: "Back to Home", href: "index.html" },
    items: [
      { alt: "Premium visual 1", caption: "Atmosphere" },
      { alt: "Premium visual 2", caption: "Detail" },
      { alt: "Premium visual 3", caption: "Space" },
      { alt: "Premium visual 4", caption: "Texture" },
      { alt: "Premium visual 5", caption: "Light" },
      { alt: "Premium visual 6", caption: "Form" },
    ],
  },

  /* ─── Testimonials (avatars from IMAGES.testimonialAvatars) ───── */
  testimonials: {
    eyebrow: "Testimonials",
    title: "Trusted by Leaders",
    items: [
      {
        quote:
          "The level of polish is extraordinary. Our conversion rate improved within weeks of launch.",
        name: "Elena Vasquez",
        role: "Creative Director",
        company: "Studio Meridian",
      },
      {
        quote:
          "Finally a template that feels expensive without being overdesigned. Our clients notice immediately.",
        name: "James Okonkwo",
        role: "Founder",
        company: "Apex Collective",
      },
      {
        quote:
          "Cinematic, minimal, and perfectly adaptable. Exactly what a premium brand needs.",
        name: "Sofia Laurent",
        role: "Brand Strategist",
        company: "Maison Noir",
      },
    ],
  },

  /* ─── Pricing / Subscription ──────────────────────────────────── */
  pricing: {
    eyebrow: "Membership",
    title: "Choose Your Plan",
    subtitle: "Flexible commitment. Premium value at every tier.",
    plans: [
      {
        id: "monthly",
        name: "Monthly",
        price: 0,
        period: "per month",
        description: "Full access with monthly flexibility.",
        features: [
          "All premium features",
          "Priority support",
          "Monthly updates",
          "Cancel anytime",
        ],
        featured: false,
        cta: { label: "Get Started", href: "#contact" },
      },
      {
        id: "quarterly",
        name: "Quarterly",
        price: 0,
        period: "per quarter",
        description: "Best balance of value and commitment.",
        features: [
          "Everything in Monthly",
          "Dedicated onboarding",
          "Quarterly strategy review",
          "Early feature access",
        ],
        featured: true,
        cta: { label: "Get Started", href: "#contact" },
      },
      {
        id: "yearly",
        name: "Yearly",
        price: 0,
        period: "per year",
        description: "Maximum value for long-term partners.",
        features: [
          "Everything in Quarterly",
          "Annual brand audit",
          "VIP support channel",
          "Exclusive resources",
        ],
        featured: false,
        cta: { label: "Get Started", href: "#contact" },
      },
    ],
  },

  /* ─── FAQ ─────────────────────────────────────────────────────── */
  faq: {
    eyebrow: "FAQ",
    title: "Common Questions",
    items: [
      {
        question: "Can I customize this template for my industry?",
        answer:
          "Absolutely. Aurum is built as a flexible premium foundation. Edit config.js to update all text, colors, links, and image URLs without touching the core code.",
      },
      {
        question: "Is the template mobile optimized?",
        answer:
          "Yes. Every section uses dedicated mobile and desktop spacing, typography scaling, and layout optimizations — not simply scaled-down desktop views.",
      },
      {
        question: "How do I update images?",
        answer:
          "Open config.js and paste your image links in the IMAGES section at the top. Hero, gallery, services, avatars, and more all load from those URLs automatically.",
      },
      {
        question: "What technologies does this template use?",
        answer:
          "Pure HTML, CSS, and JavaScript. No frameworks required. Fast loading, clean code, and easy deployment anywhere.",
      },
    ],
  },

  /* ─── CTA Banner ──────────────────────────────────────────────── */
  ctaBanner: {
    title: "Ready to Elevate Your Brand?",
    subtitle:
      "Join businesses that demand excellence. Start your premium digital presence today.",
    primaryCta: { label: "Start Now", href: "#contact" },
    secondaryCta: { label: "View Pricing", href: "#pricing" },
  },

  /* ─── Contact ─────────────────────────────────────────────────── */
  contact: {
    eyebrow: "Contact",
    title: "Let's Connect",
    subtitle: "Share your vision. We'll help you bring it to life.",
    email: "hello@yourbrand.com",
    phone: "+1 (000) 000-0000",
    address: "Your City, Country",
    form: {
      namePlaceholder: "Your Name",
      emailPlaceholder: "Email Address",
      messagePlaceholder: "Tell us about your project",
      submitLabel: "Send Message",
      successMessage: "Thank you. We'll be in touch shortly.",
    },
  },

  /* ─── Social Links ────────────────────────────────────────────── */
  social: [
    { label: "Instagram", href: "https://instagram.com", icon: "instagram" },
    { label: "LinkedIn", href: "https://linkedin.com", icon: "linkedin" },
    { label: "Twitter", href: "https://twitter.com", icon: "twitter" },
  ],

  /* ─── Footer Navigation ───────────────────────────────────────── */
  footer: {
    columns: [
      {
        title: "Navigate",
        links: [
          { label: "About", href: "#about" },
          { label: "Services", href: "#services" },
          { label: "Gallery", href: "gallery.html" },
          { label: "Pricing", href: "#pricing" },
        ],
      },
      {
        title: "Connect",
        links: [
          { label: "Contact", href: "#contact" },
          { label: "FAQ", href: "#faq" },
        ],
      },
    ],
  },
};
