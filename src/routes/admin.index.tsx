import { useCallback, useEffect, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { adminSignOut, getAdminSession } from "@/lib/admin-store";
import { fetchAdminCmsBundle, type AdminCmsBundle } from "@/lib/admin-cms-api";
import { getSupabaseClient } from "@/lib/supabase";
import {
  BlogsManager,
  ServicesManager,
  SiteSettingsManager,
} from "@/components/admin/site-and-blogs-manager";
import { CategoriesManager, ProjectsManager } from "@/components/admin/projects-manager";

export const Route = createFileRoute("/admin/")({
  head: () => ({
    meta: [
      { title: "Admin Dashboard — Ali Nawar" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminDashboardShell,
});

type NavSection =
  "overview" | "site-hero" | "about" | "services" | "projects" | "categories" | "contact" | "blogs";

const NAV_ITEMS: { id: NavSection; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "site-hero", label: "Site Settings & Hero" },
  { id: "about", label: "About Section" },
  { id: "services", label: "Services" },
  { id: "projects", label: "Projects" },
  { id: "categories", label: "Categories" },
  { id: "contact", label: "Contact & Socials" },
  { id: "blogs", label: "Blogs" },
];

function AdminDashboardShell() {
  const navigate = useNavigate();
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [activeSection, setActiveSection] = useState<NavSection>("overview");
  const [bundle, setBundle] = useState<AdminCmsBundle | null>(null);
  const [loadingData, setLoadingData] = useState(true);
  const [dataError, setDataError] = useState<string | null>(null);

  useEffect(() => {
    const supabase = getSupabaseClient();
    if (!supabase) {
      setCheckingAuth(false);
      void navigate({ to: "/admin/login" });
      return;
    }

    void getAdminSession().then((session) => {
      if (!session) {
        void navigate({ to: "/admin/login" });
      } else {
        setUserEmail(session.user.email ?? "Administrator");
      }
      setCheckingAuth(false);
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session) {
        setUserEmail(null);
        void navigate({ to: "/admin/login" });
      } else {
        setUserEmail(session.user.email ?? "Administrator");
      }
    });

    return () => {
      listener.subscription.unsubscribe();
    };
  }, [navigate]);

  const loadBundle = useCallback(async () => {
    setLoadingData(true);
    setDataError(null);
    try {
      const next = await fetchAdminCmsBundle();
      setBundle(next);
    } catch (err) {
      setDataError(err instanceof Error ? err.message : "Failed to load CMS data.");
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    if (!userEmail) return;
    void loadBundle();
  }, [userEmail, loadBundle]);

  if (checkingAuth) {
    return (
      <div className="flex min-h-screen items-center justify-center text-sm text-muted-foreground">
        Verifying administrator session...
      </div>
    );
  }

  if (!userEmail) return null;

  const publishedCount = bundle?.projects.filter((p) => p.is_published).length ?? 0;
  const draftCount = (bundle?.projects.length ?? 0) - publishedCount;

  return (
    <div className="min-h-screen bg-background text-foreground lg:grid lg:grid-cols-[240px_1fr]">
      <aside className="border-b border-border bg-secondary/40 lg:flex lg:min-h-screen lg:flex-col lg:justify-between lg:border-r lg:border-b-0">
        <div>
          <div className="flex items-center justify-between border-b border-border px-6 py-5">
            <div>
              <p className="font-display text-lg font-medium tracking-tight">Ali Nawar</p>
              <p className="text-[11px] text-muted-foreground">Portfolio Admin</p>
            </div>
            <Link to="/" target="_blank" className="editorial-link text-xs lg:hidden">
              Live Site ↗
            </Link>
          </div>

          <nav
            aria-label="Admin sections"
            className="flex gap-1 overflow-x-auto px-3 py-3 lg:flex-col lg:px-3 lg:py-5"
          >
            {NAV_ITEMS.map((item) => {
              const active = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveSection(item.id)}
                  aria-current={active ? "page" : undefined}
                  className={`shrink-0 px-3 py-2.5 text-left text-xs font-medium transition-colors ${
                    active
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="hidden border-t border-border p-4 lg:block">
          <p className="truncate text-xs text-muted-foreground" title={userEmail}>
            {userEmail}
          </p>
          <div className="mt-3 flex flex-col gap-2">
            <Button variant="outline" size="sm" asChild className="w-full justify-between">
              <Link to="/" target="_blank">
                <span>View Public Site</span>
                <span aria-hidden="true">↗</span>
              </Link>
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="w-full justify-start text-muted-foreground"
              onClick={() => {
                void adminSignOut().then(() => navigate({ to: "/admin/login" }));
              }}
            >
              Sign Out
            </Button>
          </div>
        </div>
      </aside>

      <div className="flex flex-col">
        <header className="flex items-center justify-between border-b border-border px-6 py-5 sm:px-10">
          <div>
            <p className="eyebrow text-muted-foreground">Administration</p>
            <h1 className="font-display mt-1 text-2xl font-medium tracking-tight">
              {NAV_ITEMS.find((i) => i.id === activeSection)?.label}
            </h1>
          </div>

          <Button
            variant="ghost"
            size="sm"
            className="lg:hidden"
            onClick={() => {
              void adminSignOut().then(() => navigate({ to: "/admin/login" }));
            }}
          >
            Sign Out
          </Button>
        </header>

        <main className="flex-1 px-6 py-8 sm:px-10">
          {dataError && (
            <div
              role="alert"
              className="mb-6 border-l-2 border-destructive bg-secondary p-4 text-xs text-destructive"
            >
              {dataError}
            </div>
          )}

          {loadingData && !bundle ? (
            <p className="text-sm text-muted-foreground">Loading database records...</p>
          ) : !bundle ? null : (
            <>
              {activeSection === "overview" && (
                <div className="space-y-8">
                  <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    <div className="border border-border p-6">
                      <p className="eyebrow text-muted-foreground">Total Projects</p>
                      <p className="font-display mt-3 text-4xl font-medium">
                        {bundle.projects.length}
                      </p>
                    </div>
                    <div className="border border-border p-6">
                      <p className="eyebrow text-muted-foreground">Published Projects</p>
                      <p className="font-display mt-3 text-4xl font-medium">{publishedCount}</p>
                    </div>
                    <div className="border border-border p-6">
                      <p className="eyebrow text-muted-foreground">Draft Projects</p>
                      <p className="font-display mt-3 text-4xl font-medium">{draftCount}</p>
                    </div>
                    <div className="border border-border p-6">
                      <p className="eyebrow text-muted-foreground">Categories</p>
                      <p className="font-display mt-3 text-4xl font-medium">
                        {bundle.categories.length}
                      </p>
                    </div>
                    <div className="border border-border p-6">
                      <p className="eyebrow text-muted-foreground">Services</p>
                      <p className="font-display mt-3 text-4xl font-medium">
                        {bundle.services.length}
                      </p>
                    </div>
                    <div className="border border-border p-6">
                      <p className="eyebrow text-muted-foreground">Journal Articles</p>
                      <p className="font-display mt-3 text-4xl font-medium">
                        {bundle.blogs.length}
                      </p>
                    </div>
                  </div>

                  <div className="border border-border p-6">
                    <h2 className="font-display text-lg font-medium">Quick Navigation</h2>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Select a section from the sidebar to manage your portfolio content.
                    </p>
                    <div className="mt-5 flex flex-wrap gap-3">
                      {NAV_ITEMS.filter((i) => i.id !== "overview").map((item) => (
                        <Button
                          key={item.id}
                          variant="outline"
                          size="sm"
                          onClick={() => setActiveSection(item.id)}
                        >
                          {item.label}
                        </Button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {(activeSection === "site-hero" ||
                activeSection === "about" ||
                activeSection === "contact") && (
                <SiteSettingsManager
                  key={activeSection}
                  initialSettings={bundle.settings}
                  section={activeSection}
                  onSaved={loadBundle}
                />
              )}

              {activeSection === "services" && (
                <ServicesManager services={bundle.services} onRefresh={loadBundle} />
              )}

              {activeSection === "categories" && (
                <CategoriesManager
                  categories={bundle.categories}
                  projects={bundle.projects}
                  onRefresh={loadBundle}
                />
              )}

              {activeSection === "projects" && (
                <ProjectsManager
                  projects={bundle.projects}
                  categories={bundle.categories}
                  onRefresh={loadBundle}
                />
              )}

              {activeSection === "blogs" && (
                <BlogsManager blogs={bundle.blogs} onRefresh={loadBundle} />
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
}
