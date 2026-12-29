import northline from "@/assets/sample-northline.asset.json";
import edition from "@/assets/sample-edition.asset.json";
import type { BlogPost } from "./types";

/** Temporary sample articles to demonstrate the editorial layout before Supabase integration. */
export const sampleBlogPosts: BlogPost[] = [
  {
    id: "why-logo-simplicity-scales",
    slug: "why-logo-simplicity-scales",
    title: "Why Visual Restraint Makes a Brand Memorable",
    excerpt:
      "Removing decorative noise is not about making a logo minimal—it is about giving customers a clear, unmistakable anchor across every medium.",
    category: "Logo Design",
    publishedAt: "2026-12-15",
    readTimeMinutes: 4,
    cover: {
      url: northline.url,
      alt: "Editorial composition showing geometric brand restraint",
      width: 1472,
      height: 1104,
    },
    content: `A strong logo rarely tries to tell the entire story of a company in a single mark. Instead, it acts as a disciplined vessel that accumulates meaning through consistent use.

When brands overload their primary mark with literal illustrations, gradients, or intricate details, recognition breaks down at small scales—on mobile screens, packaging stamps, or social avatars.

By focusing on proportion, negative space, and distinct silhouette, a restrained mark remains legible from a billboard down to a 16-pixel favicon. Simplicity is not the absence of thought; it is the result of editing until only the essential remains.`,
    isPublished: true,
    isSample: true,
  },
  {
    id: "building-brand-guidelines-teams-use",
    slug: "building-brand-guidelines-teams-use",
    title: "Designing Brand Guidelines That Teams Actually Use",
    excerpt:
      "A brand manual should empower everyday decisions rather than sit untouched in a folder. Here is how structure and clarity turn rules into momentum.",
    category: "Brand Guidelines",
    publishedAt: "2026-11-28",
    readTimeMinutes: 5,
    cover: {
      url: edition.url,
      alt: "Editorial spread of a structured brand manual",
      width: 1152,
      height: 1440,
    },
    content: `Many brand books fail because they read like rigid legal documents instead of practical design tools. When internal teams or external vendors cannot quickly find how typography, spacing, and color work together, inconsistency creeps in.

Effective guidelines focus on real-world application: clear grid ratios, accessible color contrast pairings, typography hierarchy rules, and side-by-side examples of what works versus what dilutes the brand.

When every rule is accompanied by its rationale, teams understand not just what to do, but why it protects the brand's commercial value.`,
    isPublished: true,
    isSample: true,
  },
];
