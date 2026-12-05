export type PageRoute =
  | '/'
  | '/about'
  | '/services'
  | '/process'
  | '/faq'
  | '/contact'
  | '/leads';

export type SectorOption =
  | 'Restaurants & Cafés'
  | 'Boutique Hotels'
  | 'Real Estate'
  | 'Clinics & Services'
  | 'Other';

export interface NavigateOptions {
  improvementArea?: string;
  tierInterest?: string;
  sector?: SectorOption;
}

export interface IllustrativeFinding {
  id: string;
  lens: string;
  sectorRelevance: SectorOption[];
  observation: string;
  fix: string;
  dossierExcerpt: {
    beforeLabel: string;
    beforeText: string;
    afterLabel: string;
    afterText: string;
  };
}

export interface ServicePillar {
  number: string;
  title: string;
  summary: string;
  deliverables: string[];
}

export interface ProcessStep {
  number: string;
  days: string;
  title: string;
  description: string;
  deliverableDetail: string;
}

export interface EngagementTier {
  number: string;
  name: string;
  rateLabel: string;
  rateValue: string;
  recommended?: boolean;
  description: string;
  features: string[];
  defaultImprovement: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}
