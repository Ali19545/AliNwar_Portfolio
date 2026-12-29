import type { PortfolioImage } from "@/types/media";

export interface SocialLink {
  id: string;
  platform: string;
  url: string;
}

export interface ContactContent {
  eyebrow: string;
  headline: string;
  introduction: string;
  email?: string;
  whatsappNumber?: string;
  socialLinks: SocialLink[];
}

/** Public editable content only. Never put credentials in site settings. */
export interface SiteSettings {
  designerName: string;
  specialization: string;
  biography: string;
  portrait?: PortfolioImage;
  contactEmail?: string;
  whatsappNumber?: string;
  socialLinks?: SocialLink[];
}
