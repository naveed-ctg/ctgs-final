export type PageId = 'home' | 'about' | 'services' | 'invest' | 'mobility' | 'insights' | 'contact' | 'ceo';

export interface ServiceItem {
  id: string;
  title: string;
  tagline: string;
  category: 'advisory' | 'investment' | 'mobility' | 'business' | 'development' | 'partnerships';
  summary: string;
  features: string[];
  deliverables?: string[];
  icon: string;
  badge?: string;
  image?: string;
}

export interface SectorItem {
  id: string;
  number: string;
  title: string;
  description: string;
  image: string;
  highlights?: string[];
}

export interface InvestmentOpportunity {
  id: string;
  title: string;
  location: string;
  category: string;
  image: string;
  description: string;
  metrics?: string;
}

export interface BookItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  coverImage?: string;
  description: string;
  color: string;
  language?: 'English' | 'Arabic';
  arabicTitle?: string;
  arabicSubtitle?: string;
  publishedYear?: string;
  pages?: string;
  keyThemes?: string[];
  tableOfContents?: string[];
  targetAudience?: string;
  quote?: string;
  externalUrl?: string;
  amazonUrl?: string;
}

export interface MobilityProgram {
  id: string;
  country: string;
  region: 'Caribbean' | 'Europe' | 'North America' | 'Middle East';
  programType: 'Citizenship by Investment' | 'Residency by Investment' | 'Golden Visa Programs' | 'Global Mobility Advisory';
  minInvestmentUSD: number;
  processingTimeMonths: string;
  visaFreeCountries: number;
  familyInclusion: string;
  keyBenefits: string[];
  popular?: boolean;
}

export interface ContactFormData {
  fullName: string;
  email: string;
  phone: string;
  companyName?: string;
  serviceInterest: string;
  message: string;
  preferredMethod: 'email' | 'phone' | 'virtual';
  consent: boolean;
  honeypot?: string;
}

export interface NewsInsight {
  id: string;
  title: string;
  subtitle?: string;
  date: string;
  category: string;
  readTime: string;
  summary: string;
  author: string;
  authorRole?: string;
  authorBio?: string;
  image?: string;
  content?: string[];
  keyTakeaways?: string[];
  quote?: string;
  tags?: string[];
}

