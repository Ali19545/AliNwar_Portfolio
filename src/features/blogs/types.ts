import type { PortfolioImage } from "@/types/media";

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  publishedAt: string;
  readTimeMinutes?: number;
  cover?: PortfolioImage;
  isPublished?: boolean;
  isSample?: boolean;
}
