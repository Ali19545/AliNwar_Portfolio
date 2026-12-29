import { useRef, useState } from "react";
import { Dialog } from "@/components/ui/dialog";
import { Container, Section, SectionHeading } from "@/components/layout/section";
import type { BlogPost } from "./types";
import { BlogReaderDialog } from "./blog-reader-dialog";

function formatArticleDate(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(parsed);
}

export function BlogList({ posts }: { posts: readonly BlogPost[] }) {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedId, setSelectedId] = useState<string>();
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  const categories = ["All", ...Array.from(new Set(posts.map((post) => post.category)))];
  const visiblePosts =
    activeCategory === "All" ? posts : posts.filter((post) => post.category === activeCategory);

  const selectedPost = posts.find((post) => post.id === selectedId);

  return (
    <Dialog open={open && Boolean(selectedPost)} onOpenChange={setOpen}>
      <Section id="journal" aria-labelledby="journal-heading">
        <Container>
          <div id="journal-heading">
            <SectionHeading
              title="Design Journal"
              description="Perspectives on brand strategy, logo craft, visual systems, and commercial design clarity."
            />
          </div>

          {posts.some((post) => post.isSample) && (
            <p className="mt-8 border-l border-border pl-4 text-xs leading-6 text-muted-foreground">
              Preview journal — sample articles demonstrate the reading experience until Ali’s
              articles are published.
            </p>
          )}

          {categories.length > 2 && (
            <div className="gallery-toolbar">
              <div
                role="group"
                aria-label="Filter articles by topic"
                className="flex flex-wrap gap-x-6 gap-y-3"
              >
                {categories.map((category) => (
                  <button
                    type="button"
                    key={category}
                    className="gallery-filter"
                    aria-pressed={activeCategory === category}
                    onClick={() => setActiveCategory(category)}
                  >
                    {category}
                  </button>
                ))}
              </div>
              <p role="status" className="shrink-0 text-xs text-muted-foreground">
                {visiblePosts.length} {visiblePosts.length === 1 ? "article" : "articles"}
              </p>
            </div>
          )}

          {visiblePosts.length === 0 ? (
            <p className="py-12 text-muted-foreground">No articles published in this topic yet.</p>
          ) : (
            <div className="mt-10 divide-y divide-border border-y border-border">
              {visiblePosts.map((post) => (
                <article key={post.id} className="py-8 sm:py-10">
                  <button
                    type="button"
                    onClick={(event) => {
                      triggerRef.current = event.currentTarget;
                      setSelectedId(post.id);
                      setOpen(true);
                    }}
                    className="group grid w-full cursor-pointer gap-6 text-left md:grid-cols-12 md:items-start"
                  >
                    <div className="flex flex-col gap-1.5 text-xs text-muted-foreground md:col-span-3">
                      <span className="eyebrow text-foreground">{post.category}</span>
                      <time dateTime={post.publishedAt}>{formatArticleDate(post.publishedAt)}</time>
                      {post.readTimeMinutes != null && <span>{post.readTimeMinutes} min read</span>}
                    </div>

                    <div className="md:col-span-7">
                      <h2 className="font-display text-2xl font-medium tracking-tight text-foreground transition-colors group-hover:text-primary sm:text-3xl">
                        {post.title}
                      </h2>
                      <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
                        {post.excerpt}
                      </p>
                    </div>

                    <div className="flex items-center justify-between md:col-span-2 md:justify-end">
                      <span className="eyebrow text-muted-foreground group-hover:text-foreground">
                        Read article
                      </span>
                      <span
                        aria-hidden="true"
                        className="ml-2 text-xl transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      >
                        ↗
                      </span>
                    </div>
                  </button>
                </article>
              ))}
            </div>
          )}
        </Container>
      </Section>

      {selectedPost && (
        <BlogReaderDialog
          key={selectedPost.id}
          post={selectedPost}
          onReturnFocus={() => triggerRef.current?.focus({ preventScroll: true })}
        />
      )}
    </Dialog>
  );
}
