import { Link } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { Container } from "./section";

export function PublicShell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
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
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <header className="border-b border-border">
        <Container className="site-header">
          <Link to="/" className="name-link" onClick={() => setOpen(false)}>
            Ali Nawar<span className="text-muted-foreground">Graphic designer</span>
          </Link>
          <p className="hidden text-xs text-muted-foreground lg:block">
            Independent practice. Considered design.
          </p>
          <nav aria-label="Main navigation" className="hidden items-center gap-9 md:flex">
            <Link
              to="/"
              className="editorial-link"
              activeProps={{ className: "editorial-link is-active" }}
              activeOptions={{ exact: true }}
            >
              Introduction
            </Link>
            <Link to="/" hash="about" className="editorial-link">
              About
            </Link>
            <Link to="/" hash="services" className="editorial-link">
              Services
            </Link>
            <Link to="/" hash="work" className="editorial-link">
              Work
            </Link>
            <Link
              to="/design-system"
              className="editorial-link"
              activeProps={{ className: "editorial-link is-active" }}
            >
              Design system
            </Link>
          </nav>
          {ready && (
            <Button
              variant="ghost"
              className="md:hidden"
              aria-expanded={open}
              aria-controls="mobile-navigation"
              onClick={() => setOpen(!open)}
            >
              {open ? "Close menu" : "Menu"}
            </Button>
          )}
        </Container>
        {open && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="page-container flex flex-col gap-5 border-t border-border py-6 md:hidden"
          >
            <Link to="/" className="editorial-link" onClick={() => setOpen(false)}>
              Introduction
            </Link>
            <Link to="/" hash="about" className="editorial-link" onClick={() => setOpen(false)}>
              About
            </Link>
            <Link to="/" hash="services" className="editorial-link" onClick={() => setOpen(false)}>
              Services
            </Link>
            <Link to="/" hash="work" className="editorial-link" onClick={() => setOpen(false)}>
              Work
            </Link>
            <Link to="/design-system" className="editorial-link" onClick={() => setOpen(false)}>
              Design system
            </Link>
          </nav>
        )}
      </header>
      <main id="main-content" tabIndex={-1}>
        {children}
      </main>
      <footer className="dark bg-background text-foreground">
        <Container className="py-12 sm:py-16">
          <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
            <p className="font-display text-4xl tracking-tight">
              Ali Nawar
              <span className="mt-3 block font-sans text-sm tracking-normal text-muted-foreground">
                Logo design & visual identity
              </span>
            </p>
            <Link to="/design-system" className="editorial-link w-fit">
              Explore the visual system <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className="mt-12 flex flex-wrap justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground">
            <span>Portfolio in development</span>
            <span>Design foundation / 2026</span>
          </div>
        </Container>
      </footer>
    </>
  );
}
