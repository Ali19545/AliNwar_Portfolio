import type { PortfolioImage } from "@/types/media";
import type { Service } from "@/features/services/types";

/** Client-facing presentation data; no database or browser persistence yet. */
export interface HeroContent {
  heading: string;
  description: string;
  primaryCta: string;
  secondaryCta: string;
  portrait?: PortfolioImage;
  artwork?: PortfolioImage;
}

export interface AboutContent {
  heading: string;
  biography: string;
  specialization: string;
  approach: string;
}

export const heroContent: HeroContent = {
  heading: "Graphic Designer",
  description:
    "I am constantly striving to develop within my field in order to deliver professional designs that help increase sales—that is my primary goal.",
  primaryCta: "Explore My Work",
  secondaryCta: "Let's Work Together",
};

export const aboutContent: AboutContent = {
  heading: "About Ali Nawar",
  biography:
    "I am Ali Nawar, a logo and visual identity designer. I have extensive experience in this field and am constantly striving to improve, with the goal of creating designs that help companies and brands increase their sales.",
  specialization: "Logo design & visual identity",
  approach:
    "Continual development, purposeful design, and a focus on the goals of each company and brand.",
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
