import { createFileRoute } from "@tanstack/react-router";
import { PublicShell } from "@/components/layout/public-shell";
import { Container, Section, SectionHeading } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  FormField,
  ProjectVisual,
  ServicePresentation,
  StatusIndicator,
} from "@/components/design-system/primitives";

export const Route = createFileRoute("/design-system")({
  head: () => ({
    meta: [
      { title: "Visual System — Ali Nawar" },
      {
        name: "description",
        content: "The typography, color, layout and interaction system for Ali Nawar’s portfolio.",
      },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Visual System — Ali Nawar" },
      { property: "og:description", content: "A considered editorial design foundation." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: DesignSystem,
});

const colors = [
  { name: "Deep navy", hex: "#101D3A", className: "bg-primary" },
  { name: "Near black", hex: "#111111", className: "bg-foreground" },
  { name: "Pure white", hex: "#FFFFFF", className: "bg-background border border-border" },
  { name: "Off-white", hex: "#F5F5F7", className: "bg-secondary" },
  { name: "Muted blue", hex: "#526789", className: "bg-muted-foreground" },
];

function DesignSystem() {
  return (
    <PublicShell>
      <Section>
        <Container>
          <p className="eyebrow text-muted-foreground">Ali Nawar / Visual standards</p>
          <h1 className="heading-display mt-8">
            A considered
            <br />
            <span className="text-primary">visual language.</span>
          </h1>
          <p className="mt-8 max-w-lg leading-7 text-muted-foreground">
            A working reference for the portfolio’s visual foundation. These are component
            specimens, not finished portfolio content.
          </p>
          <nav aria-label="Design system sections" className="mt-10 flex flex-wrap gap-7 text-sm">
            <a href="#palette" className="editorial-link">
              Color
            </a>
            <a href="#typography" className="editorial-link">
              Typography
            </a>
            <a href="#elements" className="editorial-link">
              Elements
            </a>
          </nav>
        </Container>
      </Section>
      <Section tone="soft" id="palette">
        <Container>
          <SectionHeading number="01" title="Quiet color. Strong contrast." />
          <div className="mt-12 grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-5">
            {colors.map((color) => (
              <div key={color.hex}>
                <div className={`aspect-[4/3] ${color.className}`} />
                <p className="mt-4 text-sm">{color.name}</p>
                <p className="mt-1 font-mono text-xs text-muted-foreground">{color.hex}</p>
              </div>
            ))}
          </div>
        </Container>
      </Section>
      <Section id="typography">
        <Container>
          <SectionHeading
            number="02"
            title="Type with intention."
            description="Space Grotesk for expressive headlines. DM Sans for clear, quietly confident reading."
          />
          <div className="mt-12 border-t border-border py-10">
            <p className="eyebrow text-muted-foreground">Display / Space Grotesk · Medium</p>
            <p className="heading-display mt-6">Less, but better.</p>
          </div>
          <div className="grid gap-10 border-t border-border pt-8 sm:grid-cols-2">
            <div>
              <p className="eyebrow text-muted-foreground">Heading / Responsive scale</p>
              <p className="heading-section mt-5">Shape & substance.</p>
            </div>
            <div>
              <p className="eyebrow text-muted-foreground">Body / DM Sans · Regular</p>
              <p className="mt-5 max-w-md leading-7 text-muted-foreground">
                Thoughtful hierarchy, controlled line lengths, and generous space let the work
                speak. Every element has a reason to be here.
              </p>
            </div>
          </div>
        </Container>
      </Section>
      <Section tone="dark">
        <Container>
          <p className="eyebrow text-muted-foreground">Contrast / Dark section</p>
          <h2 className="heading-section mt-8 max-w-2xl">
            The same language.
            <br />A different perspective.
          </h2>
          <p className="mt-7 max-w-md leading-7 text-muted-foreground">
            A navy canvas, clear typography, and restrained details. No gradients. Nothing
            unnecessary.
          </p>
        </Container>
      </Section>
      <Section id="elements">
        <Container>
          <SectionHeading
            number="03"
            title="A purposeful set of elements."
            description="Reusable foundations for future projects, services and contact sections."
          />
          <div className="mt-12 grid gap-12 lg:grid-cols-2">
            <div>
              <p className="eyebrow mb-6 text-muted-foreground">Buttons & dialog</p>
              <div className="flex flex-wrap gap-3">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button>
                      Open dialog <span aria-hidden="true">↗</span>
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogTitle>A space for the details.</DialogTitle>
                    <DialogDescription>
                      This is a dialog specimen. Future project case studies will use this
                      accessible foundation, with real project content.
                    </DialogDescription>
                  </DialogContent>
                </Dialog>
                <Button variant="outline" asChild>
                  <a href="#palette">View palette</a>
                </Button>
                <Button disabled>Disabled state</Button>
              </div>
              <div className="mt-8">
                <StatusIndicator>Design specimen</StatusIndicator>
              </div>
              <div className="mt-10">
                <FormField
                  id="field-specimen"
                  label="Text field specimen"
                  placeholder="Try typing here"
                  hint="Visual demonstration only. Nothing is submitted or stored."
                />
              </div>
            </div>
            <ProjectVisual title="Project visual container" caption="Specimen / 4:3" />
          </div>
          <div className="mt-14">
            <p className="eyebrow mb-5 text-muted-foreground">
              Service row / Presentation specimen
            </p>
            <ServicePresentation
              index="01"
              title="Logo design"
              description="A typographic, open layout for service content. Final descriptions will be added in a later stage."
            />
          </div>
        </Container>
      </Section>
    </PublicShell>
  );
}
