import type { Project } from "./types";

export function filterProjects(
  projects: readonly Project[],
  categoryId?: string,
): readonly Project[] {
  return categoryId
    ? projects.filter((project) => project.categoryIds?.includes(categoryId))
    : projects;
}
