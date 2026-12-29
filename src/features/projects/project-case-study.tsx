import { useRef } from "react";
import { DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import type { Category } from "@/features/categories/types";
import type { CaseStudyImage, Project } from "./types";
import { projectNarrative, projectWebLink } from "./case-study-content";

function CaseStudyFigure({
  image,
  priority = false,
}: {
  image: CaseStudyImage;
  priority?: boolean;
}) {
  if (!image.url.trim()) return null;
  return (
    // <figure className="case-study-figure overflow-hidden border border-border bg-secondary">
    //   <img
    //     src={image.url}
    //     alt={image.alt}
    //     width={image.width ?? 1200}
    //     height={image.height ?? 900}
    //     loading={priority ? "eager" : "lazy"}
    //     fetchPriority={priority ? "high" : "auto"}
    //   />
    //   {image.caption?.trim() && <figcaption>{image.caption}</figcaption>}
    // </figure>
    <figure className="case-study-figure overflow-hidden border border-border bg-secondary">
      <img
        src={image.url}
        alt={image.alt}
        width={image.width ?? 1200}
        height={image.height ?? 900}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        className="h-auto max-h-[75vh] w-full object-cover"
      />
      {image.caption?.trim() && <figcaption>{image.caption}</figcaption>}
    </figure>
  );
}

export function ProjectCaseStudy({
  project,
  categories,
  onReturnFocus,
}: {
  project: Project;
  categories: readonly Category[];
  onReturnFocus: () => void;
}) {
  const contentRef = useRef<HTMLDivElement>(null);
  const labels = categories.filter((category) => project.categoryIds?.includes(category.id));
  const introduction = project.introduction?.trim() || project.summary?.trim();
  const mainImage = project.mainImage?.url.trim() ? project.mainImage : project.cover;
  const externalUrl = projectWebLink(project.externalLink?.url);
  const ctaUrl = projectWebLink(project.cta?.url);
  const sections =
    project.caseStudy?.filter(
      (section) => section.body?.trim() || section.images?.some((image) => image.url.trim()),
    ) ?? [];
  return (
    <DialogContent
      ref={contentRef}
      className="case-study-dialog"
      aria-describedby={introduction ? undefined : undefined}
      onOpenAutoFocus={(event) => {
        event.preventDefault();
        contentRef.current?.focus();
      }}
      onCloseAutoFocus={(event) => {
        event.preventDefault();
        onReturnFocus();
      }}
    >
      <article className="case-study-article">
        <header className="case-study-header">
          <p className="eyebrow text-muted-foreground">Selected Work / Case Study</p>
          <DialogTitle className="case-study-title">{project.title}</DialogTitle>
          {project.isSample && (
            <p className="case-study-sample">
              Fictional sample — this concept and its imagery are not Ali’s client work.
            </p>
          )}
          {(labels.length > 0 || project.client?.trim() || project.year != null) && (
            <dl className="case-study-meta">
              {labels.length > 0 && (
                <div>
                  <dt>Category</dt>
                  <dd>{labels.map((category) => category.name).join(" / ")}</dd>
                </div>
              )}
              {project.client?.trim() && (
                <div>
                  <dt>Client / Brand</dt>
                  <dd>{project.client}</dd>
                </div>
              )}
              {project.year != null && (
                <div>
                  <dt>Year</dt>
                  <dd>{project.year}</dd>
                </div>
              )}
            </dl>
          )}
          {introduction && (
            <DialogDescription className="case-study-introduction">
              {introduction}
            </DialogDescription>
          )}
        </header>
        {mainImage && <CaseStudyFigure image={mainImage} priority />}
        {projectNarrative(project).map((section) => (
          <section className="case-study-text" key={section.id}>
            <h3 className="font-display text-2xl tracking-tight">{section.heading}</h3>
            <p>{section.body}</p>
          </section>
        ))}
        {sections.map((section) => (
          <section className="case-study-custom" key={section.id}>
            {section.heading?.trim() && <h3 className="heading-section">{section.heading}</h3>}
            {section.body?.trim() && (
              <p className="max-w-2xl whitespace-pre-line leading-8 text-muted-foreground">
                {section.body}
              </p>
            )}
            {section.images?.map((image, index) => (
              <CaseStudyFigure key={`${image.url}-${index}`} image={image} />
            ))}
          </section>
        ))}
        {!!project.images?.some((image) => image.url.trim()) && (
          <div className="case-study-images">
            {project.images.map((image, index) => (
              <CaseStudyFigure key={`${image.url}-${index}`} image={image} />
            ))}
          </div>
        )}
        {(externalUrl || (ctaUrl && project.cta?.label.trim())) && (
          <footer className="case-study-footer">
            {externalUrl && (
              <a
                className="editorial-link"
                href={externalUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {project.externalLink?.label?.trim() || "View external project"} ↗
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
            {ctaUrl && project.cta?.label.trim() && (
              <Button asChild>
                <a href={ctaUrl} target="_blank" rel="noopener noreferrer">
                  {project.cta.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </Button>
            )}
          </footer>
        )}
      </article>
    </DialogContent>
  );
}
