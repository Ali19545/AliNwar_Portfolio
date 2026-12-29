import { getSupabaseClient } from "./supabase";
import type { Category } from "@/features/categories/types";
import type { Project } from "@/features/projects/types";
import type { Service } from "@/features/services/types";
import type { BlogPost } from "@/features/blogs/types";
import {
  aboutContent as defaultAbout,
  contactContent as defaultContact,
  heroContent as defaultHero,
  initialServices as defaultServices,
  type AboutContent,
  type HeroContent,
} from "@/features/site-settings/public-content";
import type { ContactContent } from "@/features/site-settings/types";
import { sampleCategories, sampleProjects } from "@/features/projects/sample-data";
import { sampleBlogPosts } from "@/features/blogs/sample-blogs";

export interface PortfolioState {
  hero: HeroContent;
  about: AboutContent;
  contact: ContactContent;
  services: Service[];
  categories: Category[];
  projects: Project[];
  blogs: BlogPost[];
}

export interface DashboardMetrics {
  totalProjects: number;
  publishedProjects: number;
  draftProjects: number;
  categoriesCount: number;
  servicesCount: number;
  blogsCount: number;
}

const STORAGE_KEY = "ali_nawar_portfolio_state_v1";

export function getDefaultPortfolioState(): PortfolioState {
  return {
    hero: defaultHero,
    about: defaultAbout,
    contact: defaultContact,
    services: defaultServices,
    categories: sampleCategories,
    projects: sampleProjects,
    blogs: sampleBlogPosts,
  };
}

export function loadLocalPortfolioState(): PortfolioState {
  if (typeof window === "undefined") return getDefaultPortfolioState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultPortfolioState();
    const parsed = JSON.parse(raw) as Partial<PortfolioState>;
    const defaults = getDefaultPortfolioState();
    return {
      hero: { ...defaults.hero, ...parsed.hero },
      about: { ...defaults.about, ...parsed.about },
      contact: { ...defaults.contact, ...parsed.contact },
      services: Array.isArray(parsed.services) ? parsed.services : defaults.services,
      categories: Array.isArray(parsed.categories) ? parsed.categories : defaults.categories,
      projects: Array.isArray(parsed.projects) ? parsed.projects : defaults.projects,
      blogs: Array.isArray(parsed.blogs) ? parsed.blogs : defaults.blogs,
    };
  } catch {
    return getDefaultPortfolioState();
  }
}

export function saveLocalPortfolioState(state: PortfolioState): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function resetLocalPortfolioState(): PortfolioState {
  const defaults = getDefaultPortfolioState();
  saveLocalPortfolioState(defaults);
  return defaults;
}

export function computeDashboardMetrics(state: PortfolioState): DashboardMetrics {
  const totalProjects = state.projects.length;
  const publishedProjects = state.projects.filter((p) => !p.isSample).length;
  const draftProjects = totalProjects - publishedProjects;

  return {
    totalProjects,
    publishedProjects,
    draftProjects,
    categoriesCount: state.categories.length,
    servicesCount: state.services.length,
    blogsCount: state.blogs.length,
  };
}

export async function uploadPortfolioImage(file: File, folder = "general"): Promise<string> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    throw new Error("Supabase Storage must be connected before uploading media.");
  }

  const ext = file.name.split(".").pop() || "png";
  const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const { error } = await supabase.storage.from("portfolio-media").upload(path, file, {
    upsert: true,
  });

  if (error) throw new Error(error.message);

  const { data } = supabase.storage.from("portfolio-media").getPublicUrl(path);
  return data.publicUrl;
}

// ----------------------------------------------------------------------------
// Real Supabase Authentication (No fake or localStorage auth)
// ----------------------------------------------------------------------------
export async function adminSignIn(
  email: string,
  password: string,
): Promise<{ ok: boolean; error?: string }> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return {
      ok: false,
      error: "Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY first.",
    };
  }

  const { error } = await supabase.auth.signInWithPassword({
    email: email.trim(),
    password,
  });

  if (error) {
    return { ok: false, error: error.message };
  }

  return { ok: true };
}

export async function adminRequestPasswordReset(
  email: string,
): Promise<{ ok: boolean; error?: string }> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return { ok: false, error: "Supabase is not configured." };
  }

  const redirectTo =
    typeof window !== "undefined" ? `${window.location.origin}/admin/login` : undefined;

  const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
    ...(redirectTo ? { redirectTo } : {}),
  });

  if (error) {
    return { ok: false, error: error.message };
  }

  return { ok: true };
}

export async function adminSignOut(): Promise<void> {
  const supabase = getSupabaseClient();
  if (supabase) {
    await supabase.auth.signOut();
  }
}

export async function getAdminSession() {
  const supabase = getSupabaseClient();
  if (!supabase) return null;
  const { data } = await supabase.auth.getSession();
  return data.session;
}
