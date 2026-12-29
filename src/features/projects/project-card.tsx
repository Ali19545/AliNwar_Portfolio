import type { Category } from "@/features/categories/types";
import type { Project } from "./types";

export function ProjectCard({
  project,
  categories,
  onSelect,
}: {
  project: Project;
  categories: readonly Category[];
  onSelect: (project: Project, trigger: HTMLButtonElement) => void;
}) {
  const labels = categories.filter((category) => project.categoryIds?.includes(category.id));
  return (
    <li className={`project-item ${project.visualWeight === "featured" ? "project-featured" : ""}`}>
      <button
        type="button"
        className="project-card"
        onClick={(event) => onSelect(project, event.currentTarget)}
        aria-label={`Preview ${project.title} case study`}
        aria-haspopup="dialog"
      >
        {project.cover && (
          <span className={`project-cover project-cover-${project.composition ?? "landscape"}`}>
            <img
              src={project.cover.url}
              alt={project.cover.alt}
              width={project.cover.width ?? 1200}
              height={project.cover.height ?? 900}
              loading="lazy"
            />
            {project.isSample && <span className="project-sample eyebrow">Fictional sample</span>}
          </span>
        )}
        <span className="mt-5 flex items-start justify-between gap-4">
          <span className="min-w-0">
            <span className="block font-display text-2xl tracking-tight">{project.title}</span>
            {(labels.length > 0 || project.year != null) && (
              <span className="mt-2 block text-xs text-muted-foreground">
                {labels.map((category) => category.name).join(" / ")}
                {project.year != null && `${labels.length ? " — " : ""}${project.year}`}
              </span>
            )}
          </span>
          <span className="project-arrow" aria-hidden="true">
            ↗
          </span>
        </span>
        {project.summary && (
          <span className="mt-3 block max-w-md text-sm leading-6 text-muted-foreground">
            {project.summary}
          </span>
        )}
      </button>
    </li>
  );
}
