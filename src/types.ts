export interface ModelCategory {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  examples: string[];
  icon: string;
  colorScheme: {
    badgeBg: string;
    badgeText: string;
    gradientBg: string;
    borderColor: string;
  };
}

export interface BlogUpdate {
  id: string;
  title: string;
  date: string;
  tag: string;
  readTime: string;
  summary: string;
  link: string;
  badge: string;
}

export interface SignupFormData {
  name: string;
  email: string;
  role: string;
  startupName: string;
  stage: string;
  primaryInterest: string;
}

export interface CreditTier {
  stage: string;
  maxCredits: string;
  description: string;
  perks: string[];
}

export interface Gemini4ModelSpec {
  id: string;
  name: string;
  pillClass: string;
  featured?: boolean;
  bestFor: string;
  qualityStars: number; // out of 5
  price: string;
  thinkingLevels: { label: string; isDefault?: boolean }[];
  speedRockets: number; // out of 5, supports .5 increments
  topUseCases: string[];
  availability: string[];
}

export interface EngineeringTeamPersona {
  id: string;
  role: string;
  roleColorClass: string;
  modelName: string;
  avatarKey: 'flash-38' | 'hydrogen' | 'argon' | 'neon' | 'carbon';
  description: string;
  footnote?: string;
  handThem: string;
  featured?: boolean;
}
