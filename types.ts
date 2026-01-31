
export interface SiteContent {
  name: string;
  tagline: string;
  primaryColor: string;
  secondaryColor: string;
  hero: {
    title: string;
    subtitle: string;
    cta: string;
  };
  features: Array<{
    title: string;
    description: string;
    icon: string;
  }>;
  about: {
    title: string;
    content: string;
  };
  testimonials: Array<{
    name: string;
    text: string;
    role: string;
  }>;
  contact: {
    email: string;
    address: string;
    phone: string;
  };
}

export interface GenerationStatus {
  step: 'idle' | 'writing' | 'designing' | 'imaging' | 'ready';
  message: string;
}
