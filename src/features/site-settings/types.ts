import type { PortfolioImage } from "@/types/media";

/** Public editable content only. Never put credentials in site settings. */
export interface SiteSettings {
  designerName: string;
  specialization: string;
  biography: string;
  portrait?: PortfolioImage;
  contactEmail?: string;
}
