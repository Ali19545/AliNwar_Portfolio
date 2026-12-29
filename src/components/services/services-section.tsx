import { Link } from "@tanstack/react-router";
import { Container, Section, SectionHeading } from "@/components/layout/section";
import { Reveal } from "@/components/ui/reveal";
import type { Service } from "@/features/services/types";

export function ServicesSection({ services }: { services: readonly Service[] }) {
  return (
    <Section
      id="services"
      aria-labelledby="services-title"
      className="dark bg-background text-foreground"
    >
      <Container>
        <Reveal>
          <div id="services-title">
            <SectionHeading
              title="Design services"
              description="From a single mark to a complete visual language."
            />
          </div>
        </Reveal>

        <ol className="mt-14 border-t border-border">
          {services.map((service, index) => {
            const number = String(index + 1).padStart(2, "0");

            return (
              <li key={service.id} className="border-b border-border">
                <Reveal delayMs={index * 90}>
                  <div className="group grid gap-6 px-2 py-9 transition-colors duration-200 hover:bg-secondary/60 sm:px-4 md:grid-cols-12 md:items-start md:gap-8 md:py-11">
                    <span className="eyebrow pt-1.5 text-muted-foreground md:col-span-1">
                      {number}
                    </span>

                    <div className="md:col-span-4">
                      <h3 className="font-display text-2xl font-medium tracking-tight transition-transform duration-200 group-hover:translate-x-1 sm:text-3xl">
                        {service.title}
                      </h3>
                    </div>

                    <div className="md:col-span-5">
                      <p className="max-w-lg text-sm leading-7 text-muted-foreground sm:text-base">
                        {service.description}
                      </p>

                      {service.deliverables && service.deliverables.length > 0 && (
                        <ul
                          aria-label={`${service.title} deliverables`}
                          className="mt-4 flex flex-wrap gap-2"
                        >
                          {service.deliverables.map((item) => (
                            <li
                              key={item}
                              className="border border-border/80 px-2.5 py-1 text-[11px] tracking-wide text-foreground/85"
                            >
                              {item}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="flex items-center pt-1 md:col-span-2 md:justify-end">
                      <Link
                        to="/"
                        hash="contact"
                        search={{ service: service.title }}
                        className="inline-flex min-h-11 items-center gap-2 border border-border px-4 py-2 text-xs font-medium tracking-wide text-foreground transition-colors duration-200 hover:border-primary hover:bg-primary hover:text-primary-foreground"
                      >
                        <span>Request service</span>
                        <span aria-hidden="true">↗</span>
                      </Link>
                    </div>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </Container>
    </Section>
  );
}
