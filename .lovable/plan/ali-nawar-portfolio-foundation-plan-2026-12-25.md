# Ali Nawar Portfolio — Foundation Plan

## Goal

Establish a clean, maintainable foundation only. Do not create the full portfolio, a generic landing page, sample projects, or functional admin screens. Stop after foundation verification and wait for the next instruction.

## Confirmed starting point

The project has no application yet. Inspection found only `.gitignore`, which excludes `node_modules/`. No existing components or configuration need preservation. Lovable Cloud requires a web app to be created first.

## Implementation order

1. Scaffold the supported Lovable web app and inspect its generated dependencies, configuration, and conventions before making changes.
2. Retain React, TypeScript, Tailwind CSS, and the supported routing/build setup. Remove promotional template content and leave only a minimal, honest foundation status screen—not a portfolio design.
3. Establish practical module boundaries for shared UI, public portfolio sections, projects, categories, services, site settings, and future administration. Create only meaningful files; document reserved directories rather than adding empty components or speculative abstractions.
4. Define a small initial set of domain types for projects, categories, case-study content, services, and site settings. Keep category identifiers and counts data-driven; do not invent category names, projects, or client copy. Defer database-dependent types until the schema is agreed.
5. Establish reusable navy, black, and white design tokens, global typography defaults, and accessible focus styles. Defer detailed page composition, font selection, and final visual design to the portfolio stage.
6. Record architecture rules in `AGENTS.md`, current stage tasks in `roadmap.md`, and concise setup/development guidance, including configuration that later stages will need.
7. Check the generated application and foundation changes for build errors and verify the minimal screen in the running preview. Commit the foundation changes and stop.

## Technical details

Use the scaffold’s supported TanStack Start conventions, with routes under `src/routes`, rather than introducing a parallel `src/pages` routing system. Vite may be part of the generated tooling, but do not replace the supported application with a standalone Vite SPA. Confirm the exact generated setup during scaffolding.

Suggested separation, adjusted to the scaffold:

```text
src/
  routes/                 Route entry points and root layout
  components/
    ui/                   Shared UI primitives
    layout/               Shared layout elements when needed
  features/
    projects/             Project and case-study domain types
    categories/           Category domain types
    services/             Service domain types
    site-settings/        Shared editable settings types
  lib/                    Shared utilities; later database access
  styles.css              Global styles and design tokens
```

Reserve public section components, authentication, image management, and admin modules for the stages that implement them. Keep route files thin as those features arrive. Do not create fake repositories, mock saves, or authentication placeholders.

## Deferred configuration and limitations

- Backend: no Cloud enablement, database schema, uploads, or backend calls in this stage. When persisted content is implemented, enable Lovable Cloud unless the user already has a connected Supabase project they want preserved.
- Authentication: before implementation, ask whether user profile information is needed; establish secure admin access and permissions in that later stage.
- Contact: Web3Forms integration will require the owner’s delivery destination and access configuration. Do not add a non-delivering form now.
- Content: real project assets, case-study text, biography, contact details, and the four category names are needed for later stages, not for foundation setup.
- Blogs: reserve a separate page in the architecture; defer its content model and editing features until that stage.
- Deployment: defer domain configuration and public launch until the portfolio is ready.

## Acceptance criteria

- Supported application starts and passes the available checks.
- Preview shows only a minimal foundation status, with no invented portfolio content.
- Domain boundaries and reusable design tokens exist without monolithic files or unnecessary dependencies.
- No admin, upload, contact, or database functionality is claimed to exist.
- Foundation documentation makes the next stage straightforward without implementing it.
