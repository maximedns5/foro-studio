import type {
  NavLink,
  Service,
  ProcessStep,
  Project,
  PricingPlan,
  Testimonial,
  InfoItem,
} from "./types";

export const NAV_LINKS: NavLink[] = [
  { label: "Services",      href: "#services" },
  { label: "Work",          href: "#work" },
  { label: "Pricing",       href: "#pricing" },
  { label: "Contact",       href: "#contact" },
];

export const CLIENTS = [
  "Berger Physiotherapy",
  "Fontaine Law Firm",
  "Atelier Moreau Architecture",
  "Dr. Petit & Partners",
  "Lacroix Advisory",
  "Studio Renaud Design",
];

export const SERVICES: Service[] = [
  {
    icon: "pen-tool",
    title: "Custom Design",
    description:
      "No recognisable templates. We craft a visual identity unique to your practice — one that sets you apart from every competitor.",
  },
  {
    icon: "file-text",
    title: "Copywriting Included",
    description:
      "We write every word — hero headlines, service pages, about section. You review and approve. Your voice, our craft.",
  },
  {
    icon: "search",
    title: "Local SEO & Performance",
    description:
      "Targeted local search ranking, mobile optimisation, and a PageSpeed score above 90 so clients find you first.",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: "01",
    title: "Discovery Call",
    description:
      "30 free minutes. We understand your practice, goals, and target clients — and we make sure we're the right fit.",
  },
  {
    number: "02",
    title: "Brief & Mockup",
    description:
      "You receive a visual proposal within 48 hours. We iterate until you're completely satisfied. No surprises at delivery.",
  },
  {
    number: "03",
    title: "Development",
    description:
      "Design integration, content, go-live. Your site is built and deployed in 10 working days, guaranteed.",
  },
  {
    number: "04",
    title: "Handover & Support",
    description:
      "Training, post-launch adjustments, and 30-day support included. You're never left on your own.",
  },
];

export const PROJECTS: Project[] = [
  { seed: "kine-paris11",     tag: "Physiotherapy · Paris 11th", title: "Berger Physiotherapy Clinic" },
  { seed: "avocat-lyon2",     tag: "Legal · Lyon 2nd",           title: "Fontaine & Associates" },
  { seed: "archi-bordeaux",   tag: "Architecture · Bordeaux",    title: "Atelier Moreau Architecture" },
  { seed: "consult-paris8",   tag: "Consulting · Paris 8th",     title: "Lacroix Advisory" },
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    name: "Essential",
    price: "790",
    delivery: "7 working days",
    features: [
      "3–4 pages",
      "Custom design",
      "Mobile-ready",
      "Contact form",
    ],
  },
  {
    name: "Premium",
    price: "1,490",
    delivery: "10 working days",
    features: [
      "5–7 pages",
      "Full on-page SEO",
      "Google My Business",
      "Copywriting included",
      "2 revision rounds",
    ],
    featured: true,
  },
  {
    name: "Prestige",
    price: "2,490",
    delivery: "14 working days",
    features: [
      "8+ pages",
      "Blog integration",
      "Premium animations",
      "3-month maintenance",
      "Priority support",
    ],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "As an independent physio, I had zero online presence. Forō Studio delivered a stunning site in under two weeks. New patients now find me directly on Google.",
    name: "Sophie Berger",
    role: "Physiotherapist · Paris 11th",
    avatarSeed: "sophie-b",
  },
  {
    quote:
      "I needed a site worthy of my law firm. The result is elegant, fast, and the copywriting was perfectly tailored to the legal world. Highly professional.",
    name: "Thomas Fontaine",
    role: "Lawyer · Lyon 2nd",
    avatarSeed: "thomas-f",
  },
  {
    quote:
      "The process was seamless. Call on Monday, mockup on Wednesday, live the following Friday. Exactly what I needed to relaunch after my career change.",
    name: "Claire Moreau",
    role: "Architect · Bordeaux",
    avatarSeed: "claire-m",
  },
];

export const CONTACT_INFO: InfoItem[] = [
  { icon: "map-pin",  label: "Location",        value: "Paris, France · 100% remote possible" },
  { icon: "mail",     label: "Email",            value: "hello@foro-studio.com" },
  { icon: "clock",    label: "Response time",    value: "Within 24 business hours" },
  { icon: "phone",    label: "Discovery call",   value: "30 min · Free · No commitment" },
];

export const SECTORS = [
  { value: "medical",       label: "Medical" },
  { value: "legal",         label: "Legal" },
  { value: "architecture",  label: "Architecture" },
  { value: "consulting",    label: "Consulting" },
  { value: "other",         label: "Other" },
];

export const FOOTER_NAV = {
  navigate: [
    { label: "Services",      href: "#services" },
    { label: "Work",          href: "#work" },
    { label: "Pricing",       href: "#pricing" },
    { label: "Contact",       href: "#contact" },
  ],
  legal: [
    { label: "Legal Notice",  href: "#" },
    { label: "Terms",         href: "#" },
    { label: "Privacy",       href: "#" },
    { label: "Cookies",       href: "#" },
  ],
  follow: [
    { label: "LinkedIn",      href: "#" },
    { label: "Instagram",     href: "#" },
    { label: "Dribbble",      href: "#" },
  ],
};
