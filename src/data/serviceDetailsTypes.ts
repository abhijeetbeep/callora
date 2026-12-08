export interface CapabilityItemDetail {
  id: string;
  title: string;
  description: string;
  features: string[];
}

export interface ServiceUseCaseItem {
  id: string;
  badge: string;
  isVerifiedCaseStudy?: boolean;
  linkedProjectId?: string;
  headline: string;
  challenge: string;
  solution: string;
  benefits: string[];
  image: string;
  imageAlt: string;
  ctaLabel: string;
}

export interface ServiceProcessStep {
  number: string;
  title: string;
  summary: string;
  detail: string;
  deliverable: string;
}

export interface WhyCalloraItem {
  title: string;
  description: string;
}

export interface ServiceFaqItem {
  question: string;
  answer: string;
}

export interface ServiceRichDetail {
  slug: string;
  seoTitle: string;
  seoDescription: string;
  categoryLabel: string;
  heroHeadline: string;
  heroSubtitle: string;
  heroImage: string;
  heroAlt: string;
  introOverview: string;
  introChallenge: string;
  introApproach: string;
  introVisualImage: string;
  introVisualAlt: string;
  introVisualCaption: string;
  showcaseEyebrow: string;
  showcaseHeadline: string;
  showcaseDescription: string;
  showcaseImage: string;
  showcaseAlt: string;
  capabilitiesHeadline: string;
  capabilitiesSubtitle: string;
  capabilities: CapabilityItemDetail[];
  useCases: ServiceUseCaseItem[];
  processSteps: ServiceProcessStep[];
  whyCalloraItems: WhyCalloraItem[];
  whyVisualImage: string;
  whyVisualAlt: string;
  whyVisualBadge: string;
  whyVisualSummary: string;
  faqs: ServiceFaqItem[];
  relatedSlugs: [string, string, string];
  relatedProjectIds: string[];
}
