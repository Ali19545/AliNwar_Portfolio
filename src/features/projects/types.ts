import type { PortfolioImage } from "@/types/media";

export interface CaseStudySection {
  id: string;
  heading?: string;
  body?: string;
  images?: CaseStudyImage[];
}

export interface CaseStudyImage extends PortfolioImage {
  caption?: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  summary?: string;
  categoryIds?: string[];
  cover?: PortfolioImage;
  caseStudy?: CaseStudySection[];
  client?: string;
  introduction?: string;
  challenge?: string;
  concept?: string;
  approach?: string;
  outcome?: string;
  mainImage?: CaseStudyImage;
  images?: CaseStudyImage[];
  externalLink?: { label?: string; url: string };
  cta?: { label: string; url: string };
  year?: number;
  composition?: "square" | "landscape" | "wide" | "portrait";
  visualWeight?: "standard" | "featured";
  isSample?: boolean;
}
