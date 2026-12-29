import { Container, Section } from "@/components/layout/section";
import type { ContactContent } from "@/features/site-settings/types";
import { getValidSocialUrl } from "@/lib/web3forms";
import { ContactForm } from "./contact-form";

export function ContactSection({
  content,
  projectTypes,
  selectedService,
}: {
  content: ContactContent;
  projectTypes: readonly string[];
  selectedService?: string;
}) {
  const validSocials = content.socialLinks
    .map((item) => ({ ...item, validUrl: getValidSocialUrl(item.url) }))
    .filter((item): item is typeof item & { validUrl: string } => Boolean(item.validUrl));

  const email = content.email?.trim();

  return (
    <Section id="contact" aria-labelledby="contact-heading" className="border-t border-border">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col justify-between gap-10 lg:col-span-5">
            <div>
              <p className="eyebrow text-muted-foreground">{content.eyebrow}</p>
              <h2 id="contact-heading" className="heading-section mt-4 whitespace-pre-line">
                {content.headline}
              </h2>
              <p className="mt-6 max-w-md text-base leading-8 text-muted-foreground">
                {content.introduction}
              </p>
            </div>

            {(email || validSocials.length > 0) && (
              <div className="space-y-8 border-t border-border pt-8">
                {email && (
                  <div>
                    <p className="eyebrow text-muted-foreground">Direct Email</p>
                    <a
                      href={`mailto:${email}`}
                      className="editorial-link mt-2 inline-block font-display text-xl tracking-tight text-foreground"
                    >
                      {email}
                    </a>
                  </div>
                )}

                {/* {validSocials.length > 0 && (
                  <div>
                    <p className="eyebrow text-muted-foreground">Social & Portfolios</p>
                    <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
                      {validSocials.map((social) => (
                        <li key={social.id}>
                          <a
                            href={social.validUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="editorial-link inline-flex items-center gap-1"
                          >
                            {social.platform}
                            <span aria-hidden="true">↗</span>
                            <span className="sr-only"> (opens in a new tab)</span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )} */}
              </div>
            )}
          </div>

          <div className="lg:col-span-7" style={{ paddingTop: "1.85rem" }}>
            {/* <ContactForm projectTypes={projectTypes} fallbackEmail={email} /> */}
            <ContactForm
              projectTypes={projectTypes}
              {...(selectedService ? { selectedService } : {})}
              {...(email ? { fallbackEmail: email } : {})}
            />
          </div>
        </div>
      </Container>
    </Section>
  );
}
