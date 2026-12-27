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
    summary: "A considered visual language for an architectural practice.",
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
