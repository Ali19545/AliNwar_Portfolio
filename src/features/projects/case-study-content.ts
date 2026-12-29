import type { Project } from "./types";

/** Only explicit web destinations are public links; unsafe or empty values are omitted. */
export function projectWebLink(value?: string): string | undefined {
  if (!value?.trim()) return undefined;
  try {
    const url = new URL(value);
    return ["https:", "http:"].includes(url.protocol) ? url.href : undefined;
  } catch {
    return undefined;
  }
}

export function projectNarrative(project: Project) {
  return [
    { id: "challenge", heading: "The challenge", body: project.challenge },
    { id: "concept", heading: "Creative concept", body: project.concept },
    { id: "approach", heading: "Design approach", body: project.approach },
    { id: "outcome", heading: "Final outcome", body: project.outcome },
  ].filter((section) => section.body?.trim());
}
