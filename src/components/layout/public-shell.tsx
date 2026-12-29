import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { contactContent } from "@/features/site-settings/public-content";
import type { SocialLink } from "@/features/site-settings/types";
import { getValidSocialUrl } from "@/lib/web3forms";
import { Container } from "./section";

const SECTION_IDS = ["Home", "services", "work", "about", "contact", "blogs"] as const;
type SectionId = (typeof SECTION_IDS)[number];

export function PublicShell({
  children,
  socialLinks = contactContent.socialLinks,
  brand,
}: {
  children: ReactNode;
  socialLinks?: readonly SocialLink[];
  brand?: { name: string; subtitle: string; logoUrl?: string };
}) {
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);

  const [activeSection, setActiveSection] = useState<SectionId>("Home");
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const isHome = pathname === "/";

  const [cachedLogo, setCachedLogo] = useState<string | undefined>(() => {
    if (typeof window === "undefined") return undefined;
    return window.localStorage.getItem("ali_nwar_brand_logo") || undefined;
  });

  useEffect(() => {
    if (brand?.logoUrl) {
      setCachedLogo(brand.logoUrl);
      window.localStorage.setItem("ali_nwar_brand_logo", brand.logoUrl);
    } else if (brand && !brand.logoUrl) {
      setCachedLogo(undefined);
      window.localStorage.removeItem("ali_nwar_brand_logo");
    }
  }, [brand]);

  const activeLogoUrl = brand?.logoUrl ?? cachedLogo;

  useEffect(() => {
    if (!isHome) return;

    function updateActiveSection() {
      const triggerLine = window.innerHeight * 0.35;
      let current: SectionId = "Home";

      for (const id of SECTION_IDS) {
        const element = document.getElementById(id);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= triggerLine) {
            current = id;
          }
        }
      }

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        current = "contact";
      }

      setActiveSection(current);
    }

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, [isHome]);

  function navLinkClass(section: SectionId) {
    return isHome && activeSection === section ? "editorial-link is-active" : "editorial-link";
  }

  const validSocials = socialLinks
    .map((item) => ({ ...item, validUrl: getValidSocialUrl(item.url) }))
    .filter((item): item is typeof item & { validUrl: string } => Boolean(item.validUrl));

  useEffect(() => {
    setReady(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [open]);

  function handleBackToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="min-h-screen overflow-x-clip">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <header className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur-sm">
        <Container className="site-header">
          <Link
            to="/"
            className="inline-flex shrink-0 items-center gap-3.5"
            onClick={() => {
              setOpen(false);
              setActiveSection("Home");
            }}
          >
            {activeLogoUrl && (
              <img
                src={activeLogoUrl}
                alt={brand?.name ?? "Ali Nwar"}
                className="h-12 w-auto max-w-27.5 shrink-0 object-contain"
              />
            )}
            <span className="name-link whitespace-nowrap">
              {brand?.name ?? "Ali Nwar"}
              <span className="text-muted-foreground">{brand?.subtitle ?? "Graphic designer"}</span>
            </span>
          </Link>

          <nav aria-label="Main navigation" className="hidden items-center gap-7 lg:gap-8 md:flex">
            <Link
              to="/"
              className={navLinkClass("Home")}
              // className="editorial-link"
              // activeProps={{ className: "editorial-link is-active" }}
              // activeOptions={{ exact: true }}
            >
              Home
            </Link>
            {/* <Link to="/" hash="services" className={navLinkClass("services")}: (hash="services")> */}
            <Link to="/" hash="services" className={navLinkClass("services")}>
              Services
            </Link>
            <Link to="/" hash="work" className={navLinkClass("work")}>
              Work
            </Link>
            <Link to="/" hash="about" className={navLinkClass("about")}>
              About
            </Link>
            <Link to="/" hash="contact" className={navLinkClass("contact")}>
              Contact
            </Link>
            <Link
              to="/blogs"
              className="editorial-link"
              activeProps={{ className: "editorial-link is-active" }}
            >
              Blogs
            </Link>
            <Button asChild className="ml-2 h-11 px-6 text-sm">
              <Link to="/" hash="contact">
                Let’s Talk <span aria-hidden="true">↗</span>
              </Link>
            </Button>
          </nav>

          {ready && (
            <button
              type="button"
              aria-expanded={open}
              aria-controls="mobile-navigation"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen(!open)}
              className="inline-flex h-11 w-11 items-center justify-center text-foreground md:hidden"
            >
              <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-6 w-6 stroke-current"
                fill="none"
                strokeWidth="1.75"
                strokeLinecap="square"
              >
                {open ? (
                  <>
                    <line x1="5" y1="5" x2="19" y2="19" />
                    <line x1="19" y1="5" x2="5" y2="19" />
                  </>
                ) : (
                  <>
                    <line x1="3" y1="7" x2="21" y2="7" />
                    <line x1="3" y1="12" x2="21" y2="12" />
                    <line x1="3" y1="17" x2="21" y2="17" />
                  </>
                )}
              </svg>
            </button>
          )}
        </Container>

        {open && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="page-container flex flex-col gap-5 border-t border-border bg-background py-6 md:hidden"
          >
            <Link to="/" className={navLinkClass("Home")} onClick={() => setOpen(false)}>
              Home
            </Link>
            <Link
              to="/"
              hash="services"
              className={navLinkClass("services")}
              onClick={() => setOpen(false)}
            >
              Services
            </Link>
            <Link
              to="/"
              hash="work"
              className={navLinkClass("work")}
              onClick={() => setOpen(false)}
            >
              Work
            </Link>
            <Link
              to="/"
              hash="about"
              className={navLinkClass("about")}
              onClick={() => setOpen(false)}
            >
              About
            </Link>
            <Link
              to="/"
              hash="contact"
              className={navLinkClass("contact")}
              onClick={() => setOpen(false)}
            >
              Contact
            </Link>
            <Link to="/blogs" className={navLinkClass("blogs")} onClick={() => setOpen(false)}>
              Blogs
            </Link>
            <div className="pt-2">
              <Button asChild className="h-12 w-full text-sm" onClick={() => setOpen(false)}>
                <Link to="/" hash="contact">
                  Let’s Talk <span aria-hidden="true">↗</span>
                </Link>
              </Button>
            </div>
          </nav>
        )}
      </header>

      <main id="main-content" tabIndex={-1}>
        {children}
      </main>

      <footer className="dark bg-background text-foreground">
        <Container className="py-12 sm:py-16">
          <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
            <div>
              <p className="font-display text-4xl tracking-tight">
                Ali Nwar
                <span className="mt-3 block font-sans text-sm tracking-normal text-muted-foreground">
                  Logo design & visual identity
                </span>
              </p>
              {validSocials.length > 0 && (
                <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2" aria-label="Social links">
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
              )}
            </div>
            <button
              type="button"
              onClick={handleBackToTop}
              className="editorial-link min-h-11 w-fit cursor-pointer text-left"
            >
              Back to top <span aria-hidden="true">↑</span>
            </button>
          </div>
          <div className="mt-12 flex flex-wrap justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground">
            <span>© {new Date().getFullYear()} Ali Nawar. All rights reserved.</span>
            <span>Graphic Design & Brand Identity</span>
          </div>
        </Container>
      </footer>
    </div>
  );
}
