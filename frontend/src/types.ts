export interface NavLink {
  href: string;
  label: string;
}

export interface Feature {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export interface Service {
  image: string;
  title: string;
  description: string;
}

export interface HowItWorksStep {
  step: number;
  icon: React.ReactNode;
  title: string;
  description: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  company: string;
  avatar: string;
}

export interface QuoteFormData {
  name: string;
  email: string;
  pickupAddress: string;
  deliveryAddress: string;
  details: string;
}
