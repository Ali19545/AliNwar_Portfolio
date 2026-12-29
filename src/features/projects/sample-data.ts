import forma from "@/assets/sample-forma.asset.json";
import northline from "@/assets/sample-northline.asset.json";
import perspective from "@/assets/sample-perspective.asset.json";
import edition from "@/assets/sample-edition.asset.json";
import type { Category } from "@/features/categories/types";
import type { Project } from "./types";

/** Temporary fictional content only. Replace these records with managed content later. */
export const sampleCategories: Category[] = [
  { id: "logos", name: "Logos", slug: "logos" },
  { id: "identity", name: "Visual Identity", slug: "visual-identity" },
  { id: "presentations", name: "Presentations", slug: "presentations" },
  { id: "guidelines", name: "Brand Guidelines", slug: "brand-guidelines" },
];

export const sampleProjects: Project[] = [
  {
    id: "northline",
    slug: "northline",
    title: "Northline Studio",
    client: "Northline Architecture",
    summary: "A considered visual language for an architectural practice.",
    introduction:
      "Northline Studio needed a restrained, structural identity system capable of framing large-scale architectural monographs without competing with their built work.",
    challenge:
      "Existing materials relied on generic templates that diluted the studio's precision-driven ethos and created inconsistency across pitch decks, site signage, and print portfolios.",
    concept:
      "Inspired by architectural grid lines and drafted elevations, the identity pairs razor-sharp typographic rules with tactile uncoated paper stocks and deep navy ink.",
    approach:
      "We established a modular proportion system governing every touchpoint—from the custom wordmark geometry to stationery margins and digital presentation templates.",
    outcome:
      "A cohesive, timeless brand system that elevated client proposals and gave the studio an unmistakable editorial presence across print and digital channels.",
    categoryIds: ["identity"],
    year: 2026,
    composition: "landscape",
    visualWeight: "featured",
    cover: {
      url: northline.url,
      alt: "Fictional Northline stationery and architectural identity sample",
      width: 1472,
      height: 1104,
    },
    images: [
      {
        url: edition.url,
        alt: "Editorial grid and typographic hierarchy specification",
        caption: "Modular grid system and typographic scale applied to print monographs.",
        width: 1152,
        height: 1440,
      },
      {
        url: forma.url,
        alt: "Minimalist monogram stamp detail",
        caption: "Secondary geometric mark embossed on heavyweight cotton stock.",
        width: 1024,
        height: 1024,
      },
    ],
    externalLink: {
      label: "View Brand Guidelines Preview",
      url: "https://example.com",
    },
    caseStudy: [],
    isSample: true,
  },

  {
    id: "forma",
    slug: "forma",
    title: "Forma",
    summary: "A simple mark built around structure and recognition.",
    categoryIds: ["logos"],
    year: 2026,
    composition: "square",
    cover: {
      url: forma.url,
      alt: "Fictional Forma geometric monogram sample on ivory paper",
      width: 1024,
      height: 1024,
    },
    caseStudy: [],
    isSample: true,
  },
  {
    id: "edition",
    slug: "edition",
    title: "Edition — Brand Manual",
    summary: "An editorial reference for a consistent brand expression.",
    categoryIds: ["guidelines"],
    composition: "portrait",
    cover: {
      url: edition.url,
      alt: "Fictional Edition brand manual cover and typography spread sample",
      width: 1152,
      height: 1440,
    },
    caseStudy: [],
    isSample: true,
  },
  {
    id: "perspective",
    slug: "perspective",
    title: "A New Perspective",
    summary: "A clear narrative, translated into a purposeful presentation.",
    categoryIds: ["presentations"],
    year: 2026,
    composition: "wide",
    visualWeight: "featured",
    cover: {
      url: perspective.url,
      alt: "Fictional Perspective presentation slides with illustrative sample charts",
      width: 1600,
      height: 900,
    },
    caseStudy: [],
    isSample: true,
  },
];
