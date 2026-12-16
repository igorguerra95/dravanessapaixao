export type ServiceCategory =
  | 'todas'
  | 'implantes-cirurgias'
  | 'proteses-estetica'
  | 'harmonizacao-prevencao';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  category: Exclude<ServiceCategory, 'todas'>;
  categoryLabel: string;
  summary: string;
  clinicalDetail: string;
  indication: string;
  featured?: boolean;
  iconName:
    | 'scan'
    | 'layers'
    | 'sparkles'
    | 'shield'
    | 'align'
    | 'sun'
    | 'ear';
}

export interface MetricItem {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  label: string;
  context: string;
}

export interface TestimonialItem {
  id: string;
  patientName: string;
  procedure: string;
  outcome: string;
  quote: string;
}

export interface QualificationItem {
  title: string;
  detail: string;
}

export interface ArticleItem {
  id: string;
  title: string;
  category: string;
  summary: string;
  content: string;
  readTime: string;
  publishedAt: string;
  updatedAt: string;
  author: string;
}
