# The Mind Takeaway — Website

## What

Professional website for The Mind Takeaway LTD — a leadership coaching and consultancy firm based in Berlin and London. Replaces their existing Wix site with a fast, SEO-optimised Angular application with server-side rendering.

## Why

The current Wix site is fully client-side rendered (invisible to search engines), has no podcast integration, and no self-service booking. This rebuild addresses all of those gaps while providing a professional, modern web presence.

## Client

- **Company**: The Mind Takeaway LTD (Est. 2018, England & Wales)
- **Founders**: Mira Culic Griffiths (transformational coach) & Peter Griffiths (creativity/executive coach)
- **Location**: Berlin & London
- **Services**: Leadership coaching, workshops, training, retreats, team coaching, founder support
- **Content**: The Mind Takeaway Podcast (159 episodes, bimonthly)
- **Full client brief**: `../../client-report.md`

## Tech Stack

**Core Framework**
- Angular 21.2.0 (standalone components, signals-based state)
- TypeScript 5.9.2 (strict mode)
- RxJS 7.8.0

**SSR**
- `@angular/ssr` with Express 5
- Server entry: `src/server.ts`
- Output mode: `server`

**Build & Test**
- Angular CLI 21.2.2
- Vitest 4.0.8 + jsdom 28.0.0
- Prettier 3.8.1

**Key Dependencies**
- `gsap` — Animations (to be added)

## Project Structure

### Core Application
- [src/app/app.ts](src/app/app.ts) — Root component
- [src/app/app.routes.ts](src/app/app.routes.ts) — Route definitions with lazy loading
- [src/app/app.config.ts](src/app/app.config.ts) — DI setup, providers
- [src/app/app.config.server.ts](src/app/app.config.server.ts) — Server-specific providers
- [src/app/app.routes.server.ts](src/app/app.routes.server.ts) — Server route config
- [src/main.ts](src/main.ts) — Browser entry point
- [src/main.server.ts](src/main.server.ts) — Server entry point
- [src/server.ts](src/server.ts) — Express SSR server

### Core Shared Code (`src/app/core/`)

**Components (`core/components/`)**
- `header/` — Site navigation and branding
- `footer/` — Site footer with links and social
- `button/` — Reusable button component
- `input/` — Form input components
- `loader/` — Loading state indicator

**Services (`core/services/`)**
- `contact/` — Contact form submission
- `podcast/` — Podcast RSS feed integration
**Models (`core/models/`)**
- DTOs and interfaces for podcast episodes, services, testimonials

**SEO (`core/seo/`)**
- SEO meta service — Meta tags, Open Graph, structured data per route
- SEO config — Path-based SEO configuration

### Feature Modules (`src/app/features/`)

**Public Pages**
- `home/` — Hero, services overview, testimonials, podcast highlight, CTA
- `about/` — Company story, mission, Mira bio, Peter bio
- `services/` — All service offerings
- `training/` — Training & workshop details
- `leadership-development/` — Leadership development program
- `leadership-retreat/` — France retreat (location, imagery, inquiry form)
- `podcast/` — Episode listing, embedded Spotify player, show notes
- `testimonials/` — Client feedback
- `contact/` — Contact/inquiry form

**Legal**
- `terms/` — Terms & conditions
- `privacy/` — Privacy policy

### Styling
- [src/styles.scss](src/styles.scss) — Global styles
- [src/app/styles/](src/app/styles/) — CSS variables (colors, spacing, breakpoints, typography)
- Component-scoped SCSS files alongside each component

### Assets
- [public/](public/) — Static assets (images, icons, fonts)

### Configuration
- [angular.json](angular.json) — Build config, budgets, SSR setup
- [tsconfig.json](tsconfig.json) — TypeScript compiler options (strict mode)
- [.prettierrc](.prettierrc) — Code formatting rules

## Essential Commands

```bash
# Development
npm start                              # Dev server with SSR

# Build
npm run build                          # Production build

# SSR
npm run serve:ssr:the-mind-takeaway    # Serve production SSR build

# Testing
npm test                               # Unit tests with Vitest

# Code Generation
npx ng generate component features/<name>
npx ng generate service core/services/<name>/<name>
```

## Pages & Routes

| Route | Page | Description |
|-------|------|-------------|
| `/` | Home | Hero, services overview, podcast highlight, testimonials, CTA |
| `/about` | About | Company story, Mira bio, Peter bio |
| `/services` | Services | All 8 service offerings |
| `/training` | Training | Workshops and training details |
| `/leadership-development` | Leadership Development | Program details |
| `/retreat` | Leadership Retreat | France retreat with imagery and inquiry |
| `/podcast` | Podcast | Episode listing with Spotify embeds |
| `/testimonials` | Testimonials | Client feedback |
| `/contact` | Contact | Contact/inquiry form |
| `/terms` | Terms & Conditions | Legal |
| `/privacy` | Privacy Policy | Legal |

## Key Patterns & Conventions

- **Standalone Components**: No NgModules. Components are self-contained.
- **Signals for State**: Use Angular signals (`signal()`, `computed()`) for all component state. No plain class properties for reactive state.
- **Separate Files**: Always use separate `.ts`, `.html`, and `.scss` files. Never use inline `template:` or `styles:` — always use `templateUrl` and `styleUrl`.
- **New Structural Directives**: Always use `@if`, `@for`, `@switch`. Never use `*ngIf`, `*ngFor`, `[ngSwitch]`.
- **Facade Pattern**: Complex workflows use facade services.
- **Reactive Forms**: All forms use Angular reactive forms with validation.
- **Dependency Injection**: Services use `providedIn: 'root'` for singleton pattern.
- **Lazy Loading**: All feature routes use lazy loading.
- **SSR-Safe Code**: No direct `window`, `document`, or `localStorage` access without platform checks. Use `isPlatformBrowser()` / `isPlatformServer()` guards.

## Development Rules

**MANDATORY: No Angular Material**
- Do not add `@angular/material` or `@angular/cdk` as dependencies.
- Use plain HTML/CSS with custom components from `core/components/`.

**MANDATORY: No Omnidyon Dependencies**
- This is a client project. Do not import `@omnidyon/*` packages.
- Build all components and services from scratch for this project.

**MANDATORY: Separate Files**
- Always use separate `.ts`, `.html`, and `.scss` files for components.
- Never use inline templates or styles.

**MANDATORY: Signal-Based State**
- Use Angular signals (`signal()`, `computed()`) for all component state.
- Do not use plain class properties for reactive state.

**MANDATORY: New Control Flow**
- Always use `@if`, `@for`, `@switch` syntax.
- Never use `*ngIf`, `*ngFor`, or `[ngSwitch]`.

**MANDATORY: Branch Per Feature/Bug Fix**
- Create a new branch for any new feature or bug fix before starting development.
- Only continue to the next task after the branch is merged.

**MANDATORY: Test After Every Change**
- After completing any new feature, update, or bug fix, STOP and run `npm test`.
- Only continue to the next task if ALL tests pass.
- If any test fails, fix the issue immediately before proceeding.

**MANDATORY: SSR Compatibility**
- All code must be SSR-safe. No bare `window`, `document`, `localStorage`, or browser-only APIs.
- Use `isPlatformBrowser(platformId)` / `isPlatformServer(platformId)` from `@angular/common` for platform-specific logic.
- Use `afterNextRender()` or `afterRender()` for browser-only side effects.

## SEO Requirements

This site must be fully SEO-optimised. Every page needs:
- Unique `<title>` and `<meta name="description">`
- Open Graph tags (`og:title`, `og:description`, `og:image`, `og:url`)
- Twitter Card tags
- Structured data (JSON-LD) where applicable (Organization, Service, Article, Podcast)
- Canonical URLs
- Sitemap generation
- `robots.txt`

## Architecture: Backend-Ready Frontend

This project is frontend-only for now, but is architected to plug into a backend API without refactoring components.

### Data Access Layer

All data flows through **injectable services** in `core/services/`. Components never import data files directly.

```
Component → Service (injectable) → Data Source
                                    ├── Static TS files (current)
                                    └── HTTP API (future)
```

**Current (Phase 1):** Services return data from static TypeScript files in `src/app/data/`.
**Future:** Services switch to `HttpClient` calls against an API. Components remain untouched.

### Service Contract

Every data service follows this pattern:

```typescript
@Injectable({ providedIn: 'root' })
export class PodcastService {
  // Public signals for reactive state
  readonly episodes = signal<PodcastEpisode[]>([]);
  readonly loading = signal(false);
  readonly error = signal<string | null>(null);

  // Current: loads from static data
  // Future: fetches from API
  loadEpisodes(): void { ... }
}
```

Components bind to signals. They don't know or care where the data comes from.

### Environment Configuration

```
src/environments/
  environment.ts          → { production: false, apiUrl: '' }
  environment.prod.ts     → { production: true,  apiUrl: 'https://api.themindtakeaway.com' }
```

When `apiUrl` is empty, services use static data. When set, they use HttpClient. This is the only switch needed.

### Future Backend Scope

When a backend is added, these services will switch to API calls:

| Service | Current | Future API |
|---------|---------|-----------|
| `PodcastService` | Static TS data | `GET /api/podcasts` (auto-synced from Spotify RSS) |
| `ContactService` | Placeholder (resolved Promise) | `POST /api/contact` (sends email) |
| `TestimonialService` | Static TS data | `GET /api/testimonials` (CMS-managed) |

### Models

All interfaces in `core/models/` are shaped as **API DTOs** — they match what a backend would return, not frontend-specific view models. This avoids a mapping layer when the API is added.

## Content Sources

- **Podcast episodes**: Static data initially. Future: auto-synced from Spotify RSS via backend
- **Service descriptions**: Static content migrated from Wix site
- **Testimonials**: Static content migrated from Wix site. Future: backend-managed
- **Legal pages**: Static content migrated from Wix site

## Hard Rules

These rules override everything else. They are absolute and must never be violated.

1. **Context loss → full re-analysis.** If context is lost (session continuation, compaction, or uncertainty about the codebase state), re-read and re-analyze every relevant file before making any changes. Never guess or assume — verify by reading the actual code.

2. **Plan first, code never.** Before writing or modifying ANY code, present the full plan to the user and wait for explicit approval. This includes:
   - Exactly which files will be created, modified, or deleted
   - What changes will be made in each file
   - Why each change is necessary
   - Any infrastructure, deployment, or environment implications

   Do NOT start coding until the user explicitly confirms the plan is acceptable. No exceptions.

3. **Deployment must be 100% automated.** Never propose manual deployment steps. Everything must go through CI/CD. If a feature requires files on the production server, the deploy script handles it.

4. **This is a client project.** All code, assets, and content belong to The Mind Takeaway. Do not introduce Omnidyon branding, dependencies, or proprietary code.
