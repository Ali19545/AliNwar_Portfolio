import { getSupabaseClient } from "./supabase";
import { loadLocalPortfolioState } from "./admin-store";
import type { Category } from "@/features/categories/types";
import type { Project, CaseStudyImage } from "@/features/projects/types";
import type { Service } from "@/features/services/types";
import type { BlogPost } from "@/features/blogs/types";
import type { AboutContent, HeroContent } from "@/features/site-settings/public-content";
import {
  aboutContent as defaultAbout,
  contactContent as defaultContact,
  heroContent as defaultHero,
  initialServices as defaultServices,
} from "@/features/site-settings/public-content";
import type { ContactContent, SocialLink } from "@/features/site-settings/types";
import { sampleCategories, sampleProjects } from "@/features/projects/sample-data";
import { sampleBlogPosts } from "@/features/blogs/sample-blogs";

export interface PublicPortfolioBundle {
  hero: HeroContent;
  about: AboutContent;
  contact: ContactContent;
  services: Service[];
  categories: Category[];
  projects: Project[];
  usingDatabase: boolean;
  error?: string;
  brand: {
    name: string;
    subtitle: string;
    logoUrl?: string;
  };
}

export async function fetchPublicPortfolio(): Promise<PublicPortfolioBundle> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    const local = loadLocalPortfolioState();
    return {
      brand: {
        name: "Ali Nwar",
        subtitle: "Graphic designer",
      },

      hero: local.hero,
      about: local.about,
      contact: local.contact,
      services: local.services,
      categories: local.categories,
      projects: local.projects,
      usingDatabase: false,
    };
  }

  try {
    const [settingsRes, servicesRes, categoriesRes, projectsRes, imagesRes] = await Promise.all([
      supabase.from("site_settings").select("*").eq("singleton_key", "default").maybeSingle(),
      supabase
        .from("services")
        .select("*")
        .eq("is_active", true)
        .order("sort_order", { ascending: true }),
      supabase
        .from("project_categories")
        .select("*")
        .eq("is_active", true)
        .order("sort_order", { ascending: true }),
      supabase
        .from("projects")
        .select("*")
        .eq("is_published", true)
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: false }),
      supabase.from("project_images").select("*").order("sort_order", { ascending: true }),
    ]);

    const firstError =
      settingsRes.error ||
      servicesRes.error ||
      categoriesRes.error ||
      projectsRes.error ||
      imagesRes.error;

    if (firstError) {
      throw new Error(firstError.message);
    }

    const row = settingsRes.data;
    const hero: HeroContent = row
      ? {
          heading: row.hero_title || defaultHero.heading,
          description: row.hero_description || defaultHero.description,
          primaryCta: row.hero_primary_cta || defaultHero.primaryCta,
          secondaryCta: row.hero_secondary_cta || defaultHero.secondaryCta,
          ...(row.hero_portrait_url
            ? { portrait: { url: row.hero_portrait_url, alt: `${row.designer_name} portrait` } }
            : {}),
          ...(row.hero_artwork_url
            ? { artwork: { url: row.hero_artwork_url, alt: "Selected brand identity" } }
            : {}),
        }
      : defaultHero;

    const about: AboutContent = row
      ? {
          eyebrow: row.about_eyebrow || defaultAbout.eyebrow,
          heading: row.about_title || defaultAbout.heading,
          biography: row.about_content || defaultAbout.biography,
          specialization: row.about_specialization || defaultAbout.specialization,
          approach: row.about_approach || defaultAbout.approach,
          ...(row.profile_image_url
            ? { portrait: { url: row.profile_image_url, alt: `${row.designer_name} portrait` } }
            : {}),
        }
      : defaultAbout;

    const parsedSocials: SocialLink[] = Array.isArray(row?.social_links)
      ? (row.social_links as SocialLink[])
      : defaultContact.socialLinks;

    const contact: ContactContent = row
      ? {
          eyebrow: row.contact_eyebrow || defaultContact.eyebrow,
          headline: row.contact_headline || defaultContact.headline,
          introduction: row.contact_description || defaultContact.introduction,
          ...(row.contact_email ? { email: row.contact_email } : {}),
          ...(row.whatsapp_number
            ? { whatsappNumber: row.whatsapp_number }
            : defaultContact.whatsappNumber
              ? { whatsappNumber: defaultContact.whatsappNumber }
              : {}),
          socialLinks: parsedSocials,
        }
      : defaultContact;

    const services: Service[] =
      servicesRes.data && servicesRes.data.length > 0
        ? servicesRes.data.map((s) => ({
            id: s.id,
            title: s.title,
            description: s.description,
            ...(s.category_slug ? { categoryId: s.category_slug } : {}),
            ...(Array.isArray(s.deliverables) ? { deliverables: s.deliverables } : {}),
          }))
        : defaultServices;

    const dbCategories: Category[] = (categoriesRes.data ?? []).map((c) => ({
      id: c.id,
      name: c.name,
      slug: c.slug,
    }));

    const imagesByProject = new Map<string, CaseStudyImage[]>();
    for (const img of imagesRes.data ?? []) {
      const list = imagesByProject.get(img.project_id) ?? [];
      list.push({
        url: img.image_url,
        alt: img.alt_text || "Project detail image",
        ...(img.caption ? { caption: img.caption } : {}),
      });
      imagesByProject.set(img.project_id, list);
    }

    const dbProjects: Project[] = (projectsRes.data ?? []).map((p) => {
      const gallery = imagesByProject.get(p.id) ?? [];
      return {
        id: p.id,
        slug: p.slug,
        title: p.title,
        ...(p.short_description ? { summary: p.short_description } : {}),
        ...(p.introduction ? { introduction: p.introduction } : {}),
        ...(p.category_id ? { categoryIds: [p.category_id] } : {}),
        ...(p.client_name ? { client: p.client_name } : {}),
        ...(p.project_year != null ? { year: p.project_year } : {}),
        ...(p.challenge ? { challenge: p.challenge } : {}),
        ...(p.creative_concept ? { concept: p.creative_concept } : {}),
        ...(p.design_approach ? { approach: p.design_approach } : {}),
        ...(p.outcome ? { outcome: p.outcome } : {}),
        ...(p.cover_image_url
          ? {
              cover: {
                url: p.cover_image_url,
                alt: p.alt_text || p.title,
              },
            }
          : {}),
        ...(gallery.length > 0 ? { images: gallery } : {}),
        ...(p.external_link_url
          ? {
              externalLink: {
                url: p.external_link_url,
                ...(p.external_link_label ? { label: p.external_link_label } : {}),
              },
            }
          : {}),
        composition: p.composition ?? "landscape",
        visualWeight: p.visual_weight ?? "standard",
        isSample: false,
      };
    });

    const hasDbProjects = dbProjects.length > 0;

    return {
      brand: {
        name: row?.designer_name || "Ali Nwar",
        subtitle: row?.designer_subtitle || "Graphic designer",
        ...(row?.logo_url ? { logoUrl: row.logo_url } : {}),
      },
      hero,
      about,
      contact,
      services,
      categories: hasDbProjects && dbCategories.length > 0 ? dbCategories : sampleCategories,
      projects: hasDbProjects ? dbProjects : sampleProjects,
      usingDatabase: true,
    };
  } catch (err) {
    return {
      brand: {
        name: "Ali Nwar",
        subtitle: "Graphic designer",
      },
      hero: defaultHero,
      about: defaultAbout,
      contact: defaultContact,
      services: defaultServices,
      categories: sampleCategories,
      projects: sampleProjects,
      usingDatabase: false,
      error: err instanceof Error ? err.message : "Failed to load portfolio content.",
    };
  }
}

export async function fetchPublishedBlogs(): Promise<{
  posts: BlogPost[];
  usingDatabase: boolean;
  error?: string;
}> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    const local = loadLocalPortfolioState();
    return {
      posts: local.blogs.filter((post) => post.isPublished !== false),
      usingDatabase: false,
    };
  }

  try {
    const { data, error } = await supabase
      .from("blog_posts")
      .select("*")
      .eq("is_published", true)
      .order("published_at", { ascending: false })
      .order("sort_order", { ascending: true });

    if (error) throw new Error(error.message);

    if (!data || data.length === 0) {
      return { posts: sampleBlogPosts, usingDatabase: true };
    }

    const posts: BlogPost[] = data.map((row) => ({
      id: row.id,
      slug: row.slug,
      title: row.title,
      excerpt: row.excerpt,
      content: row.content,
      category: row.category,
      publishedAt: row.published_at,
      readTimeMinutes: row.read_time_minutes,
      ...(row.cover_image_url
        ? {
            cover: {
              url: row.cover_image_url,
              alt: row.cover_alt_text || row.title,
            },
          }
        : {}),
      isPublished: row.is_published,
      isSample: false,
    }));

    return { posts, usingDatabase: true };
  } catch (err) {
    return {
      posts: sampleBlogPosts,
      usingDatabase: false,
      error: err instanceof Error ? err.message : "Failed to load articles.",
    };
  }
}
