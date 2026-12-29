// import { createFileRoute } from "@tanstack/react-router";
// import { PublicShell } from "@/components/layout/public-shell";
// import { EditorialIntroduction } from "@/components/hero/editorial-introduction";
// import { AboutSection } from "@/components/about/about-section";
// import { ServicesSection } from "@/components/services/services-section";
// import { ContactSection } from "@/components/contact/contact-section";
// import { WhatsAppFloat } from "@/components/contact/whatsapp-float";
// import { Reveal } from "@/components/ui/reveal";
// import { z } from "zod";
// import { ProjectGallery } from "@/features/projects/project-gallery";
// import { sampleCategories, sampleProjects } from "@/features/projects/sample-data";
// import {
//   heroContent,
//   aboutContent,
//   initialServices,
//   contactContent,
// } from "@/features/site-settings/public-content";

// export const Route = createFileRoute("/")({
//   validateSearch: z.object({
//     category: z.string().optional().catch(undefined),
//     service: z.string().optional().catch(undefined),
//   }),

//   head: () => ({
//     meta: [
//       { title: "Ali Nawar — Graphic Designer" },
//       {
//         name: "description",
//         content:
//           "Meet Ali Nawar, a graphic designer specializing in logo design, visual identity, presentation design and brand guidelines.",
//       },
//       { property: "og:title", content: "Ali Nawar — Graphic Designer" },
//       {
//         property: "og:description",
//         content:
//           "Graphic designer specializing in logo design, visual identity, presentation design, and brand guidelines.",
//       },
//       { property: "og:type", content: "website" },
//       { name: "twitter:card", content: "summary" },
//     ],
//   }),
//   // head: () => ({
//   //   meta: [
//   //     { title: "Ali Nawar — Graphic Designer" },
//   //     {
//   //       name: "description",
//   //       content:
//   //         "Meet Ali Nawar, a graphic designer specializing in logo design, visual identity, presentation design and brand guidelines.",
//   //     },
//   //     { property: "og:title", content: "Ali Nawar — Graphic Designer" },
//   //     {
//   //       property: "og:description",
//   //       content: "Logo design and visual identity. Portfolio design in progress.",
//   //     },
//   //     { property: "og:type", content: "website" },
//   //     { name: "twitter:card", content: "summary" },
//   //   ],
//   // }),
//   component: Index,
// });

// function Index() {
//   const { category, service } = Route.useSearch();
//   const navigate = Route.useNavigate();
//   return (
//     <PublicShell socialLinks={contactContent.socialLinks}>
//       <EditorialIntroduction content={heroContent} />
//       <ServicesSection services={initialServices} />
//       <Reveal>
//         <ProjectGallery
//           projects={sampleProjects}
//           categories={sampleCategories}
//           {...(category ? { categoryId: category } : {})}
//           onCategoryChange={(next) => {
//             void navigate({
//               search: (prev) => ({
//                 ...prev,
//                 ...(next ? { category: next } : { category: undefined }),
//               }),
//               resetScroll: false,
//             });
//           }}
//         />
//       </Reveal>
//       <Reveal>
//         <AboutSection content={aboutContent} />
//       </Reveal>
//       <Reveal>
//         <ContactSection
//           content={contactContent}
//           projectTypes={initialServices.map((item) => item.title)}
//           {...(service ? { selectedService: service } : {})}
//         />
//       </Reveal>
//       <WhatsAppFloat
//         {...(contactContent.whatsappNumber ? { phoneNumber: contactContent.whatsappNumber } : {})}
//       />
//     </PublicShell>
//   );
// }
import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { PublicShell } from "@/components/layout/public-shell";
import { EditorialIntroduction } from "@/components/hero/editorial-introduction";
import { AboutSection } from "@/components/about/about-section";
import { ServicesSection } from "@/components/services/services-section";
import { ContactSection } from "@/components/contact/contact-section";
import { WhatsAppFloat } from "@/components/contact/whatsapp-float";
import { Reveal } from "@/components/ui/reveal";
import { z } from "zod";
import { ProjectGallery } from "@/features/projects/project-gallery";
import { sampleCategories, sampleProjects } from "@/features/projects/sample-data";
import {
  heroContent,
  aboutContent,
  initialServices,
  contactContent,
} from "@/features/site-settings/public-content";
import { fetchPublicPortfolio, type PublicPortfolioBundle } from "@/lib/portfolio-api";

export const Route = createFileRoute("/")({
  validateSearch: z.object({
    category: z.string().optional().catch(undefined),
    service: z.string().optional().catch(undefined),
  }),
  head: () => ({
    meta: [
      { title: "Ali Nawar — Graphic Designer" },
      {
        name: "description",
        content:
          "Meet Ali Nawar, a graphic designer specializing in logo design, visual identity, presentation design and brand guidelines.",
      },
      { property: "og:title", content: "Ali Nawar — Graphic Designer" },
      {
        property: "og:description",
        content:
          "Graphic designer specializing in logo design, visual identity, presentation design, and brand guidelines.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

function Index() {
  const { category, service } = Route.useSearch();
  const navigate = Route.useNavigate();

  const [bundle, setBundle] = useState<PublicPortfolioBundle>({
    hero: heroContent,
    about: aboutContent,
    contact: contactContent,
    services: initialServices,
    categories: sampleCategories,
    projects: sampleProjects,
    usingDatabase: false,
    brand: { name: "Ali Nawar", subtitle: "Graphic designer" },
  });

  useEffect(() => {
    let active = true;
    void fetchPublicPortfolio().then((next) => {
      if (active) setBundle(next);
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <PublicShell socialLinks={bundle.contact.socialLinks} brand={bundle.brand}>
      {/* <PublicShell socialLinks={bundle.contact.socialLinks}> */}
      <EditorialIntroduction content={bundle.hero} />
      <ServicesSection services={bundle.services} />
      <Reveal>
        <ProjectGallery
          projects={bundle.projects}
          categories={bundle.categories}
          {...(category ? { categoryId: category } : {})}
          onCategoryChange={(next) => {
            void navigate({
              search: (prev) => ({
                ...prev,
                ...(next ? { category: next } : { category: undefined }),
              }),
              resetScroll: false,
            });
          }}
        />
      </Reveal>
      <Reveal>
        <AboutSection content={bundle.about} />
      </Reveal>
      <Reveal>
        <ContactSection
          content={bundle.contact}
          projectTypes={bundle.services.map((item) => item.title)}
          {...(service ? { selectedService: service } : {})}
        />
      </Reveal>
      <WhatsAppFloat
        {...(bundle.contact.whatsappNumber ? { phoneNumber: bundle.contact.whatsappNumber } : {})}
      />
    </PublicShell>
  );
}
