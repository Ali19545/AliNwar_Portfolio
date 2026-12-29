import { useRef } from "react";
import { DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import type { BlogPost } from "./types";

function formatArticleDate(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(parsed);
}

export function BlogReaderDialog({
  post,
  onReturnFocus,
}: {
  post: BlogPost;
  onReturnFocus: () => void;
}) {
  const contentRef = useRef<HTMLDivElement>(null);
  const paragraphs = post.content
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .filter(Boolean);

  return (
    <DialogContent
      ref={contentRef}
      className="case-study-dialog"
      onOpenAutoFocus={(event) => {
        event.preventDefault();
        contentRef.current?.focus();
      }}
      onCloseAutoFocus={(event) => {
        event.preventDefault();
        onReturnFocus();
      }}
    >
      <article className="mx-auto flex w-full max-w-3xl flex-col gap-8">
        <header className="flex flex-col gap-4 border-b border-border pb-8">
          <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
            <span className="eyebrow text-foreground">{post.category}</span>
            <span aria-hidden="true">/</span>
            <time dateTime={post.publishedAt}>{formatArticleDate(post.publishedAt)}</time>
            {post.readTimeMinutes != null && (
              <>
                <span aria-hidden="true">·</span>
                <span>{post.readTimeMinutes} min read</span>
              </>
            )}
          </div>

          <DialogTitle className="font-display text-3xl leading-tight font-medium tracking-tight sm:text-5xl">
            {post.title}
          </DialogTitle>

          <DialogDescription className="text-base leading-8 text-muted-foreground sm:text-lg">
            {post.excerpt}
          </DialogDescription>

          {post.isSample && (
            <p className="case-study-sample">
              Sample article — placeholder writing demonstrating the editorial layout.
            </p>
          )}
        </header>

        {post.cover?.url.trim() && (
          <figure className="case-study-figure">
            <img
              src={post.cover.url}
              alt={post.cover.alt}
              width={post.cover.width ?? 1200}
              height={post.cover.height ?? 800}
              loading="eager"
            />
          </figure>
        )}

        <div className="space-y-6 text-base leading-8 text-foreground/90 sm:text-[1.0625rem]">
          {paragraphs.map((paragraph, index) => (
            <p key={index} className="whitespace-pre-line">
              {paragraph}
            </p>
          ))}
        </div>
      </article>
    </DialogContent>
  );
}
