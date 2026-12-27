import { Container, Section, SectionHeading } from "@/components/layout/section";
import { ServicePresentation } from "@/components/design-system/primitives";
import type { Service } from "@/features/services/types";

export function ServicesSection({ services }: { services: Service[] }) {
  return (
    <Section id="services" tone="dark" aria-label="Design services">
      <Container>
        <SectionHeading
          number="02"
          title="Design services"
          description="From a single mark to a complete visual language."
        />
        <div className="mt-14 border-b border-border">
          {services.map((service, index) => (
            <ServicePresentation
              key={service.id}
              index={String(index + 1).padStart(2, "0")}
              title={service.title}
              description={service.description}
            />
          ))}
        </div>
      </Container>
    </Section>
  );
}
