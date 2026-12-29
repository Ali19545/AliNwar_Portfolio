create extension if not exists "pgcrypto";

create or replace function public.handle_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- 1. Site Settings
create table if not exists public.site_settings (
  id uuid primary key default gen_random_uuid(),
  singleton_key text unique not null default 'default' check (singleton_key = 'default'),
  designer_name text not null default 'Ali Nawar',
  designer_subtitle text not null default 'Graphic designer',
  logo_url text,
  hero_eyebrow text not null default 'Ali Nawar / Logo & Visual Identity',
  hero_status text not null default 'Available for new projects',
  hero_title text not null default 'Graphic Designer',
  hero_description text not null default '',
  hero_primary_cta text not null default 'Explore My Work',
  hero_secondary_cta text not null default 'Let''s Work Together',
  hero_portrait_url text,
  hero_artwork_url text,
  about_eyebrow text not null default 'About Ali Nawar',
  about_title text not null default 'Designing clear, enduring identities built to grow your business.',
  about_content text not null default '',
  about_specialization text not null default 'Logo Design, Visual Identity & Brand Guidelines',
  about_approach text not null default '',
  profile_image_url text,
  contact_eyebrow text not null default 'Start a Conversation',
  contact_headline text not null default 'Have a project in mind? Let''s create something meaningful for your brand.',
  contact_description text not null default '',
  contact_email text,
  whatsapp_number text,
  social_links jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

drop trigger if exists set_site_settings_updated_at on public.site_settings;
create trigger set_site_settings_updated_at
  before update on public.site_settings
  for each row execute function public.handle_updated_at();

-- 2. Services
create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  deliverables text[] not null default '{}',
  category_slug text,
  image_url text,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_services_active_order on public.services (is_active, sort_order);

drop trigger if exists set_services_updated_at on public.services;
create trigger set_services_updated_at
  before update on public.services
  for each row execute function public.handle_updated_at();

-- 3. Project Categories
create table if not exists public.project_categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  description text,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_categories_active_order on public.project_categories (is_active, sort_order);

drop trigger if exists set_categories_updated_at on public.project_categories;
create trigger set_categories_updated_at
  before update on public.project_categories
  for each row execute function public.handle_updated_at();

-- 4. Projects & Case Studies
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  category_id uuid references public.project_categories(id) on delete set null,
  title text not null,
  slug text unique not null,
  client_name text,
  project_year integer,
  short_description text,
  introduction text,
  challenge text,
  creative_concept text,
  design_approach text,
  outcome text,
  cover_image_url text,
  alt_text text,
  composition text not null default 'landscape' check (composition in ('square', 'landscape', 'wide', 'portrait')),
  visual_weight text not null default 'standard' check (visual_weight in ('standard', 'featured')),
  external_link_label text,
  external_link_url text,
  sort_order integer not null default 0,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_projects_published_order on public.projects (is_published, sort_order);
create index if not exists idx_projects_category on public.projects (category_id);

drop trigger if exists set_projects_updated_at on public.projects;
create trigger set_projects_updated_at
  before update on public.projects
  for each row execute function public.handle_updated_at();

-- 5. Project Images
create table if not exists public.project_images (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  image_url text not null,
  caption text,
  alt_text text not null default '',
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists idx_project_images_project_order on public.project_images (project_id, sort_order);

-- 6. Blog Posts
create table if not exists public.blog_posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  excerpt text not null,
  content text not null,
  category text not null default 'Brand Strategy',
  cover_image_url text,
  cover_alt_text text,
  read_time_minutes integer not null default 4,
  published_at date not null default current_date,
  sort_order integer not null default 0,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_blog_posts_published on public.blog_posts (is_published, published_at desc, sort_order);

drop trigger if exists set_blog_posts_updated_at on public.blog_posts;
create trigger set_blog_posts_updated_at
  before update on public.blog_posts
  for each row execute function public.handle_updated_at();

-- 7. Row Level Security (RLS)
alter table public.site_settings enable row level security;
alter table public.services enable row level security;
alter table public.project_categories enable row level security;
alter table public.projects enable row level security;
alter table public.project_images enable row level security;
alter table public.blog_posts enable row level security;

drop policy if exists "Public can read site settings" on public.site_settings;
create policy "Public can read site settings"
  on public.site_settings for select
  to anon, authenticated
  using (true);

drop policy if exists "Public can read active services" on public.services;
create policy "Public can read active services"
  on public.services for select
  to anon, authenticated
  using (is_active = true or auth.role() = 'authenticated');

drop policy if exists "Public can read active categories" on public.project_categories;
create policy "Public can read active categories"
  on public.project_categories for select
  to anon, authenticated
  using (is_active = true or auth.role() = 'authenticated');

drop policy if exists "Public can read published projects" on public.projects;
create policy "Public can read published projects"
  on public.projects for select
  to anon, authenticated
  using (is_published = true or auth.role() = 'authenticated');

drop policy if exists "Public can read published project images" on public.project_images;
create policy "Public can read published project images"
  on public.project_images for select
  to anon, authenticated
  using (
    exists (
      select 1 from public.projects p
      where p.id = project_images.project_id
        and (p.is_published = true or auth.role() = 'authenticated')
    )
  );

drop policy if exists "Public can read published blog posts" on public.blog_posts;
create policy "Public can read published blog posts"
  on public.blog_posts for select
  to anon, authenticated
  using (is_published = true or auth.role() = 'authenticated');

drop policy if exists "Authenticated admin full access site_settings" on public.site_settings;
create policy "Authenticated admin full access site_settings"
  on public.site_settings for all
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Authenticated admin full access services" on public.services;
create policy "Authenticated admin full access services"
  on public.services for all
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Authenticated admin full access categories" on public.project_categories;
create policy "Authenticated admin full access categories"
  on public.project_categories for all
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Authenticated admin full access projects" on public.projects;
create policy "Authenticated admin full access projects"
  on public.projects for all
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Authenticated admin full access project_images" on public.project_images;
create policy "Authenticated admin full access project_images"
  on public.project_images for all
  to authenticated
  using (true)
  with check (true);

drop policy if exists "Authenticated admin full access blog_posts" on public.blog_posts;
create policy "Authenticated admin full access blog_posts"
  on public.blog_posts for all
  to authenticated
  using (true)
  with check (true);

-- 8. Storage Bucket
insert into storage.buckets (id, name, public)
values ('portfolio-media', 'portfolio-media', true)
on conflict (id) do nothing;

drop policy if exists "Authenticated admin can upload portfolio media" on storage.objects;
create policy "Authenticated admin can upload portfolio media"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'portfolio-media');

drop policy if exists "Authenticated admin can update portfolio media" on storage.objects;
create policy "Authenticated admin can update portfolio media"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'portfolio-media');

drop policy if exists "Authenticated admin can delete portfolio media" on storage.objects;
create policy "Authenticated admin can delete portfolio media"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'portfolio-media');

-- 9. Initial Seed Data
insert into public.site_settings (
  singleton_key,
  designer_name,
  hero_title,
  hero_description,
  hero_primary_cta,
  hero_secondary_cta,
  about_title,
  about_content,
  about_specialization,
  about_approach,
  contact_headline,
  contact_description,
  social_links
)
values (
  'default',
  'Ali Nawar',
  'Graphic Designer',
  'I am constantly striving to develop within my field in order to deliver professional designs that help increase sales—that is my primary goal.',
  'Explore My Work',
  'Let''s Work Together',
  'Designing clear, enduring identities built to grow your business.',
  'I am Ali Nawar, a logo and visual identity designer. Over years of focused practice, I have helped companies and emerging brands translate their core value into distinctive visual systems that build trust, stand out in competitive markets, and support sustainable sales growth.',
  'Logo Design, Visual Identity & Brand Guidelines',
  'Strategic clarity first—combining continual craft development with a deep focus on each brand''s commercial goals.',
  E'Have a project in mind?\nLet''s create something meaningful for your brand.',
  'Whether you are launching a new venture or refining an established identity, share a few details about your goals and timeline.',
  '[
    {"id": "instagram", "platform": "Instagram", "url": ""},
    {"id": "behance", "platform": "Behance", "url": ""},
    {"id": "linkedin", "platform": "LinkedIn", "url": ""},
    {"id": "tiktok", "platform": "TikTok", "url": ""},
    {"id": "snapchat", "platform": "Snapchat", "url": ""}
  ]'::jsonb
)
on conflict (singleton_key) do nothing;

insert into public.project_categories (name, slug, description, sort_order, is_active)
values
  ('Logos', 'logos', 'Distinctive marks and monograms built for recognition.', 1, true),
  ('Visual Identity', 'visual-identity', 'Cohesive color, typography, and brand systems.', 2, true),
  ('Presentations', 'presentations', 'Clear, persuasive pitch decks and corporate presentations.', 3, true),
  ('Brand Guidelines', 'brand-guidelines', 'Structured brand manuals for consistent execution.', 4, true)
on conflict (slug) do nothing;

insert into public.services (title, description, deliverables, category_slug, sort_order, is_active)
select * from (
  values
    ('Logo Design', 'A distinctive, adaptable logo that expresses your brand’s character and gives customers a clear point of recognition.', array['Primary & Secondary Marks', 'Monogram', 'Vector Master Files'], 'logos', 1, true),
    ('Visual Identity', 'A cohesive system of color, typography, and visual elements that keeps your brand recognizable across every touchpoint.', array['Color & Type System', 'Stationery & Print', 'Social Direction'], 'visual-identity', 2, true),
    ('Presentation Design', 'Clear, engaging presentations that organize your message and help your audience understand the ideas that matter.', array['Pitch Decks', 'Custom Data Visuals', 'Editable Master Slides'], 'presentations', 3, true),
    ('Brand Guidelines', 'Practical guidance for using your identity consistently, giving your team a shared reference for everyday design decisions.', array['Usage Rules', 'Grid & Spacing', 'Brand Book PDF'], 'brand-guidelines', 4, true)
) as seed(title, description, deliverables, category_slug, sort_order, is_active)
where not exists (select 1 from public.services);
