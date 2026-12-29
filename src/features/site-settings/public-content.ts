import type { PortfolioImage } from "@/types/media";
import type { Service } from "@/features/services/types";
import type { ContactContent } from "./types";

/** Client-facing presentation data; no database or browser persistence yet. */
export interface HeroContent {
  heading: string;
  description: string;
  primaryCta: string;
  secondaryCta: string;
  portrait?: PortfolioImage;
  artwork?: PortfolioImage;
}

// export interface AboutContent {
//   heading: string;
//   biography: string;
//   specialization: string;
//   approach: string;
// }
export interface AboutContent {
  eyebrow: string;
  heading: string;
  biography: string;
  specialization: string;
  approach: string;
  portrait?: PortfolioImage;
}

export const heroContent: HeroContent = {
  heading: "Graphic Designer",
  description:
    "I am constantly striving to develop within my field in order to deliver professional designs that help increase sales—that is my primary goal.",
  primaryCta: "Explore My Work",
  secondaryCta: "Let's Work Together",
};

// export const aboutContent: AboutContent = {
//   heading: "About Ali Nwar",
//   biography:
//     "I am Ali Nwar, a logo and visual identity designer. I have extensive experience in this field and am constantly striving to improve, with the goal of creating designs that help companies and brands increase their sales.",
//   specialization: "Logo design & visual identity",
//   approach:
//     "Continual development, purposeful design, and a focus on the goals of each company and brand.",
// };
export const aboutContent: AboutContent = {
  eyebrow: "About Ali Nawar",
  heading: "Designing clear, enduring identities built to grow your business.",
  biography:
    "I am Ali Nawar, a logo and visual identity designer. Over years of focused practice, I have helped companies and emerging brands translate their core value into distinctive visual systems that build trust, stand out in competitive markets, and support sustainable sales growth.",
  specialization: "Logo Design, Visual Identity & Brand Guidelines",
  approach:
    "Strategic clarity first—combining continual craft development with a deep focus on each brand’s commercial goals.",
};

/** Draft descriptions for owner review; the titles are client-provided. */
export const initialServices: Service[] = [
  {
    id: "logo-design",
    title: "Logo Design",
    description:
      "A distinctive, adaptable logo that expresses your brand’s character and gives customers a clear point of recognition.",
  },
  {
    id: "visual-identity",
    title: "Visual Identity",
    description:
      "A cohesive system of color, typography, and visual elements that keeps your brand recognizable across every touchpoint.",
  },
  {
    id: "presentation-design",
    title: "Presentation Design",
    description:
      "Clear, engaging presentations that organize your message and help your audience understand the ideas that matter.",
  },
  {
    id: "brand-guidelines",
    title: "Brand Guidelines",
    description:
      "Practical guidance for using your identity consistently, giving your team a shared reference for everyday design decisions.",
  },
];
/** Editable contact & social configuration ready for future database integration. */
export const contactContent: ContactContent = {
  eyebrow: "Start a Conversation",
  headline: "Have a project in mind?\nLet’s create something meaningful for your brand.",
  introduction:
    "Whether you are launching a new venture or refining an established identity, share a few details about your goals and timeline.",
  email: "",
  whatsappNumber: "201021652153",
  socialLinks: [
    {
      id: "instagram",
      platform: "Instagram",
      url: "https://www.instagram.com/ali_gdesigner/?utm_source=chatgpt.com",
    },
    { id: "behance", platform: "Behance", url: "https://www.behance.net/ainwar" },
    { id: "linkedin", platform: "LinkedIn", url: "https://www.linkedin.com/in/ali-nwar-8a6a2a281" },
    { id: "tiktok", platform: "TikTok", url: "https://www.tiktok.com/@ali_desiger" },
    { id: "snapchat", platform: "Snapchat", url: "https://www.snapchat.com/@ai_nwar" },
  ],
};
