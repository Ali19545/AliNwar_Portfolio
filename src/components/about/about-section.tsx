import { Container, Section } from "@/components/layout/section";
import { ImageFrame } from "@/components/design-system/image-frame";
import type { AboutContent } from "@/features/site-settings/public-content";

export function AboutSection({ content }: { content: AboutContent }) {
  return (
    <Section id="about" aria-labelledby="about-heading" className="border-t border-border">
      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Designer Portrait */}
          {/* <div className="lg:col-span-5">
            <ImageFrame
              {...(content.portrait ? { image: content.portrait } : {})}
              label="Ali Nawar portrait"
              // ratio="portrait"
              ratio="landscape"
              className="border border-border"
            />
          </div> */}
          {/* Left Column: Designer Portrait */}
          <div className="lg:col-span-5">
            {content.portrait?.url ? (
              <div className="aspect-[4/3] w-full overflow-hidden border border-border bg-secondary">
                <img
                  src={content.portrait.url}
                  alt={content.portrait.alt}
                  className="h-full w-full object-cover object-top"
                  loading="lazy"
                />
              </div>
            ) : (
              <ImageFrame
                label="Ali Nawar portrait"
                ratio="landscape"
                className="border border-border"
              />
            )}
          </div>

          {/* Right Column: Editorial Bio & Core Pillars */}
          <div className="lg:col-span-7">
            <p className="eyebrow text-muted-foreground">{content.eyebrow}</p>
            <h2 id="about-heading" className="heading-section mt-3 max-w-2xl">
              {content.heading}
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg">
              {content.biography}
            </p>

            <dl className="mt-10 grid gap-8 border-t border-border pt-8 sm:grid-cols-2">
              {/* <div>
                <dt className="eyebrow text-muted-foreground">Specialization</dt>
                <dd className="mt-2.5 text-sm font-medium leading-7 text-foreground sm:text-base">
                  {content.specialization}
                </dd>
              </div> */}
              {/* <div>
                <dt className="eyebrow text-muted-foreground">Creative Approach</dt>
                <dd className="mt-2.5 text-sm leading-7 text-muted-foreground sm:text-base">
                  {content.approach}
                </dd>
              </div> */}
            </dl>
          </div>
        </div>
      </Container>
    </Section>
  );
}
