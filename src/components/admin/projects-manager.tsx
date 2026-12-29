import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { MediaUploader } from "./media-uploader";
import {
  deleteAdminCategorySafely,
  deleteAdminProject,
  slugifyText,
  upsertAdminCategory,
  upsertAdminProject,
  type AdminCategoryRecord,
  type AdminProjectImageRecord,
  type AdminProjectRecord,
} from "@/lib/admin-cms-api";

// ============================================================================
// 1. Categories Manager (Full CRUD + Reorder + Safe Deletion)
// ============================================================================
export function CategoriesManager({
  categories,
  projects,
  onRefresh,
}: {
  categories: AdminCategoryRecord[];
  projects: AdminProjectRecord[];
  onRefresh: () => Promise<void>;
}) {
  const [editing, setEditing] = useState<
    (Omit<AdminCategoryRecord, "id"> & { id?: string }) | null
  >(null);
  const [deletingTarget, setDeletingTarget] = useState<AdminCategoryRecord | null>(null);
  const [reassignId, setReassignId] = useState<string>("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function startNew() {
    setError(null);
    setEditing({
      name: "",
      // slug: "",
      description: "",
      sort_order: categories.length,
      is_active: true,
    });
  }

  async function handleSave(event: FormEvent) {
    event.preventDefault();
    if (!editing) return;
    setError(null);
    setBusy(true);
    try {
      await upsertAdminCategory({
        ...editing,
        slug: slugifyText(editing.slug || editing.name),
      });
      setEditing(null);
      await onRefresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save category.");
    } finally {
      setBusy(false);
    }
  }

  async function handleMove(index: number, direction: -1 | 1) {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= categories.length) return;
    const current = categories[index];
    const swap = categories[targetIndex];
    if (!current || !swap) return;
    setBusy(true);
    try {
      await Promise.all([
        upsertAdminCategory({ ...current, sort_order: targetIndex }),
        upsertAdminCategory({ ...swap, sort_order: index }),
      ]);
      await onRefresh();
    } finally {
      setBusy(false);
    }
  }

  function requestDelete(category: AdminCategoryRecord) {
    const attachedCount = projects.filter((p) => p.category_id === category.id).length;
    if (attachedCount === 0) {
      if (!window.confirm(`Delete category "${category.name}"?`)) return;
      setBusy(true);
      void deleteAdminCategorySafely(category.id, null)
        .then(onRefresh)
        .finally(() => setBusy(false));
      return;
    }

    setReassignId("");
    setDeletingTarget(category);
  }

  async function confirmSafeDelete() {
    if (!deletingTarget) return;
    setBusy(true);
    try {
      await deleteAdminCategorySafely(deletingTarget.id, reassignId || null);
      setDeletingTarget(null);
      await onRefresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete category.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="max-w-4xl space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {categories.length} {categories.length === 1 ? "category" : "categories"}
        </p>
        <Button type="button" onClick={startNew}>
          + Add Category
        </Button>
      </div>

      {error && (
        <p role="alert" className="border-l-2 border-destructive pl-3 text-xs text-destructive">
          {error}
        </p>
      )}

      {deletingTarget && (
        <div className="space-y-4 border border-destructive bg-secondary/40 p-6" role="alert">
          <h3 className="font-display text-lg font-medium text-destructive">
            Safeguard: "{deletingTarget.name}" contains projects
          </h3>
          <p className="text-xs leading-6 text-muted-foreground">
            Choose another category to reassign its projects to, or leave uncategorized before
            deleting.
          </p>
          <select
            className="h-10 w-full border border-input bg-background px-3 text-sm"
            value={reassignId}
            onChange={(e) => setReassignId(e.target.value)}
          >
            <option value="">Leave projects uncategorized</option>
            {categories
              .filter((c) => c.id !== deletingTarget.id)
              .map((c) => (
                <option key={c.id} value={c.id}>
                  Move to: {c.name}
                </option>
              ))}
          </select>
          <div className="flex gap-3">
            <Button
              type="button"
              variant="destructive"
              disabled={busy}
              onClick={() => void confirmSafeDelete()}
            >
              Confirm Reassign & Delete
            </Button>
            <Button type="button" variant="outline" onClick={() => setDeletingTarget(null)}>
              Cancel
            </Button>
          </div>
        </div>
      )}

      {editing && (
        <form onSubmit={(e) => void handleSave(e)} className="space-y-5 border border-primary p-6">
          <h3 className="font-display text-lg font-medium">
            {editing.id ? "Edit Category" : "New Category"}
          </h3>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Category Name *</Label>
              <Input
                required
                value={editing.name}
                onChange={(e) => setEditing({ ...editing, name: e.target.value })}
              />
            </div>
            {/* <div className="space-y-2">
              <Label>URL Slug</Label>
              <Input
                placeholder="auto-generated-slug"
                value={editing.slug}
                onChange={(e) => setEditing({ ...editing, slug: e.target.value })}
              />
            </div> */}
          </div>

          <div className="space-y-2">
            <Label>Description (Optional)</Label>
            <Textarea
              rows={2}
              value={editing.description}
              onChange={(e) => setEditing({ ...editing, description: e.target.value })}
            />
          </div>

          <label className="flex items-center gap-2.5 text-sm">
            <input
              type="checkbox"
              checked={editing.is_active}
              onChange={(e) => setEditing({ ...editing, is_active: e.target.checked })}
            />
            <span>Active (visible in public gallery filter)</span>
          </label>

          <div className="flex gap-3">
            <Button type="submit" disabled={busy}>
              {busy ? "Saving..." : "Save Category"}
            </Button>
            <Button type="button" variant="outline" onClick={() => setEditing(null)}>
              Cancel
            </Button>
          </div>
        </form>
      )}

      <div className="divide-y divide-border border border-border">
        {categories.length === 0 ? (
          <p className="p-6 text-sm text-muted-foreground">No categories configured yet.</p>
        ) : (
          categories.map((cat, index) => {
            const count = projects.filter((p) => p.category_id === cat.id).length;
            return (
              <div key={cat.id} className="flex flex-wrap items-center justify-between gap-4 p-5">
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="font-display text-base font-medium">{cat.name}</span>
                    <span className="text-xs text-muted-foreground">({count} projects)</span>
                    <span
                      className={`px-2 py-0.5 text-[10px] uppercase tracking-wider ${
                        cat.is_active
                          ? "bg-primary text-primary-foreground"
                          : "bg-secondary text-muted-foreground"
                      }`}
                    >
                      {cat.is_active ? "Active" : "Hidden"}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">Slug: {cat.slug}</p>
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
                    disabled={index === categories.length - 1 || busy}
                    onClick={() => void handleMove(index, 1)}
                    aria-label="Move down"
                  >
                    ↓
                  </Button>
                  <Button type="button" variant="outline" size="sm" onClick={() => setEditing(cat)}>
                    Edit
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="text-destructive"
                    onClick={() => requestDelete(cat)}
                  >
                    Delete
                  </Button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

// ============================================================================
// 2. Projects & Case Studies Manager (Full CRUD + Gallery + Reorder + Publish)
// ============================================================================
export function ProjectsManager({
  projects,
  categories,
  onRefresh,
}: {
  projects: AdminProjectRecord[];
  categories: AdminCategoryRecord[];
  onRefresh: () => Promise<void>;
}) {
  const [editing, setEditing] = useState<(Omit<AdminProjectRecord, "id"> & { id?: string }) | null>(
    null,
  );
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function startNew() {
    setError(null);
    setEditing({
      category_id: categories[0]?.id ?? null,
      title: "",
      slug: "",
      client_name: "",
      project_year: new Date().getFullYear(),
      short_description: "",
      introduction: "",
      challenge: "",
      creative_concept: "",
      design_approach: "",
      outcome: "",
      cover_image_url: "",
      alt_text: "",
      composition: "landscape",
      visual_weight: "standard",
      external_link_label: "",
      external_link_url: "",
      sort_order: projects.length,
      is_published: false,
      images: [],
    });
  }

  async function handleSave(event: FormEvent) {
    event.preventDefault();
    if (!editing) return;
    setError(null);
    setBusy(true);
    try {
      await upsertAdminProject({
        ...editing,
        slug: slugifyText(editing.slug || editing.title),
      });
      setEditing(null);
      await onRefresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save project.");
    } finally {
      setBusy(false);
    }
  }

  async function handleMove(index: number, direction: -1 | 1) {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= projects.length) return;
    const current = projects[index];
    const swap = projects[targetIndex];
    if (!current || !swap) return;
    setBusy(true);
    try {
      await Promise.all([
        upsertAdminProject({ ...current, sort_order: targetIndex }),
        upsertAdminProject({ ...swap, sort_order: index }),
      ]);
      await onRefresh();
    } finally {
      setBusy(false);
    }
  }

  function updateGalleryImage(idx: number, patch: Partial<AdminProjectImageRecord>) {
    if (!editing) return;
    const next = [...editing.images];
    const existing = next[idx];
    if (!existing) return;
    next[idx] = { ...existing, ...patch };
    setEditing({ ...editing, images: next });
  }

  function moveGalleryImage(idx: number, direction: -1 | 1) {
    if (!editing) return;
    const target = idx + direction;
    if (target < 0 || target >= editing.images.length) return;
    const next = [...editing.images];
    const a = next[idx];
    const b = next[target];
    if (!a || !b) return;
    next[idx] = b;
    next[target] = a;
    setEditing({ ...editing, images: next });
  }

  return (
    <div className="max-w-4xl space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {projects.length} {projects.length === 1 ? "project" : "projects"} in database
        </p>
        <Button type="button" onClick={startNew}>
          + New Project
        </Button>
      </div>

      {error && (
        <p role="alert" className="border-l-2 border-destructive pl-3 text-xs text-destructive">
          {error}
        </p>
      )}

      {editing && (
        <form onSubmit={(e) => void handleSave(e)} className="space-y-6 border border-primary p-6">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg font-medium">
              {editing.id ? `Edit Project: ${editing.title}` : "Create New Project"}
            </h3>
            <Button type="button" variant="ghost" size="sm" onClick={() => setEditing(null)}>
              Close
            </Button>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-2">
              <Label>Project Title *</Label>
              <Input
                required
                value={editing.title}
                onChange={(e) => setEditing({ ...editing, title: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label>Category</Label>
              <select
                className="h-10 w-full border border-input bg-background px-3 text-sm"
                value={editing.category_id ?? ""}
                onChange={(e) => setEditing({ ...editing, category_id: e.target.value || null })}
              >
                <option value="">Uncategorized</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <Label>Client / Brand Name</Label>
              <Input
                value={editing.client_name}
                onChange={(e) => setEditing({ ...editing, client_name: e.target.value })}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-2">
              <Label>Project Year</Label>
              <Input
                type="number"
                min={1990}
                max={2100}
                value={editing.project_year ?? ""}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    project_year: e.target.value ? Number(e.target.value) : null,
                  })
                }
              />
            </div>

            <div className="space-y-2">
              <Label>Gallery Aspect Ratio</Label>
              <select
                className="h-10 w-full border border-input bg-background px-3 text-sm"
                value={editing.composition}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    composition: e.target.value as AdminProjectRecord["composition"],
                  })
                }
              >
                <option value="landscape">Landscape (4:3)</option>
                <option value="square">Square (1:1)</option>
                <option value="wide">Wide (16:9)</option>
                <option value="portrait">Portrait (4:5)</option>
              </select>
            </div>

            <div className="space-y-2">
              <Label>Grid Card Size</Label>
              <select
                className="h-10 w-full border border-input bg-background px-3 text-sm"
                value={editing.visual_weight}
                onChange={(e) =>
                  setEditing({
                    ...editing,
                    visual_weight: e.target.value as AdminProjectRecord["visual_weight"],
                  })
                }
              >
                <option value="standard">Standard (5 cols)</option>
                <option value="featured">Featured Large (7 cols)</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Short Card Description</Label>
            <Input
              value={editing.short_description}
              onChange={(e) => setEditing({ ...editing, short_description: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label>Case Study Introduction</Label>
            <Textarea
              rows={2}
              value={editing.introduction}
              onChange={(e) => setEditing({ ...editing, introduction: e.target.value })}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>Project Challenge</Label>
              <Textarea
                rows={3}
                value={editing.challenge}
                onChange={(e) => setEditing({ ...editing, challenge: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label>Creative Concept</Label>
              <Textarea
                rows={3}
                value={editing.creative_concept}
                onChange={(e) => setEditing({ ...editing, creative_concept: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label>Design Approach</Label>
              <Textarea
                rows={3}
                value={editing.design_approach}
                onChange={(e) => setEditing({ ...editing, design_approach: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label>Final Outcome</Label>
              <Textarea
                rows={3}
                value={editing.outcome}
                onChange={(e) => setEditing({ ...editing, outcome: e.target.value })}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <MediaUploader
              label="Cover Image *"
              folder="projects/covers"
              value={editing.cover_image_url}
              onChange={(url) => setEditing({ ...editing, cover_image_url: url })}
            />

            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Cover Image Alt Text</Label>
                <Input
                  placeholder="Accessible description of cover visual"
                  value={editing.alt_text}
                  onChange={(e) => setEditing({ ...editing, alt_text: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label>External Link Label (Optional)</Label>
                <Input
                  placeholder="e.g. View Live Brand Book"
                  value={editing.external_link_label}
                  onChange={(e) => setEditing({ ...editing, external_link_label: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label>External Link URL (Optional)</Label>
                <Input
                  type="url"
                  placeholder="https://..."
                  value={editing.external_link_url}
                  onChange={(e) => setEditing({ ...editing, external_link_url: e.target.value })}
                />
              </div>
            </div>
          </div>

          {/* Case Study Gallery Images */}
          <div className="space-y-4 border-t border-border pt-6">
            <div className="flex items-center justify-between">
              <Label className="eyebrow text-muted-foreground">
                Additional Case Study Images ({editing.images.length})
              </Label>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() =>
                  setEditing({
                    ...editing,
                    images: [
                      ...editing.images,
                      {
                        image_url: "",
                        caption: "",
                        alt_text: "",
                        sort_order: editing.images.length,
                      },
                    ],
                  })
                }
              >
                + Add Gallery Image
              </Button>
            </div>

            {editing.images.map((img, idx) => (
              <div key={idx} className="space-y-4 border border-border p-4">
                <div className="flex items-center justify-between">
                  <span className="eyebrow text-muted-foreground">Image #{idx + 1}</span>
                  <div className="flex gap-1.5">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      disabled={idx === 0}
                      onClick={() => moveGalleryImage(idx, -1)}
                    >
                      ↑
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      disabled={idx === editing.images.length - 1}
                      onClick={() => moveGalleryImage(idx, 1)}
                    >
                      ↓
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="text-destructive"
                      onClick={() =>
                        setEditing({
                          ...editing,
                          images: editing.images.filter((_, i) => i !== idx),
                        })
                      }
                    >
                      Remove
                    </Button>
                  </div>
                </div>

                <MediaUploader
                  label="Gallery Image"
                  folder="projects/gallery"
                  value={img.image_url}
                  onChange={(url) => updateGalleryImage(idx, { image_url: url })}
                />

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label>Caption (Optional)</Label>
                    <Input
                      value={img.caption}
                      onChange={(e) => updateGalleryImage(idx, { caption: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Alt Text</Label>
                    <Input
                      value={img.alt_text}
                      onChange={(e) => updateGalleryImage(idx, { alt_text: e.target.value })}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <label className="flex items-center gap-2.5 text-sm font-medium">
            <input
              type="checkbox"
              checked={editing.is_published}
              onChange={(e) => setEditing({ ...editing, is_published: e.target.checked })}
            />
            <span>Published (visible in public portfolio gallery)</span>
          </label>

          <div className="flex gap-3">
            <Button type="submit" disabled={busy}>
              {busy ? "Saving Project..." : "Save Project"}
            </Button>
            <Button type="button" variant="outline" onClick={() => setEditing(null)}>
              Cancel
            </Button>
          </div>
        </form>
      )}

      <div className="divide-y divide-border border border-border">
        {projects.length === 0 ? (
          <p className="p-6 text-sm text-muted-foreground">
            No projects in database yet. Click "+ New Project" to add Ali's first case study.
          </p>
        ) : (
          projects.map((project, index) => {
            const categoryName =
              categories.find((c) => c.id === project.category_id)?.name ?? "Uncategorized";
            return (
              <div
                key={project.id}
                className="flex flex-wrap items-center justify-between gap-4 p-5"
              >
                <div className="flex items-center gap-4">
                  {project.cover_image_url && (
                    <img
                      src={project.cover_image_url}
                      alt={project.title}
                      className="h-14 w-20 border border-border object-cover"
                    />
                  )}
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span className="font-display text-base font-medium">{project.title}</span>
                      <span
                        className={`px-2 py-0.5 text-[10px] uppercase tracking-wider ${
                          project.is_published
                            ? "bg-primary text-primary-foreground"
                            : "bg-secondary text-muted-foreground"
                        }`}
                      >
                        {project.is_published ? "Published" : "Draft"}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {categoryName}
                      {project.client_name ? ` · ${project.client_name}` : ""}
                      {project.project_year ? ` · ${project.project_year}` : ""}
                    </p>
                  </div>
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
                    disabled={index === projects.length - 1 || busy}
                    onClick={() => void handleMove(index, 1)}
                    aria-label="Move down"
                  >
                    ↓
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setEditing(project)}
                  >
                    Edit
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="text-destructive"
                    onClick={() => {
                      if (!window.confirm(`Delete project "${project.title}" permanently?`)) return;
                      void deleteAdminProject(project.id).then(onRefresh);
                    }}
                  >
                    Delete
                  </Button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
