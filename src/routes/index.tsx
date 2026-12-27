import { createFileRoute } from "@tanstack/react-router";
import { PublicShell } from "@/components/layout/public-shell";
import { EditorialIntroduction } from "@/components/hero/editorial-introduction";
import { AboutSection } from "@/components/about/about-section";
import { ServicesSection } from "@/components/services/services-section";
import { z } from "zod";
import { ProjectGallery } from "@/features/projects/project-gallery";
import { sampleCategories, sampleProjects } from "@/features/projects/sample-data";
import {
  heroContent,
  aboutContent,
  initialServices,
} from "@/features/site-settings/public-content";

export const Route = createFileRoute("/")({
  validateSearch: z.object({ category: z.string().optional().catch(undefined) }),
  head: () => ({
    meta: [
      { title: "Ali Nawar — Graphic Designer" },
      {
        name: "description",
        content:
          "Meet Ali Nawar, a graphic designer specializing in logo design, visual identity, presentation design and brand guidelines.",
      },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Ali Nawar — Graphic Designer" },
      {
        property: "og:description",
        content: "Logo design and visual identity. Portfolio design in progress.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

function Index() {
  const { category } = Route.useSearch();
  const navigate = Route.useNavigate();
  return (
    <PublicShell>
      <EditorialIntroduction content={heroContent} />
      <AboutSection content={aboutContent} />
      <ServicesSection services={initialServices} />
      <ProjectGallery
        projects={sampleProjects}
        categories={sampleCategories}
        {...(category ? { categoryId: category } : {})}
        onCategoryChange={(next) => {
          void navigate({ search: next ? { category: next } : {}, resetScroll: false });
        }}
      />
    </PublicShell>
  );
}
