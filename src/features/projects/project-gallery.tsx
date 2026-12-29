import { useRef, useState } from "react";
import { Dialog } from "@/components/ui/dialog";
import { Container, Section, SectionHeading } from "@/components/layout/section";
import type { Category } from "@/features/categories/types";
import type { Project } from "./types";
import { filterProjects } from "./filter-projects";
import { ProjectCard } from "./project-card";
import { ProjectCaseStudy } from "./project-case-study";

export function ProjectGallery({
  projects,
  categories,
  categoryId,
  onCategoryChange,
}: {
  projects: readonly Project[];
  categories: readonly Category[];
  categoryId?: string;
  onCategoryChange: (categoryId?: string) => void;
}) {
  const [selectedId, setSelectedId] = useState<string>();
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const selectedProject = projects.find((project) => project.id === selectedId);
  const visibleProjects = filterProjects(projects, categoryId);
  // const activeCategory = categories.find((category) => category.id === categoryId);
  const nonEmptyCategories = categories.filter((category) =>
    projects.some((project) => project.categoryIds?.includes(category.id)),
  );
  const showFilterBar = nonEmptyCategories.length > 1;
  const activeCategory = nonEmptyCategories.find((category) => category.id === categoryId);

  return (
    <Dialog open={open && !!selectedProject} onOpenChange={setOpen}>
      <Section id="work" aria-labelledby="work-title">
        <Container>
          <div id="work-title">
            <SectionHeading
              title="Selected Work"
              description="Distinct identities. Clear stories. A considered collection across brands and formats."
            />
          </div>
          {projects.some((project) => project.isSample) && (
            <p className="mt-8 border-l border-border pl-4 text-xs leading-6 text-muted-foreground">
              Preview collection — fictional projects and generated covers demonstrate the layout,
              not Ali’s client work.
            </p>
          )}
          {/* {showFilterBar && (
          <div className="gallery-toolbar">
            <div
              role="group"
              aria-label="Filter projects by category"
              className="flex flex-wrap gap-x-6 gap-y-3"
            >
              {[{ id: "", name: "All Projects" }, ...categories].map((category) => (
                <button
                  type="button"
                  key={category.id}
                  className="gallery-filter"
                  aria-pressed={(categoryId ?? "") === category.id}
                  onClick={() => {
                    setSelectedId(undefined);
                    onCategoryChange(category.id || undefined);
                  }}
                >
                  {category.name}
                </button>
              ))}
            </div>
            <p role="status" className="shrink-0 text-xs text-muted-foreground">
              {visibleProjects.length} {visibleProjects.length === 1 ? "project" : "projects"} /{" "}
              {activeCategory?.name ?? (categoryId ? "Unknown category" : "All Projects")}
            </p>
          </div>
          <ul className="project-grid" aria-label="Selected projects">
            {visibleProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                categories={categories}
                onSelect={(record, trigger) => {
                  triggerRef.current = trigger;
                  setSelectedId(record.id);
                  setOpen(true);
                }}
              />
            ))}
          </ul> */}
          {showFilterBar && (
            <div className="gallery-toolbar">
              <div
                role="group"
                aria-label="Filter projects by category"
                className="flex flex-wrap gap-x-6 gap-y-3"
              >
                {[{ id: "", name: "All Projects" }, ...nonEmptyCategories].map((category) => (
                  <button
                    type="button"
                    key={category.id}
                    className="gallery-filter"
                    aria-pressed={(categoryId ?? "") === category.id}
                    onClick={() => {
                      setSelectedId(undefined);
                      onCategoryChange(category.id || undefined);
                    }}
                  >
                    {category.name}
                  </button>
                ))}
              </div>
              <p role="status" className="shrink-0 text-xs text-muted-foreground">
                {visibleProjects.length} {visibleProjects.length === 1 ? "project" : "projects"} /{" "}
                {activeCategory?.name ?? (categoryId ? "Unknown category" : "All Projects")}
              </p>
            </div>
          )}

          <ul className="project-grid" aria-label="Selected projects">
            {visibleProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                categories={categories}
                onSelect={(record, trigger) => {
                  triggerRef.current = trigger;
                  setSelectedId(record.id);
                  setOpen(true);
                }}
              />
            ))}
          </ul>

          {visibleProjects.length === 0 && (
            <p className="py-12 text-muted-foreground">
              No projects in this category yet. Choose All Projects to browse the collection.
            </p>
          )}
        </Container>
      </Section>
      {selectedProject && (
        <ProjectCaseStudy
          key={selectedProject.id}
          project={selectedProject}
          categories={categories}
          onReturnFocus={() => triggerRef.current?.focus({ preventScroll: true })}
        />
      )}
    </Dialog>
  );
}
