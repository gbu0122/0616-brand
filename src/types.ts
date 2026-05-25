/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface PortfolioItem {
  id: string;
  category: string;
  title: string;
  desc: string;
  metrics: {
    label: string;
    value: string;
    trend: string;
  }[];
  imageSeed: string;
  tag: string;
}

export interface ServicePackage {
  id: string;
  name: string;
  badge?: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  ctaText: string;
  link: string;
  type: 'growth' | 'partnership' | 'static';
}

export interface SuccessStory {
  id: string;
  companyName: string;
  industry: string;
  title: string;
  quote: string;
  author: string;
  position: string;
  beforeValue: string;
  afterValue: string;
  metricName: string;
  tag: string;
}

export interface LeadFormData {
  name: string;
  phone: string;
  industry: string;
  snsLink: string;
  agreed: boolean;
}
