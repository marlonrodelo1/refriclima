@AGENTS.md

# Claude Code — Project Notes

The block above imports `AGENTS.md`, which is the single source of truth for
agent instructions. Edit `AGENTS.md` (not this file) and run
`bash scripts/sync-agent-rules.sh` to regenerate the platform copies in
`.github/`, `.clinerules`, `.continue/`, and `.amazonq/`. The notes below are
Claude-specific and describe the current state of this checkout.

## Current state of this checkout

This repo started life as the AI Website Cloner Template
(`JCodesMore/ai-website-cloner-template`) and has been used to clone
**electrorefriclima.com** (Tenerife appliance/HVAC repair, Spanish-language).
The `src/` tree therefore contains real components for that site, not template
stubs. Treat the current page as the active clone: edit it, don't re-clone it
unless asked.

- `src/app/page.tsx` — composes the full clone in section order: `Header` →
  `HeroSection` → `ServicesIntro` → `Testimonials` → `WelcomeBanner` →
  `Features` → `ServicesGallery` → `BlogSection` → `Footer` + `CopyrightBar`,
  with `FloatingWidgets` overlaid.
- `src/app/layout.tsx` — loads four Google fonts via `next/font/google`
  (`Outfit`, `Roboto Flex`, `Bree Serif`, `Allura`) and exposes them as the
  CSS variables `--font-outfit`, `--font-roboto-flex`, `--font-bree`,
  `--font-allura`. `lang="es"`. SEO icons live in `public/seo/`.
- `src/app/globals.css` — Tailwind v4 entry. Defines the brand tokens
  (`--color-brand-cyan` `#88d4ef`, `--color-brand-red` `#e02b20`,
  `--color-brand-blue-dark` `#0a0a3a`, `--color-nav-overlay`
  `rgba(1,0,35,0.62)`, `--color-bg-soft` `#f2f7f8`, `--color-dark-band`
  `#3a3a3a`, `--color-dark-footer` `#1f2530`) plus shadcn’s
  light/dark variable set, and the `wavy-divider-bottom`, `hover-lift`, and
  `img-zoom` utility classes used by section components.
- `src/components/` — section components in PascalCase files
  (`Header.tsx`, `HeroSection.tsx`, `ServicesIntro.tsx`, `Testimonials.tsx`,
  `WelcomeBanner.tsx`, `Features.tsx`, `ServicesGallery.tsx`, `BlogSection.tsx`,
  `Footer.tsx`, `FloatingWidgets.tsx`) plus `icons.tsx` for inline SVGs and
  `ui/button.tsx` (the only shadcn primitive currently installed).
- `src/lib/utils.ts` — single `cn()` helper (`clsx` + `tailwind-merge`).
- `src/types/content.ts` — shared interfaces (`ServiceCard`, `Testimonial`,
  `Feature`, `BlogPost`, `GalleryImage`).
- `src/hooks/` — empty; add custom hooks here.
- `public/images/` — cloned WordPress assets (logo, brushed-metal hero
  background, team/work photos, blog thumbs, etc.). `public/seo/` holds
  favicons. `public/videos/` is empty.
- `docs/research/` — extraction artefacts from the clone:
  `DESIGN_TOKENS.md`, `PAGE_TOPOLOGY.md`, `BEHAVIORS.md`, and the generic
  `INSPECTION_GUIDE.md` (which `AGENTS.md` imports). Read these before
  changing layout, spacing, or colors — they record the target's measured
  values.
- `scripts/download-assets.mjs` — one-off Node script that re-downloads the
  WordPress assets for this specific clone from `electrorefriclima.com`. Run
  with `node scripts/download-assets.mjs` only if `public/images/` is missing
  or stale.

## Conventions in use here

- **Path alias:** `@/*` → `src/*` (`tsconfig.json`).
- **shadcn config (`components.json`):** style `base-nova`, base color
  `neutral`, RSC + TSX, icons via `lucide`. Aliases: `components` →
  `@/components`, `utils` → `@/lib/utils`, `ui` → `@/components/ui`,
  `lib` → `@/lib`, `hooks` → `@/hooks`. Add new primitives with
  `npx shadcn@latest add <name>`.
- **Client components** are marked with `"use client"` only when they need
  state or effects (e.g. `Header.tsx`'s scroll listener and mobile menu).
  Default to server components.
- **Images** use `next/image` with explicit `width`/`height` (or `fill`).
  Asset paths are relative to `public/`.
- **Brand colors** are referenced both via the Tailwind tokens defined in
  `globals.css` (e.g. `bg-nav-overlay`) and as inline hex literals
  (`bg-[#e02b20]`, `text-[#88d4ef]`). Both styles are present in existing
  components — match the surrounding file rather than refactoring opportunistically.
- **Container width:** sections use `max-w-[1180px]` centered with `mx-auto px-4`,
  which mirrors Divi's `.et_pb_row` width recorded in `PAGE_TOPOLOGY.md`.
- **Next.js output** is `standalone` (`next.config.ts`) so the Docker image
  in `Dockerfile` can ship a minimal runtime.

## Commands

| Command | Purpose |
|---|---|
| `npm run dev` | Next dev server (port 3000) |
| `npm run build` | Production build (standalone output) |
| `npm run start` | Run the production build |
| `npm run lint` | ESLint (`eslint-config-next` core-web-vitals + typescript) |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run check` | `lint` + `typecheck` + `build` — run before declaring work done |
| `docker compose up app --build` | Production container |
| `docker compose up dev --build` | Dev container on port 3001 |

Node **24+** is required (`package.json` `engines`, `.nvmrc`). CI in
`.github/workflows/` runs lint + typecheck + build on every push/PR.

## Workflow expectations

- Develop on the branch this session was given
  (`claude/add-claude-documentation-hdEMh` or whatever the harness assigned)
  and push there with `git push -u origin <branch>`. Do not push to other
  branches.
- Don't open a pull request unless the user explicitly asks.
- After editing `AGENTS.md`, run `bash scripts/sync-agent-rules.sh`. After
  editing `.claude/skills/clone-website/SKILL.md`, run
  `node scripts/sync-skills.mjs`. Both regenerated trees are committed.
- The `/clone-website` skill (in `.claude/skills/clone-website/SKILL.md`) is
  the multi-phase orchestrator that spawns parallel builder agents in git
  worktrees. Don't re-run it on this checkout unless explicitly asked — the
  electrorefriclima clone already exists in `src/`.
- For multi-agent work (per `AGENTS.md`'s "MOST IMPORTANT NOTES"), give each
  teammate its own worktree branch and merge at the end as the orchestrator,
  resolving conflicts with full context.

## Things to be careful about

- Next.js 16 + React 19 + Tailwind v4 are recent; the `AGENTS.md` banner
  warns that APIs may differ from training data. When in doubt, consult
  `node_modules/next/dist/docs/` rather than guessing.
- `globals.css` uses Tailwind v4 syntax (`@theme inline`, `@custom-variant`,
  `@apply` inside `@layer base`). Don't migrate it back to v3-style config.
- The clone's typography substitutes Google Fonts for the proprietary
  Dexperdy face (see `DESIGN_TOKENS.md`). Don't swap fonts without updating
  that doc.
- `output: "standalone"` means the build copies a minimal server bundle —
  if you add runtime file reads outside `public/`, verify they survive the
  standalone trace.
