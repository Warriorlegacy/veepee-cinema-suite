import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, MessageCircle } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { WorkTag } from "@/components/ui/work-tag";
import { getProjectBySlug, projects, type Project } from "@/lib/projects";

const BASE = "https://veepeeengr.com";
const absolute = (src: string) => (src.startsWith("http") ? src : `${BASE}${src.startsWith("/") ? "" : "/"}${src}`);

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = getProjectBySlug(params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData, params }) => {
    const p = loaderData?.project;
    if (!p) return { meta: [{ title: "Project not found | VEEPEE Engineers" }] };
    const title = `${p.title} | VEEPEE Engineers`;
    const url = `${BASE}/projects/${params.slug}`;
    const image = absolute(p.cover);
    return {
      meta: [
        { title },
        { name: "description", content: p.summary },
        { property: "og:title", content: title },
        { property: "og:description", content: p.summary },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
        { property: "og:image", content: image },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:image", content: image },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CreativeWork",
            name: p.title,
            description: p.summary,
            image,
            dateCreated: p.year,
            locationCreated: { "@type": "Place", name: p.location },
            creator: { "@type": "Organization", name: "VEEPEE Engineers", url: BASE },
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${BASE}/` },
              { "@type": "ListItem", position: 2, name: "Projects", item: `${BASE}/projects` },
              { "@type": "ListItem", position: 3, name: p.title, item: url },
            ],
          }),
        },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="grid min-h-screen place-items-center bg-[color:var(--background)] px-6">
      <div>
        <p className="mono text-[11px] text-[color:var(--ink-muted)]">404</p>
        <h1 className="mt-2 text-2xl font-medium text-[color:var(--ink)]">
          That project doesn't exist
        </h1>
        <Link to="/projects" className="btn btn-secondary mt-5">
          All projects
        </Link>
      </div>
    </div>
  ),
  errorComponent: () => (
    <div className="grid min-h-screen place-items-center bg-[color:var(--background)] px-6">
      <div>
        <h1 className="text-2xl font-medium text-[color:var(--ink)]">This page didn't load</h1>
        <Link to="/" className="btn btn-secondary mt-5">
          Home
        </Link>
      </div>
    </div>
  ),
  component: ProjectDetail,
});

function ProjectDetail() {
  const { project: p } = Route.useLoaderData() as { project: Project };
  const others = projects.filter((x) => x.slug !== p.slug).slice(0, 3);

  return (
    <div className="min-h-screen bg-[color:var(--background)] text-[color:var(--ink)]">
      <SiteHeader />

      <main id="main">
        <section className="border-b hairline bg-[color:var(--deep)]">
          <div className="shell py-10 md:py-14">
            <nav
              className="mono flex flex-wrap items-center gap-2 text-[11px] text-[color:var(--ink-muted)]"
              aria-label="Breadcrumb"
            >
              <Link to="/" className="hover:text-[color:var(--ink)]">
                Home
              </Link>
              <span aria-hidden>/</span>
              <Link to="/projects" className="hover:text-[color:var(--ink)]">
                Projects
              </Link>
              <span aria-hidden>/</span>
              <span className="text-[color:var(--ink-soft)]">{p.category}</span>
            </nav>

            <WorkTag
              code={`VP-PRJ-${p.year}`}
              items={[p.location, p.category]}
              className="mt-6"
            />

            <h1 className="mt-3 max-w-4xl text-[clamp(2rem,4.5vw,3.4rem)] font-medium leading-[1.02] tracking-[-0.035em]">
              {p.title}
            </h1>
            <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-[color:var(--ink-soft)]">
              {p.summary}
            </p>
          </div>
        </section>

        <div className="shell pt-8 md:pt-10">
          <div className="overflow-hidden rounded border hairline bg-[color:var(--raised)]">
            <img
              src={p.cover}
              alt={p.title}
              className="aspect-[16/9] w-full object-cover"
              fetchPriority="high"
            />
          </div>
        </div>

        <section className="section">
          <div className="shell grid gap-12 lg:grid-cols-[1.55fr_1fr]">
            <div>
              <p className="eyebrow">Brief and delivery</p>
              <div className="prose-shop mt-4 text-[15px] leading-relaxed text-[color:var(--ink-soft)]">
                <p>{p.body}</p>
              </div>

              <h2 className="mt-10 text-[18px] font-medium text-[color:var(--ink)]">Scope of work</h2>
              <ul className="mt-3 border-t hairline">
                {p.scope.map((s) => (
                  <li
                    key={s}
                    className="flex items-start gap-3 border-b hairline py-2.5 text-[14px] text-[color:var(--ink-soft)]"
                  >
                    <span aria-hidden className="mono mt-0.5 text-[11px] text-[color:var(--ink-muted)]">
                      —
                    </span>
                    {s}
                  </li>
                ))}
              </ul>
            </div>

            <aside>
              <dl className="grid grid-cols-2 gap-x-6 gap-y-6">
                {p.stats.map((s) => (
                  <div key={s.label} className="border-t hairline pt-3">
                    <dt className="mono text-[19px] text-[color:var(--ink)]">{s.value}</dt>
                    <dd className="mt-1 text-[12px] leading-snug text-[color:var(--ink-muted)]">
                      {s.label}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="mt-8 border-t hairline pt-5">
                <h2 className="text-[13px] font-medium text-[color:var(--ink)]">
                  Project facts
                </h2>
                <dl className="mono mt-3 space-y-1.5 text-[12px]">
                  {[
                    ["Location", p.location],
                    ["Category", p.category],
                    ["Completed", p.year],
                  ].map(([k, v]) => (
                    <div key={k} className="flex gap-3">
                      <dt className="w-20 shrink-0 text-[color:var(--ink-muted)]">{k}</dt>
                      <dd className="text-[color:var(--ink-soft)]">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <a
                href={`https://wa.me/919125142400?text=${encodeURIComponent(
                  `Hello, I'd like to discuss a project similar to ${p.title}.`,
                )}`}
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary mt-6 w-full justify-start"
              >
                <MessageCircle className="h-4 w-4" aria-hidden />
                Enquire about this project
              </a>
            </aside>
          </div>
        </section>

        {p.gallery.length > 0 ? (
          <section className="border-t hairline bg-[color:var(--deep)]">
            <div className="shell py-12 md:py-16">
              <p className="eyebrow">Gallery</p>
              <h2 className="mt-3 text-[clamp(1.6rem,3vw,2.4rem)] font-medium tracking-[-0.025em]">
                On site and in the workshop
              </h2>
              <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {p.gallery.map((g, i) => (
                  <figure key={`${g}-${i}`}>
                    <div className="aspect-[4/3] overflow-hidden rounded border hairline bg-[color:var(--raised)]">
                      <img
                        src={g}
                        alt={`${p.title}, view ${i + 1}`}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </figure>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        <section className="section">
          <div className="shell">
            <div className="flex items-end justify-between gap-6">
              <div>
                <p className="eyebrow">More work</p>
                <h2 className="mt-3 text-[clamp(1.6rem,3vw,2.4rem)] font-medium tracking-[-0.025em]">
                  Other commissions
                </h2>
              </div>
              <Link
                to="/projects"
                className="mono hidden items-center gap-1.5 text-[11px] text-[color:var(--ink-muted)] hover:text-[color:var(--ink)] sm:inline-flex"
              >
                All projects
                <ArrowRight className="h-3.5 w-3.5" aria-hidden />
              </Link>
            </div>

            <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {others.map((o) => (
                <Link key={o.slug} to="/projects/$slug" params={{ slug: o.slug }} className="group block">
                  <div className="aspect-[4/3] overflow-hidden rounded border hairline bg-[color:var(--raised)]">
                    <img
                      src={o.cover}
                      alt={o.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-opacity duration-300 group-hover:opacity-90"
                    />
                  </div>
                  <h3 className="mt-3 text-[14px] font-medium leading-snug">{o.title}</h3>
                  <p className="mt-1 text-[12px] text-[color:var(--ink-muted)]">
                    {o.category} · {o.year}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t hairline">
          <div className="shell flex flex-col gap-4 py-10 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-lg text-[14px] leading-relaxed text-[color:var(--ink-soft)]">
              Have a similar constraint — a facade, a run of screens, a site that has to
              close on a date? Send the drawing.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/" hash="contact" className="btn btn-primary">
                Request a quote
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link to="/projects" className="btn btn-secondary">
                <ArrowLeft className="h-4 w-4" aria-hidden />
                Back to projects
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
      <WhatsAppFloat />
    </div>
  );
}
