// import { Container } from "@/components/layout/section";
// import { ImageFrame } from "@/components/design-system/image-frame";
// import { StatusIndicator } from "@/components/design-system/primitives";
// import { Button } from "@/components/ui/button";
// import { Link } from "@tanstack/react-router";
// import type { HeroContent } from "@/features/site-settings/public-content";

// export function EditorialIntroduction({ content }: { content: HeroContent }) {
//   const { portrait, artwork } = content;
//   return (
//     <section id="introduction" aria-label="Introduction">
//       <Container className="intro-section">
//         <div className="flex flex-wrap items-center justify-between gap-4">
//           <p className="eyebrow">Ali Nawar / Logo & visual identity</p>
//           {/* <StatusIndicator>Portfolio in development</StatusIndicator> */}
//           <StatusIndicator>Available for new projects</StatusIndicator>
//         </div>
//         <div className="intro-composition">
//           <div className="intro-type">
//             <h1 className="heading-display hero-heading">{content.heading}</h1>
//             <p className="intro-description">{content.description}</p>
//             <div className="mt-8 flex flex-wrap gap-3 hero-actions">
//               <Button asChild>
//                 <Link to="/" hash="contact" search={{}}>
//                   {content.secondaryCta} <span aria-hidden="true">↗</span>
//                 </Link>
//               </Button>
//               <Button variant="outline" asChild>
//                 <Link to="/" hash="work" search={{}}>
//                   {content.primaryCta}
//                 </Link>
//               </Button>
//             </div>
//           </div>
//           <div className="intro-portrait">
//             <ImageFrame
//               {...(portrait ? { image: portrait } : {})}
//               label="Designer portrait"
//               priority
//             />
//             <p className="mt-3 text-xs text-muted-foreground">The designer</p>
//           </div>
//           <div className="intro-artwork">
//             <ImageFrame
//               {...(artwork ? { image: artwork } : {})}
//               label="Featured artwork"
//               ratio="square"
//               priority
//               className="featured-artwork"
//             />
//             {/* <p className="mt-3 text-xs text-muted-foreground"> Selected identity</p> */}
//           </div>
//         </div>
//         {/* <div className="intro-baseline">
//           <p className="eyebrow text-muted-foreground">Form. Meaning. Identity.</p>
//           {(!portrait || !artwork) && (
//             <p className="max-w-sm text-xs leading-6 text-muted-foreground">
//               An opening composition in progress.
//               <br />
//               Portrait and artwork await Ali’s original assets.
//             </p>
//           )}
//         </div> */}
//       </Container>
//     </section>
//   );
// }
import { Container } from "@/components/layout/section";
import { ImageFrame } from "@/components/design-system/image-frame";
import { StatusIndicator } from "@/components/design-system/primitives";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import type { HeroContent } from "@/features/site-settings/public-content";

export function EditorialIntroduction({ content }: { content: HeroContent }) {
  const { portrait, artwork } = content;
  return (
    <section id="introduction" aria-label="Introduction">
      <Container className="intro-section">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="eyebrow">Ali Nwar / Logo & visual identity</p>
          <StatusIndicator>Available for new projects</StatusIndicator>
        </div>
        <div className="intro-composition">
          <div className="intro-type">
            <h1 className="heading-display hero-heading">{content.heading}</h1>
            <p className="intro-description">{content.description}</p>
            <div className="mt-8 flex flex-wrap gap-3 hero-actions">
              <Button asChild>
                <Link to="/" hash="contact" search={{}}>
                  {content.secondaryCta} <span aria-hidden="true">↗</span>
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link to="/" hash="work" search={{}}>
                  {content.primaryCta}
                </Link>
              </Button>
            </div>
          </div>

          <div className="intro-portrait">
            {portrait?.url ? (
              <div className="aspect-[3/4] w-full overflow-hidden border border-border bg-secondary">
                <img
                  src={portrait.url}
                  alt={portrait.alt}
                  className="h-full w-full object-cover object-top"
                  loading="eager"
                />
              </div>
            ) : (
              <ImageFrame label="Designer portrait" priority />
            )}
            {/* <p className="mt-3 text-xs text-muted-foreground">The designer</p> */}
          </div>

          <div className="intro-artwork">
            {artwork?.url ? (
              <div className="featured-artwork aspect-square w-full overflow-hidden border border-border">
                <img
                  src={artwork.url}
                  alt={artwork.alt}
                  className="h-full w-full object-cover object-center"
                  loading="eager"
                />
              </div>
            ) : (
              // <ImageFrame
              //   label="Featured artwork"
              //   ratio="square"
              //   priority
              //   className="featured-artwork"
              // />
            )}
            {/* <p className="mt-3 text-xs text-muted-foreground">Selected identity</p> */}
          </div>
        </div>

        {/* <div className="intro-baseline">
          <p className="eyebrow text-muted-foreground">Form. Meaning. Identity.</p>
          {(!portrait || !artwork) && (
            <p className="max-w-sm text-xs leading-6 text-muted-foreground">
              An opening composition in progress.
              <br />
              Portrait and artwork await Ali’s original assets.
            </p>
          )}
        </div> */}
      </Container>
    </section>
  );
}
