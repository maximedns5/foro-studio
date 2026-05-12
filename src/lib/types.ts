export type Theme = "light" | "dark";

export interface NavLink {
  label: string;
  href: string;
}

export interface Service {
  icon: string;
  title: string;
  description: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface Project {
  seed: string;
  tag: string;
  title: string;
}

export interface PricingPlan {
  name: string;
  price: string;
  delivery: string;
  features: string[];
  featured?: boolean;
}

export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  avatarSeed: string;
}

export interface InfoItem {
  icon: string;
  label: string;
  value: string;
}
