export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
  features: string[];
}

export interface Offer {
  id: string;
  title: string;
  audience: string;
  startingAt: string;
  includes: string[];
  demoUrl?: string;
}

export interface Step {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface Project {
  id: string;
  kind: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  tags: string[];
  link?: { href: string; label: string };
}
