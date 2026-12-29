import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { MediaUploader } from "./media-uploader";
import {
  deleteAdminBlog,
  deleteAdminService,
  saveAdminSiteSettings,
  slugifyText,
  upsertAdminBlog,
  upsertAdminService,
  type AdminBlogRecord,
  type AdminServiceRecord,
  type AdminSiteSettingsRecord,
} from "@/lib/admin-cms-api";

// ============================================================================
// 1. Site Settings, Hero, About & Contact Manager
// ============================================================================
export function SiteSettingsManager({
  initialSettings,
  section,
  onSaved,
}: {
  initialSettings: AdminSiteSettingsRecord;
  section: "site-hero" | "about" | "contact";
  onSaved: () => Promise<void>;
}) {
  const [form, setForm] = useState<AdminSiteSettingsRecord>(initialSettings);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setFeedback(null);
    setSaving(true);
    try {
      await saveAdminSiteSettings(form);
      await onSaved();
      setFeedback({ type: "ok", text: "Settings saved to database." });
    } catch (err) {
      setFeedback({
        type: "err",
        text: err instanceof Error ? err.message : "Failed to save settings.",
      });
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={(e) => void handleSubmit(e)} className="max-w-4xl space-y-8">
      {section === "site-hero" && (
        <>
          <div className="space-y-6 border border-border p-6">
            <h2 className="font-display text-xl font-medium">Brand Identity & Header</h2>
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>Designer Name *</Label>
                <Input
                  required
                  value={form.designer_name}
                  onChange={(e) => setForm({ ...form, designer_name: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label>Role Subtitle</Label>
                <Input
                  value={form.designer_subtitle}
                  onChange={(e) => setForm({ ...form, designer_subtitle: e.target.value })}
                />
              </div>
            </div>
            <MediaUploader
              label="Brand Logo / Mark (Optional)"
              folder="branding"
              value={form.logo_url}
              onChange={(url) => setForm({ ...form, logo_url: url })}
              helperText="Upload Ali Nawar's official SVG or transparent PNG mark."
            />
          </div>

          <div className="space-y-6 border border-border p-6">
            <h2 className="font-display text-xl font-medium">Hero Section Content & Media</h2>
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>Hero Eyebrow</Label>
                <Input
                  value={form.hero_eyebrow}
                  onChange={(e) => setForm({ ...form, hero_eyebrow: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label>Availability Status</Label>
                <Input
                  value={form.hero_status}
                  onChange={(e) => setForm({ ...form, hero_status: e.target.value })}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Hero Main Title *</Label>
              <Input
                required
                value={form.hero_title}
                onChange={(e) => setForm({ ...form, hero_title: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label>Hero Description</Label>
              <Textarea
                rows={3}
                value={form.hero_description}
                onChange={(e) => setForm({ ...form, hero_description: e.target.value })}
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>Primary CTA Label (Let's Work Together)</Label>
                <Input
                  value={form.hero_secondary_cta}
                  onChange={(e) => setForm({ ...form, hero_secondary_cta: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label>Secondary CTA Label (Explore My Work)</Label>
                <Input
                  value={form.hero_primary_cta}
                  onChange={(e) => setForm({ ...form, hero_primary_cta: e.target.value })}
                />
              </div>
            </div>

            <div className="grid gap-6 pt-2 sm:grid-cols-2">
              <MediaUploader
                label="Hero Designer Portrait (01)"
                folder="hero"
                value={form.hero_portrait_url}
                onChange={(url) => setForm({ ...form, hero_portrait_url: url })}
              />
              <MediaUploader
                label="Hero Featured Work Square"
                folder="hero"
                value={form.hero_artwork_url}
                onChange={(url) => setForm({ ...form, hero_artwork_url: url })}
              />
            </div>
          </div>
        </>
      )}

      {section === "about" && (
        <div className="space-y-6 border border-border p-6">
          <h2 className="font-display text-xl font-medium">About Section & Portrait</h2>
          <div className="space-y-2">
            <Label>Section Eyebrow</Label>
            <Input
              value={form.about_eyebrow}
              onChange={(e) => setForm({ ...form, about_eyebrow: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label>About Headline *</Label>
            <Input
              required
              value={form.about_title}
              onChange={(e) => setForm({ ...form, about_title: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label>Biography *</Label>
            <Textarea
              required
              rows={5}
              value={form.about_content}
              onChange={(e) => setForm({ ...form, about_content: e.target.value })}
            />
          </div>
          {/* <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Specialization</Label>
              <Input
                value={form.about_specialization}
                onChange={(e) => setForm({ ...form, about_specialization: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Creative Approach</Label>
              <Input
                value={form.about_approach}
                onChange={(e) => setForm({ ...form, about_approach: e.target.value })}
              />
            </div>
          </div> */}
          <MediaUploader
            label="About Section Designer Portrait"
            folder="about"
            value={form.profile_image_url}
            onChange={(url) => setForm({ ...form, profile_image_url: url })}
          />
        </div>
      )}

      {section === "contact" && (
        <div className="space-y-6 border border-border p-6">
          <h2 className="font-display text-xl font-medium">Contact Information & Social Links</h2>
          <div className="space-y-2">
            <Label>Contact Headline</Label>
            <Textarea
              rows={2}
              value={form.contact_headline}
              onChange={(e) => setForm({ ...form, contact_headline: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label>Contact Description</Label>
            <Textarea
              rows={3}
              value={form.contact_description}
              onChange={(e) => setForm({ ...form, contact_description: e.target.value })}
            />
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Public Email Address</Label>
              <Input
                type="email"
                placeholder="ali@domain.com"
                value={form.contact_email}
                onChange={(e) => setForm({ ...form, contact_email: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>WhatsApp Number (e.g. 201012345678)</Label>
              <Input
                type="tel"
                placeholder="201012345678"
                value={form.whatsapp_number}
                onChange={(e) => setForm({ ...form, whatsapp_number: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-4 border-t border-border pt-6">
            <div className="flex items-center justify-between">
              <Label>Social Media Links (Empty links are hidden publicly)</Label>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() =>
                  setForm({
                    ...form,
                    social_links: [
                      ...form.social_links,
                      { id: `social-${Date.now()}`, platform: "Platform", url: "" },
                    ],
                  })
                }
              >
                + Add Platform
              </Button>
            </div>
            {form.social_links.map((item, idx) => (
              <div key={item.id} className="grid items-center gap-3 sm:grid-cols-12">
                <Input
                  className="sm:col-span-4"
                  placeholder="Platform Name"
                  value={item.platform}
                  onChange={(e) => {
                    const next = [...form.social_links];
                    next[idx] = { ...item, platform: e.target.value };
                    setForm({ ...form, social_links: next });
                  }}
                />
                <Input
                  className="sm:col-span-7"
                  type="url"
                  placeholder="https://..."
                  value={item.url}
                  onChange={(e) => {
                    const next = [...form.social_links];
                    next[idx] = { ...item, url: e.target.value };
                    setForm({ ...form, social_links: next });
                  }}
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="text-destructive sm:col-span-1"
                  onClick={() =>
                    setForm({
                      ...form,
                      social_links: form.social_links.filter((_, i) => i !== idx),
                    })
                  }
                >
                  ×
                </Button>
              </div>
            ))}
          </div>
        </div>
      )}

      {feedback && (
        <p
          role="status"
          className={`border-l-2 py-2.5 pl-4 text-xs font-medium ${
            feedback.type === "ok"
              ? "border-primary bg-secondary text-foreground"
              : "border-destructive bg-secondary text-destructive"
          }`}
        >
          {feedback.text}
        </p>
      )}

      <Button type="submit" disabled={saving} className="h-11 px-8">
        {saving ? "Saving..." : "Save Changes"}
      </Button>
    </form>
  );
}

// ============================================================================
// 2. Services Manager (Full CRUD + Reorder + Active Toggle)
// ============================================================================
export function ServicesManager({
  services,
  onRefresh,
}: {
  services: AdminServiceRecord[];
  onRefresh: () => Promise<void>;
}) {
  const [editing, setEditing] = useState<(Omit<AdminServiceRecord, "id"> & { id?: string }) | null>(
    null,
  );
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function startNew() {
    setError(null);
    setEditing({
      title: "",
      description: "",
      deliverables: [],
      // category_slug: "",
      // image_url: "",
      sort_order: services.length,
      is_active: true,
    });
  }

  async function handleSave(event: FormEvent) {
    event.preventDefault();
    if (!editing) return;
    setError(null);
    setBusy(true);
    try {
      await upsertAdminService(editing);
      setEditing(null);
      await onRefresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save service.");
    } finally {
      setBusy(false);
    }
  }

  async function handleMove(index: number, direction: -1 | 1) {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= services.length) return;
    const current = services[index];
    const swap = services[targetIndex];
    if (!current || !swap) return;
    setBusy(true);
    try {
      await Promise.all([
        upsertAdminService({ ...current, sort_order: targetIndex }),
        upsertAdminService({ ...swap, sort_order: index }),
      ]);
      await onRefresh();
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="max-w-4xl space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {services.length} {services.length === 1 ? "service" : "services"} configured
        </p>
        <Button type="button" onClick={startNew}>
          + Add Service
        </Button>
      </div>

      {error && (
        <p role="alert" className="border-l-2 border-destructive pl-3 text-xs text-destructive">
          {error}
        </p>
      )}

      {editing && (
        <form onSubmit={(e) => void handleSave(e)} className="space-y-5 border border-primary p-6">
          <h3 className="font-display text-lg font-medium">
            {editing.id ? "Edit Service" : "New Service"}
          </h3>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Service Title *</Label>
              <Input
                required
                value={editing.title}
                onChange={(e) => setEditing({ ...editing, title: e.target.value })}
              />
            </div>
            {/* <div className="space-y-2">
              <Label>Linked Category Slug (Optional)</Label>
              <Input
                placeholder="e.g. logos"
                value={editing.category_slug}
                onChange={(e) => setEditing({ ...editing, category_slug: e.target.value })}
              />
            </div> */}
          </div>

          <div className="space-y-2">
            <Label>Description *</Label>
            <Textarea
              required
              rows={3}
              value={editing.description}
              onChange={(e) => setEditing({ ...editing, description: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label>Deliverables (comma-separated)</Label>
            <Input
              placeholder="Primary Mark, Brand Book PDF, Vector Files"
              value={editing.deliverables.join(", ")}
              onChange={(e) =>
                setEditing({
                  ...editing,
                  deliverables: e.target.value
                    .split(",")
                    .map((s) => s.trim())
                    .filter(Boolean),
                })
              }
            />
          </div>

          {/* <MediaUploader
            label="Service Image (Optional)"
            folder="services"
            value={editing.image_url}
            onChange={(url) => setEditing({ ...editing, image_url: url })}
          /> */}

          <label className="flex items-center gap-2.5 text-sm">
            <input
              type="checkbox"
              checked={editing.is_active}
              onChange={(e) => setEditing({ ...editing, is_active: e.target.checked })}
            />
            <span>Active (visible on public website)</span>
          </label>

          <div className="flex gap-3">
            <Button type="submit" disabled={busy}>
              {busy ? "Saving..." : "Save Service"}
            </Button>
            <Button type="button" variant="outline" onClick={() => setEditing(null)}>
              Cancel
            </Button>
          </div>
        </form>
      )}

      <div className="divide-y divide-border border border-border">
        {services.length === 0 ? (
          <p className="p-6 text-sm text-muted-foreground">No services found.</p>
        ) : (
          services.map((service, index) => (
            <div key={service.id} className="flex flex-wrap items-center justify-between gap-4 p-5">
              <div className="max-w-xl">
                <div className="flex items-center gap-2.5">
                  <span className="font-display text-base font-medium">{service.title}</span>
                  <span
                    className={`px-2 py-0.5 text-[10px] uppercase tracking-wider ${
                      service.is_active
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-muted-foreground"
                    }`}
                  >
                    {service.is_active ? "Active" : "Hidden"}
                  </span>
                </div>
                <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                  {service.description}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={index === 0 || busy}
                  onClick={() => void handleMove(index, -1)}
                  aria-label="Move up"
                >
                  ↑
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={index === services.length - 1 || busy}
                  onClick={() => void handleMove(index, 1)}
                  aria-label="Move down"
                >
                  ↓
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setEditing(service)}
                >
                  Edit
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="text-destructive"
                  onClick={() => {
                    if (!window.confirm(`Delete "${service.title}"?`)) return;
                    void deleteAdminService(service.id).then(onRefresh);
                  }}
                >
                  Delete
                </Button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
// ============================================================================
// 3. Blog Posts Manager (Full CRUD)
// ============================================================================
export function BlogsManager({
  blogs,
  onRefresh,
}: {
  blogs: AdminBlogRecord[];
  onRefresh: () => Promise<void>;
}) {
  const [editing, setEditing] = useState<(Omit<AdminBlogRecord, "id"> & { id?: string }) | null>(
    null,
  );
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function startNew() {
    setError(null);
    setEditing({
      title: "",
      slug: "",
      excerpt: "",
      content: "",
      category: "Brand Strategy",
      cover_image_url: "",
      cover_alt_text: "",
      read_time_minutes: 4,
      published_at: new Date().toISOString().slice(0, 10),
      sort_order: blogs.length,
      is_published: true,
    });
  }

  async function handleSave(event: FormEvent) {
    event.preventDefault();
    if (!editing) return;
    setError(null);
    setBusy(true);
    try {
      await upsertAdminBlog({
        ...editing,
        slug: editing.slug || slugifyText(editing.title),
      });
      setEditing(null);
      await onRefresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save article.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="max-w-4xl space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {blogs.length} {blogs.length === 1 ? "article" : "articles"}
        </p>
        <Button type="button" onClick={startNew}>
          + New Article
        </Button>
      </div>

      {error && (
        <p role="alert" className="border-l-2 border-destructive pl-3 text-xs text-destructive">
          {error}
        </p>
      )}

      {editing && (
        <form onSubmit={(e) => void handleSave(e)} className="space-y-5 border border-primary p-6">
          <h3 className="font-display text-lg font-medium">
            {editing.id ? "Edit Article" : "New Article"}
          </h3>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Article Title *</Label>
              <Input
                required
                value={editing.title}
                onChange={(e) => setEditing({ ...editing, title: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Topic / Category *</Label>
              <Input
                required
                value={editing.category}
                onChange={(e) => setEditing({ ...editing, category: e.target.value })}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-2">
              <Label>URL Slug</Label>
              <Input
                placeholder="auto-generated-from-title"
                value={editing.slug}
                onChange={(e) => setEditing({ ...editing, slug: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Publish Date</Label>
              <Input
                type="date"
                value={editing.published_at}
                onChange={(e) => setEditing({ ...editing, published_at: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <Label>Read Time (Minutes)</Label>
              <Input
                type="number"
                min={1}
                max={60}
                value={editing.read_time_minutes}
                onChange={(e) =>
                  setEditing({ ...editing, read_time_minutes: Number(e.target.value) || 4 })
                }
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label>Short Excerpt *</Label>
            <Textarea
              required
              rows={2}
              value={editing.excerpt}
              onChange={(e) => setEditing({ ...editing, excerpt: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label>Full Article Content *</Label>
            <Textarea
              required
              rows={8}
              placeholder="Separate paragraphs with an empty line..."
              value={editing.content}
              onChange={(e) => setEditing({ ...editing, content: e.target.value })}
            />
          </div>

          <MediaUploader
            label="Article Cover Image (Optional)"
            folder="blogs"
            value={editing.cover_image_url}
            onChange={(url) => setEditing({ ...editing, cover_image_url: url })}
          />

          <label className="flex items-center gap-2.5 text-sm">
            <input
              type="checkbox"
              checked={editing.is_published}
              onChange={(e) => setEditing({ ...editing, is_published: e.target.checked })}
            />
            <span>Published (visible in Design Journal)</span>
          </label>

          <div className="flex gap-3">
            <Button type="submit" disabled={busy}>
              {busy ? "Saving..." : "Save Article"}
            </Button>
            <Button type="button" variant="outline" onClick={() => setEditing(null)}>
              Cancel
            </Button>
          </div>
        </form>
      )}

      <div className="divide-y divide-border border border-border">
        {blogs.length === 0 ? (
          <p className="p-6 text-sm text-muted-foreground">No articles created yet.</p>
        ) : (
          blogs.map((post) => (
            <div key={post.id} className="flex flex-wrap items-center justify-between gap-4 p-5">
              <div className="max-w-xl">
                <div className="flex items-center gap-2.5">
                  <span className="font-display text-base font-medium">{post.title}</span>
                  <span
                    className={`px-2 py-0.5 text-[10px] uppercase tracking-wider ${
                      post.is_published
                        ? "bg-primary text-primary-foreground"
                        : "bg-secondary text-muted-foreground"
                    }`}
                  >
                    {post.is_published ? "Published" : "Draft"}
                  </span>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  {post.category} · {post.published_at} · {post.read_time_minutes} min read
                </p>
              </div>

              <div className="flex items-center gap-2">
                <Button type="button" variant="outline" size="sm" onClick={() => setEditing(post)}>
                  Edit
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="text-destructive"
                  onClick={() => {
                    if (!window.confirm(`Delete article "${post.title}"?`)) return;
                    void deleteAdminBlog(post.id).then(onRefresh);
                  }}
                >
                  Delete
                </Button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
