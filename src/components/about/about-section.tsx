import { Container, Section, SectionHeading } from "@/components/layout/section";
import type { AboutContent } from "@/features/site-settings/public-content";

export function AboutSection({ content }: { content: AboutContent }) {
  return (
    <Section id="about" tone="soft" aria-label="About Ali Nawar">
      <Container>
        <SectionHeading number="01" title={content.heading} />
        <div className="about-editorial mt-12">
          <p className="eyebrow text-muted-foreground">The person behind the work</p>
          <div>
            <p className="about-biography">{content.biography}</p>
            <dl className="mt-10 grid gap-8 border-t border-border pt-7 sm:grid-cols-2">
              <div>
                <dt className="eyebrow text-muted-foreground">Specialization</dt>
                <dd className="mt-3 text-base">{content.specialization}</dd>
              </div>
              <div>
                <dt className="eyebrow text-muted-foreground">Creative approach</dt>
                <dd className="mt-3 text-sm leading-7 text-muted-foreground">{content.approach}</dd>
              </div>
            </dl>
          </div>
        </div>
      </Container>
    </Section>
  );
}
