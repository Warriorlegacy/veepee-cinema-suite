# VEEPEE Engineers

Production website for **VEEPEE Engineers**, a metal fabrication and fiber laser
cutting workshop in Varanasi, Uttar Pradesh, working since 1976.

- Live site: https://veepeeengr.com
- Stack: TanStack Start (React 19), Vite, Tailwind CSS v4, Cloudflare Workers
- Catalogue and service content: local TypeScript data plus optional Supabase
  storage for the admin-managed service images

## Local development

```bash
bun install
bun run dev
```

The site renders from local data without any environment variables. To enable
the admin panel and Supabase-backed service images, copy `.env.example` to
`.env` and fill in:

```
SUPABASE_URL=
SUPABASE_PUBLISHABLE_KEY=
SUPABASE_SERVICE_ROLE_KEY=   # server only, never expose to the client
SESSION_SECRET=              # 32+ random characters
SITE_PASSWORD=               # admin gate
```

## Build

```bash
bun run build
```

The Cloudflare build is produced in `.output/` with the Worker entry at
`.output/server/index.mjs` and static assets in `.output/public`.

## Deploy

```bash
bunx wrangler deploy --config .output/server/wrangler.json
```

Set production secrets with `wrangler secret put` (see the list above). The
custom domain is `veepeeengr.com`; a `*.workers.dev` URL is also available.

## Structure

```
src/routes/            file-based routes, including sitemap and robots handlers
src/components/        page sections, header/footer, forms
src/components/ui/     design-system primitives (buttons, fields, tags)
src/data/              product catalogue
src/lib/               services, projects, analytics, theme
src/styles.css         design tokens and component classes
public/                images, catalogue, PDFs, favicon, OG image
```

## Design

The interface follows a shop-floor system: a steel-tinted neutral ramp, one
accent (brand magenta `#D4148E`), Inter for the interface and IBM Plex Mono for
figures, tolerances and work-order tags. No gradients, glows or decorative
motion.

## Contact

225/1 Maheshpur Industrial Estate, Varanasi 221106, Uttar Pradesh, India
+91 91251 42400 · veepeeengr@gmail.com
