# Ali Nawar — Portfolio Foundation

The home page now includes the client-approved hero text, About biography, and four editorial service rows. Portrait and artwork remain explicitly labeled client-asset placeholders. `/design-system` remains a working visual reference. Selected Work now demonstrates an editorial gallery with four clearly fictional sample projects and generated covers. No admin dashboard or backend integrations are included.

## Supported stack

React 19, TypeScript, TanStack Start/Router, Vite, and Tailwind CSS v4. The scaffold uses Vite with TanStack Start, not a standalone Vite SPA. Preserve the generated configuration and routing conventions. Production targets Cloudflare Workers; future server code must support that runtime.

## Development

Use Bun with the existing package scripts:

```sh
bun install
bun run dev
bun run test --maxWorkers=2
bun run lint
bun run build
```

Lovable supervises the preview server. Do not start a second server in the editor. No environment variables or service credentials are needed for this foundation.

## Module boundaries

| Location                                       | Responsibility                                                                             |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------ |
| `src/routes`                                   | Thin route entry points, route metadata, root layout and error handling                    |
| `src/components/ui`                            | Existing reusable UI primitives                                                            |
| `src/components/layout`                        | Public shell, navigation, section containers and footer                                    |
| `src/components/hero`                          | Asymmetric opening composition with separate image props                                   |
| `src/components/about`                         | Biography, specialization and creative approach                                            |
| `src/components/services`                      | Data-driven editorial service rows                                                         |
| `src/components/design-system`                 | Image frames, project/service specimens, fields and status indicators                      |
| `src/features/projects`                        | Project contracts, separate sample records, category filtering, reusable gallery and cards |
| `src/features/categories/types.ts`             | Dynamic category contract                                                                  |
| `src/features/services/types.ts`               | Editable service contract                                                                  |
| `src/features/site-settings/types.ts`          | Public editable settings contract; no secrets                                              |
| `src/features/site-settings/public-content.ts` | Typed hero/About content and initial service descriptions for later database integration   |
| `src/types/media.ts`                           | Shared image presentation contract                                                         |
| `src/lib`                                      | Existing utilities and error reporting; future data access                                 |
| `src/styles.css`                               | Semantic palette, typography, radius and focus tokens                                      |
| `src/test`                                     | Tests outside the route directory                                                          |

Domain types describe presentation, not a finalized database schema. IDs are opaque strings; category names and project counts must come from content. There is no repository or persistence layer yet. TypeScript contracts do not replace future runtime validation.

## Reserved for later stages

Create modules only when implementing their actual behavior:

- Detailed case studies and contact. Hero, About, Services, Selected Work and the shell already exist.
- A separate `/blogs` route and blog content model.
- Authentication and admin features, with a clear public/admin boundary and server-enforced authorization.
- Lovable Cloud content storage and image uploads. Ask about profile data before authentication work; enable/configure services in their implementation stage. Do not put private values in browser code or public settings.
- Web3Forms contact delivery, configured with the owner’s actual delivery destination and access configuration. Do not claim a form delivers until verified.

## Required later inputs

Real portrait/artwork assets, actual project records, covers and case studies, and contact details. Initial categories are Logos, Visual Identity, Presentations and Brand Guidelines. Explore My Work now scrolls to the gallery; the contact button retains its clear stage notice. Service descriptions and creative-approach wording are draft text for review. Admin account/profile requirements are deferred until authentication is in scope. Domain and launch configuration are deferred until publication.

## Stage boundary

Both preview pages remain marked `noindex, nofollow`. Deliberately update indexing metadata when the portfolio is ready to launch. Keep the default favicon until real branding is supplied. The architecture plan is archived under `.lovable/plan`; current tasks are in `roadmap.md`. Visual standards are documented in `docs/design-system.md`. This stage adds no case-study modal, admin dashboard or database tables.

## Gallery contract

`ProjectGallery` accepts any number of project and category records. Category buttons are derived from records, never category-name branches. Category IDs live in the home-page URL for reload and browser-history support; unknown categories show an empty state. Sample data and generated cover asset pointers are isolated from rendering. Records specify optional year, summary, composition and visual weight. Cards provide keyboard-accessible buttons and per-project stage feedback, not fake detail pages or a case-study modal. Replace `sample-data.ts` inputs with managed records during the later persistence stage. No storage or editing capability is implied.
