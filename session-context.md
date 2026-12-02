# Session Context — VEEPEE Engineers (Varanasi)

## Objective
Unslop the production VEEPEE Engineers marketing site, finish the design system, run the
SEO pass, deploy to Cloudflare production, push to GitHub, and keep this context file current.

## Live & Repos
- Production (Cloudflare Workers, nitro output): `https://warriorlegacy-veepee-cinema-suite.piyushrajsingh092.workers.dev`
- Canonical domain: `https://veepeeengr.com`
- Source: `https://github.com/Warriorlegacy/veepee-cinema-suite.git` (`main`)

## Stack
TanStack Start (SSR) on `@lovable.dev/vite-tanstack-config` + Nitro (Cloudflare target), React 19,
Bun, Vite 7, Tailwind CSS v4, lucide-react icons, local data + optional Supabase storage.

## Design System (current — unslop pass applied)
- Steel-tinted neutral ramp: `--deep #0d0d0c`, `--background #131312`, `--card #1a1a19`, `--raised #232322`.
- Ink roles: `--ink`, `--ink-soft`, `--ink-muted`; accent `--accent #D4148E`, accent-ink `--f279c4` (text on dark).
- Hairlines = `1px solid` neutral borders; radii 6–8px; buttons height 44px (32px small), radius 8px (6px small).
- Type: Inter (UI) + IBM Plex Mono (figures/tags). Sentence-case headings, mono eyebrows, mono figures.
- Sections use `.shell`, `.section`, `.eyebrow`, `.tag`, `.chip`, `.field`, `.btn*`, `.card`, `.spec-table`, `.mono`.
- No gradients, glows, keyframe motion, uppercase tracking, emoji, pill-everything, glow/borders-on-white hacks.
- Reduced motion respected; `scroll-behavior: smooth` only in default.

## Implemented Features
- Home (`/`): hero over real laser photo with mono spec strip, trust strip, services, products, catalogue CTA,
  process, featured project, workshop, technical specs, industries strip, testimonials, FAQ accordion, contact.
- Catalogue (`/catalogue`): groups/chips, search, product grid, accessible lightbox (focus trap, arrows, thumbs), WhatsApp/RFQ CTAs.
- Services (`/services/$id`), Projects (`/projects`, `/projects/$slug`), Facilities, Architects, Export,
  Procurement (`/procurement`), Admin (noindex, Supabase-backed), Privacy (`/privacy`).
- SEO: robots.txt, sitemap.xml (+sitemap-index, sitemap-catalogue.xml image sitemap, sitemap-services.xml),
  LocalBusiness/FAQPage/Service/CreativeWork/Breadcrumb/CollectionPage/ItemList JSON-LD, OG image `/og-cover.jpg`
  (1200x630), canonicals, geo meta, review markup (4.7 / 93), keywords.

## Notes
- Supabase now optional: `src/lib/services.functions.ts` returns `LOCAL_SERVICES` when env vars are absent,
  so the public site renders without server secrets (deployed on Cloudflare with local fallbacks).
- Enquiries open WhatsApp via `src/lib/enquiry.ts` `sendEnquiry` (single encode of body; WhatsApp | email by preference).
- Dev-only debug routes (`debug.*`) removed; three.js components removed.
- `.env` untracked; `.env.example` added.

## Previous design language (superseded by the unslop pass)
Before: glassmorphism, magenta gradients, glow cards, magnetic buttons, logo watermarks, framer-motion, three.js hero.
Now: flat surfaces, single accent, mono detail.

## Open items / next steps
- Custom domain `veepeeengr.com` DNS zone not attached on this Cloudflare account (deployed worker URL works).
- Re-run `bun run build` + `bunx wrangler deploy --config .output/server/wrangler.json` after further changes.
