# Ali Nawar — Visual standards

## Direction

Contemporary editorial, asymmetric, minimal, and typography-led. Do not introduce gradients, glass effects, repeated card grids, decorative floating shapes, or excessive rounding. The `/design-system` page is an interactive reference, not portfolio content.

## Palette

The five supplied sRGB colors are represented as OKLCH tokens in `src/styles.css`:

| Role                     | Color                |
| ------------------------ | -------------------- |
| Primary / brand          | Deep navy `#101D3A`  |
| Foreground               | Near black `#111111` |
| Background               | Pure white `#FFFFFF` |
| Secondary / soft section | Off-white `#F5F5F7`  |
| Muted foreground         | Muted blue `#526789` |

Use semantic utilities, never individual hardcoded colors. `.dark` changes a section to a navy canvas with white foreground and lighter muted text. Borders are palette-derived mixes. Popovers and accent states inherit the appropriate section palette.

## Typography and layout

- Space Grotesk, weight 500, for display and section titles; DM Sans, 400/500, for body text and labels. Google Fonts links are in the root head with system fallbacks.
- Display scale: `clamp(3.25rem, 7.8vw, 8rem)`, line-height .99, controlled negative tracking. Section scale: `clamp(2rem, 3.5vw, 3.5rem)`, line-height 1.1. Body descriptions use comfortable 1.75–1.8 leading and controlled widths.
- `Container` centralizes gutters: `clamp(1.5rem, 5vw, 6rem)` with a 1600px maximum width. `Section` centralizes spacing: `clamp(4rem, 8vw, 8rem)` and light/soft/dark tones.
- Twelve-column opening grid, with typography leading and artwork overlapping the lower-left portrait edge. On mobile the text leads, then the two image frames form a compact layered composition.
- Navigation switches at 768px. Intermediate layout rules apply below 1024px; wide image positioning adjusts at 1500px. Use existing Tailwind breakpoints for other content.
- Image ratios: portrait 4:5, landscape 4:3, artwork square. Real images use `object-contain` to avoid unflattering cropping. Preserve frame dimensions before media loads.

## Reusable elements

Use `Button`, `Input`, `Textarea`, `Label`, and the existing Radix-backed dialog. Buttons and fields are square-edged, with restrained color states and visible focus. Use `SectionHeading`, `ImageFrame`, `ProjectVisual`, `ServicePresentation`, `FormField`, and `StatusIndicator` for future content.

The specimen field intentionally does not submit or persist. The dialog demonstrates Escape dismissal, focus management and focus return. Navigation links point only to existing pages; About and Services links scroll to the public home-page sections, and reference-page anchors remain within the visual reference.

## Motion and accessibility

Use short color/border transitions and smooth in-page navigation. Reduced-motion preference disables smooth scrolling and effectively removes animations/transitions. Avoid heavy motion libraries. Preserve the skip link, main landmark, keyboard focus, labels, dialog title/description, and mobile menu expanded state.

## Real assets and later editing

`EditorialIntroduction` accepts `HeroContent`, including separate optional `portrait` and `artwork` values using the existing `PortfolioImage` contract. Pass real assets when supplied; until then, keep the clearly labeled placeholders. Never fabricate Ali’s portrait or artwork. Initial images load eagerly with high priority; subsequent image frames default to lazy loading.

Future content management must store these two image references separately and pass them into the composition. No upload or admin controls exist yet. Hero wording and biography are now the client’s exact supplied text; service descriptions and the short creative-approach text remain drafts. Explore My Work now scrolls to Selected Work; contact retains its honest stage notice.

## Selected Work

The gallery uses a twelve-column editorial grid with record-configured five/seven-column visual weights, square, 4:3, 16:9 and 4:5 image compositions, and a single column on phones. Categories are record-driven controls with wrapping touch targets, visible keyboard focus, pressed state and a live result count. Image dimensions reserve space; covers load lazily and retain their proportions. All temporary records and generated covers are visibly marked fictional samples, not Ali’s client work. Each card currently toggles a project-specific inline case-study stage notice; no case-study modal exists.
