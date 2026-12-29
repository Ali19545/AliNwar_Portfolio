import { getSupabaseClient } from "./supabase";
import type { SocialLink } from "@/features/site-settings/types";

export interface AdminSiteSettingsRecord {
  id?: string;
  designer_name: string;
  designer_subtitle: string;
  logo_url: string;
  hero_eyebrow: string;
  hero_status: string;
  hero_title: string;
  hero_description: string;
  hero_primary_cta: string;
  hero_secondary_cta: string;
  hero_portrait_url: string;
  hero_artwork_url: string;
  about_eyebrow: string;
  about_title: string;
  about_content: string;
  about_specialization: string;
  about_approach: string;
  profile_image_url: string;
  contact_eyebrow: string;
  contact_headline: string;
  contact_description: string;
  contact_email: string;
  whatsapp_number: string;
  social_links: SocialLink[];
}

export interface AdminServiceRecord {
  id: string;
  title: string;
  description: string;
  deliverables: string[];
  category_slug: string;
  image_url: string;
  sort_order: number;
  is_active: boolean;
}

export interface AdminCategoryRecord {
  id: string;
  name: string;
  slug: string;
  description: string;
  sort_order: number;
  is_active: boolean;
}

export interface AdminProjectImageRecord {
  id?: string;
  project_id?: string;
  image_url: string;
  caption: string;
  alt_text: string;
  sort_order: number;
}

export interface AdminProjectRecord {
  id: string;
  category_id: string | null;
  title: string;
  slug: string;
  client_name: string;
  project_year: number | null;
  short_description: string;
  introduction: string;
  challenge: string;
  creative_concept: string;
  design_approach: string;
  outcome: string;
  cover_image_url: string;
  alt_text: string;
  composition: "square" | "landscape" | "wide" | "portrait";
  visual_weight: "standard" | "featured";
  external_link_label: string;
  external_link_url: string;
  sort_order: number;
  is_published: boolean;
  images: AdminProjectImageRecord[];
}

export interface AdminBlogRecord {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  cover_image_url: string;
  cover_alt_text: string;
  read_time_minutes: number;
  published_at: string;
  sort_order: number;
  is_published: boolean;
}

export interface AdminCmsBundle {
  settings: AdminSiteSettingsRecord;
  services: AdminServiceRecord[];
  categories: AdminCategoryRecord[];
  projects: AdminProjectRecord[];
  blogs: AdminBlogRecord[];
}

const ALLOWED_MIME_TYPES = ["image/jpeg", "image/png", "image/webp", "image/svg+xml", "image/avif"];
const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB

export function slugifyText(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function requireClient() {
  const client = getSupabaseClient();
  if (!client) {
    throw new Error("Supabase is not configured. Check your .env credentials.");
  }
  return client;
}

// ----------------------------------------------------------------------------
// Storage Upload & Safe Deletion
// ----------------------------------------------------------------------------
export async function uploadCmsImage(file: File, folder: string): Promise<string> {
  if (!ALLOWED_MIME_TYPES.includes(file.type)) {
    throw new Error("Unsupported image format. Please use WebP, PNG, JPG, SVG, or AVIF.");
  }
  if (file.size > MAX_IMAGE_BYTES) {
    throw new Error("Image file is too large. Maximum allowed size is 5 MB.");
  }

  const supabase = requireClient();
  const ext = file.name.split(".").pop()?.toLowerCase() || "webp";
  const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

  const { error } = await supabase.storage.from("portfolio-media").upload(path, file, {
    cacheControl: "3600",
    upsert: false,
  });

  if (error) throw new Error(error.message);

  const { data } = supabase.storage.from("portfolio-media").getPublicUrl(path);
  return data.publicUrl;
}

export async function deleteCmsImageByUrl(publicUrl: string): Promise<void> {
  if (!publicUrl.includes("/storage/v1/object/public/portfolio-media/")) return;
  const supabase = requireClient();
  const path = publicUrl.split("/storage/v1/object/public/portfolio-media/")[1];
  if (!path) return;
  await supabase.storage.from("portfolio-media").remove([decodeURIComponent(path)]);
}

// ----------------------------------------------------------------------------
// Fetch Complete Admin Data
// ----------------------------------------------------------------------------
export async function fetchAdminCmsBundle(): Promise<AdminCmsBundle> {
  const supabase = requireClient();

  const [settingsRes, servicesRes, categoriesRes, projectsRes, imagesRes, blogsRes] =
    await Promise.all([
      supabase.from("site_settings").select("*").eq("singleton_key", "default").maybeSingle(),
      supabase.from("services").select("*").order("sort_order", { ascending: true }),
      supabase.from("project_categories").select("*").order("sort_order", { ascending: true }),
      supabase
        .from("projects")
        .select("*")
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: false }),
      supabase.from("project_images").select("*").order("sort_order", { ascending: true }),
      supabase
        .from("blog_posts")
        .select("*")
        .order("published_at", { ascending: false })
        .order("sort_order", { ascending: true }),
    ]);

  const firstError =
    settingsRes.error ||
    servicesRes.error ||
    categoriesRes.error ||
    projectsRes.error ||
    imagesRes.error ||
    blogsRes.error;

  if (firstError) throw new Error(firstError.message);

  const s = settingsRes.data;
  const settings: AdminSiteSettingsRecord = {
    ...(s?.id ? { id: s.id } : {}),
    designer_name: s?.designer_name ?? "Ali Nawar",
    designer_subtitle: s?.designer_subtitle ?? "Graphic designer",
    logo_url: s?.logo_url ?? "",
    hero_eyebrow: s?.hero_eyebrow ?? "Ali Nawar / Logo & Visual Identity",
    hero_status: s?.hero_status ?? "Available for new projects",
    hero_title: s?.hero_title ?? "Graphic Designer",
    hero_description: s?.hero_description ?? "",
    hero_primary_cta: s?.hero_primary_cta ?? "Explore My Work",
    hero_secondary_cta: s?.hero_secondary_cta ?? "Let's Work Together",
    hero_portrait_url: s?.hero_portrait_url ?? "",
    hero_artwork_url: s?.hero_artwork_url ?? "",
    about_eyebrow: s?.about_eyebrow ?? "About Ali Nawar",
    about_title: s?.about_title ?? "",
    about_content: s?.about_content ?? "",
    about_specialization: s?.about_specialization ?? "",
    about_approach: s?.about_approach ?? "",
    profile_image_url: s?.profile_image_url ?? "",
    contact_eyebrow: s?.contact_eyebrow ?? "Start a Conversation",
    contact_headline: s?.contact_headline ?? "",
    contact_description: s?.contact_description ?? "",
    contact_email: s?.contact_email ?? "",
    whatsapp_number: s?.whatsapp_number ?? "",
    social_links: Array.isArray(s?.social_links) ? (s.social_links as SocialLink[]) : [],
  };

  const services: AdminServiceRecord[] = (servicesRes.data ?? []).map((row) => ({
    id: row.id,
    title: row.title,
    description: row.description,
    deliverables: Array.isArray(row.deliverables) ? row.deliverables : [],
    category_slug: row.category_slug ?? "",
    image_url: row.image_url ?? "",
    sort_order: row.sort_order ?? 0,
    is_active: row.is_active ?? true,
  }));

  const categories: AdminCategoryRecord[] = (categoriesRes.data ?? []).map((row) => ({
    id: row.id,
    name: row.name,
    slug: row.slug,
    description: row.description ?? "",
    sort_order: row.sort_order ?? 0,
    is_active: row.is_active ?? true,
  }));

  const imagesMap = new Map<string, AdminProjectImageRecord[]>();
  for (const img of imagesRes.data ?? []) {
    const list = imagesMap.get(img.project_id) ?? [];
    list.push({
      id: img.id,
      project_id: img.project_id,
      image_url: img.image_url,
      caption: img.caption ?? "",
      alt_text: img.alt_text ?? "",
      sort_order: img.sort_order ?? 0,
    });
    imagesMap.set(img.project_id, list);
  }

  const projects: AdminProjectRecord[] = (projectsRes.data ?? []).map((row) => ({
    id: row.id,
    category_id: row.category_id ?? null,
    title: row.title,
    slug: row.slug,
    client_name: row.client_name ?? "",
    project_year: row.project_year ?? null,
    short_description: row.short_description ?? "",
    introduction: row.introduction ?? "",
    challenge: row.challenge ?? "",
    creative_concept: row.creative_concept ?? "",
    design_approach: row.design_approach ?? "",
    outcome: row.outcome ?? "",
    cover_image_url: row.cover_image_url ?? "",
    alt_text: row.alt_text ?? "",
    composition: row.composition ?? "landscape",
    visual_weight: row.visual_weight ?? "standard",
    external_link_label: row.external_link_label ?? "",
    external_link_url: row.external_link_url ?? "",
    sort_order: row.sort_order ?? 0,
    is_published: row.is_published ?? false,
    images: imagesMap.get(row.id) ?? [],
  }));

  const blogs: AdminBlogRecord[] = (blogsRes.data ?? []).map((row) => ({
    id: row.id,
    title: row.title,
    slug: row.slug,
    excerpt: row.excerpt,
    content: row.content,
    category: row.category ?? "Brand Strategy",
    cover_image_url: row.cover_image_url ?? "",
    cover_alt_text: row.cover_alt_text ?? "",
    read_time_minutes: row.read_time_minutes ?? 4,
    published_at: row.published_at ?? new Date().toISOString().slice(0, 10),
    sort_order: row.sort_order ?? 0,
    is_published: row.is_published ?? false,
  }));

  return { settings, services, categories, projects, blogs };
}

// ----------------------------------------------------------------------------
// Site Settings Persistence
// ----------------------------------------------------------------------------
export async function saveAdminSiteSettings(settings: AdminSiteSettingsRecord): Promise<void> {
  const supabase = requireClient();
  const payload = {
    singleton_key: "default",
    designer_name: settings.designer_name.trim(),
    designer_subtitle: settings.designer_subtitle.trim(),
    logo_url: settings.logo_url.trim() || null,
    hero_eyebrow: settings.hero_eyebrow.trim(),
    hero_status: settings.hero_status.trim(),
    hero_title: settings.hero_title.trim(),
    hero_description: settings.hero_description.trim(),
    hero_primary_cta: settings.hero_primary_cta.trim(),
    hero_secondary_cta: settings.hero_secondary_cta.trim(),
    hero_portrait_url: settings.hero_portrait_url.trim() || null,
    hero_artwork_url: settings.hero_artwork_url.trim() || null,
    about_eyebrow: settings.about_eyebrow.trim(),
    about_title: settings.about_title.trim(),
    about_content: settings.about_content.trim(),
    about_specialization: settings.about_specialization.trim(),
    about_approach: settings.about_approach.trim(),
    profile_image_url: settings.profile_image_url.trim() || null,
    contact_eyebrow: settings.contact_eyebrow.trim(),
    contact_headline: settings.contact_headline.trim(),
    contact_description: settings.contact_description.trim(),
    contact_email: settings.contact_email.trim() || null,
    whatsapp_number: settings.whatsapp_number.trim() || null,
    social_links: settings.social_links,
  };

  const { error } = await supabase
    .from("site_settings")
    .upsert(payload, { onConflict: "singleton_key" });

  if (error) throw new Error(error.message);
}

// ----------------------------------------------------------------------------
// Services CRUD
// ----------------------------------------------------------------------------
export async function upsertAdminService(
  service: Omit<AdminServiceRecord, "id"> & { id?: string },
): Promise<void> {
  const supabase = requireClient();
  const payload = {
    ...(service.id ? { id: service.id } : {}),
    title: service.title.trim(),
    description: service.description.trim(),
    deliverables: service.deliverables,
    category_slug: service.category_slug.trim() || null,
    image_url: service.image_url.trim() || null,
    sort_order: service.sort_order,
    is_active: service.is_active,
  };

  const { error } = await supabase.from("services").upsert(payload);
  if (error) throw new Error(error.message);
}

export async function deleteAdminService(id: string): Promise<void> {
  const supabase = requireClient();
  const { error } = await supabase.from("services").delete().eq("id", id);
  if (error) throw new Error(error.message);
}

// ----------------------------------------------------------------------------
// Categories CRUD (with Project Safeguards)
// ----------------------------------------------------------------------------
export async function upsertAdminCategory(
  category: Omit<AdminCategoryRecord, "id"> & { id?: string },
): Promise<void> {
  const supabase = requireClient();
  const slug = slugifyText(category.slug || category.name);
  if (!slug) throw new Error("Category slug cannot be empty.");

  const payload = {
    ...(category.id ? { id: category.id } : {}),
    name: category.name.trim(),
    slug,
    description: category.description.trim() || null,
    sort_order: category.sort_order,
    is_active: category.is_active,
  };

  const { error } = await supabase.from("project_categories").upsert(payload);
  if (error) throw new Error(error.message);
}

export async function deleteAdminCategorySafely(
  categoryId: string,
  reassignmentTargetId: string | null,
): Promise<void> {
  const supabase = requireClient();

  const { error: reassignError } = await supabase
    .from("projects")
    .update({ category_id: reassignmentTargetId })
    .eq("category_id", categoryId);

  if (reassignError) throw new Error(reassignError.message);

  const { error } = await supabase.from("project_categories").delete().eq("id", categoryId);
  if (error) throw new Error(error.message);
}

// ----------------------------------------------------------------------------
// Projects & Case Study Images CRUD
// ----------------------------------------------------------------------------
export async function upsertAdminProject(
  project: Omit<AdminProjectRecord, "id"> & { id?: string },
): Promise<void> {
  const supabase = requireClient();
  const slug = slugifyText(project.slug || project.title) || `project-${Date.now()}`;

  const payload = {
    ...(project.id ? { id: project.id } : {}),
    category_id: project.category_id || null,
    title: project.title.trim(),
    slug,
    client_name: project.client_name.trim() || null,
    project_year: project.project_year,
    short_description: project.short_description.trim() || null,
    introduction: project.introduction.trim() || null,
    challenge: project.challenge.trim() || null,
    creative_concept: project.creative_concept.trim() || null,
    design_approach: project.design_approach.trim() || null,
    outcome: project.outcome.trim() || null,
    cover_image_url: project.cover_image_url.trim() || null,
    alt_text: project.alt_text.trim() || null,
    composition: project.composition,
    visual_weight: project.visual_weight,
    external_link_label: project.external_link_label.trim() || null,
    external_link_url: project.external_link_url.trim() || null,
    sort_order: project.sort_order,
    is_published: project.is_published,
  };

  const { data: savedProject, error } = await supabase
    .from("projects")
    .upsert(payload)
    .select("id")
    .single();

  if (error || !savedProject) {
    throw new Error(error?.message ?? "Failed to save project.");
  }

  const projectId = savedProject.id as string;

  const { error: clearImgErr } = await supabase
    .from("project_images")
    .delete()
    .eq("project_id", projectId);

  if (clearImgErr) throw new Error(clearImgErr.message);

  const validImages = project.images.filter((img) => img.image_url.trim());
  if (validImages.length > 0) {
    const imageRows = validImages.map((img, index) => ({
      project_id: projectId,
      image_url: img.image_url.trim(),
      caption: img.caption.trim() || null,
      alt_text: img.alt_text.trim() || project.title.trim(),
      sort_order: index,
    }));

    const { error: insertImgErr } = await supabase.from("project_images").insert(imageRows);
    if (insertImgErr) throw new Error(insertImgErr.message);
  }
}

export async function deleteAdminProject(projectId: string): Promise<void> {
  const supabase = requireClient();
  const { error } = await supabase.from("projects").delete().eq("id", projectId);
  if (error) throw new Error(error.message);
}

// ----------------------------------------------------------------------------
// Blog Posts CRUD
// ----------------------------------------------------------------------------
export async function upsertAdminBlog(
  post: Omit<AdminBlogRecord, "id"> & { id?: string },
): Promise<void> {
  const supabase = requireClient();
  const slug = slugifyText(post.slug || post.title) || `post-${Date.now()}`;

  const payload = {
    ...(post.id ? { id: post.id } : {}),
    title: post.title.trim(),
    slug,
    excerpt: post.excerpt.trim(),
    content: post.content.trim(),
    category: post.category.trim() || "Brand Strategy",
    cover_image_url: post.cover_image_url.trim() || null,
    cover_alt_text: post.cover_alt_text.trim() || null,
    read_time_minutes: post.read_time_minutes || 4,
    published_at: post.published_at || new Date().toISOString().slice(0, 10),
    sort_order: post.sort_order,
    is_published: post.is_published,
  };

  const { error } = await supabase.from("blog_posts").upsert(payload);
  if (error) throw new Error(error.message);
}

export async function deleteAdminBlog(id: string): Promise<void> {
  const supabase = requireClient();
  const { error } = await supabase.from("blog_posts").delete().eq("id", id);
  if (error) throw new Error(error.message);
}
