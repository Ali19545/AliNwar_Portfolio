import { describe, expect, it } from "vitest";
import { filterProjects } from "@/features/projects/filter-projects";
import type { Project } from "@/features/projects/types";

const records: Project[] = Array.from({ length: 17 }, (_, index) => ({
  id: String(index),
  slug: String(index),
  title: `Project ${index}`,
  summary: "",
  categoryIds: index % 2 === 0 ? ["new-category", "logos"] : ["identity"],
  cover: { url: "/sample.webp", alt: "Sample" },
  caseStudy: [],
}));

describe("Project filtering", () => {
  it("All Projects returns every record without a fixed count", () => {
    expect(filterProjects(records)).toHaveLength(17);
  });
  it("filters by record category IDs including future categories and multiple memberships", () => {
    expect(filterProjects(records, "new-category").map((project) => project.id)).toEqual([
      "0",
      "2",
      "4",
      "6",
      "8",
      "10",
      "12",
      "14",
      "16",
    ]);
  });
  it("returns an empty collection for a category without records", () => {
    expect(filterProjects(records, "empty-category")).toEqual([]);
  });
});
