import { Container } from "@/components/layout/section";
import { ImageFrame } from "@/components/design-system/image-frame";
import { StatusIndicator } from "@/components/design-system/primitives";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import type { HeroContent } from "@/features/site-settings/public-content";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

export function EditorialIntroduction({ content }: { content: HeroContent }) {
  const { portrait, artwork } = content;
  return (
    <section id="introduction" aria-label="Introduction">
      <Container className="intro-section">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="eyebrow">Ali Nawar / Logo & visual identity</p>
          <StatusIndicator>Portfolio in development</StatusIndicator>
        </div>
        <div className="intro-composition">
          <div className="intro-type">
            <h1 className="heading-display hero-heading">{content.heading}</h1>
            <p className="intro-description">{content.description}</p>
            <div className="mt-8 flex flex-wrap gap-3 hero-actions">
              <Button asChild>
                <Link to="/" hash="work" search={{}}>
                  {content.primaryCta} <span aria-hidden="true">↗</span>
                </Link>
              </Button>
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline">{content.secondaryCta}</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogTitle>Contact details in preparation</DialogTitle>
                  <DialogDescription>
                    A contact destination has not been provided yet. This preview does not send
                    enquiries or collect your details.
                  </DialogDescription>
                </DialogContent>
              </Dialog>
            </div>
          </div>
          <div className="intro-portrait">
            <ImageFrame
              {...(portrait ? { image: portrait } : {})}
              label="Designer portrait"
              priority
            />
            <p className="mt-3 text-xs text-muted-foreground">01 / The designer</p>
          </div>
          <div className="intro-artwork">
            <ImageFrame
              {...(artwork ? { image: artwork } : {})}
              label="Featured artwork"
              ratio="square"
              priority
              className="featured-artwork"
            />
            <p className="mt-3 text-xs text-muted-foreground">02 / Selected identity</p>
          </div>
        </div>
        <div className="intro-baseline">
          <p className="eyebrow text-muted-foreground">Form. Meaning. Identity.</p>
          {(!portrait || !artwork) && (
            <p className="max-w-sm text-xs leading-6 text-muted-foreground">
              An opening composition in progress.
              <br />
              Portrait and artwork await Ali’s original assets.
            </p>
          )}
        </div>
      </Container>
    </section>
  );
}
