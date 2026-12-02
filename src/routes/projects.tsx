import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { WorkTag } from "@/components/ui/work-tag";
import { projects } from "@/lib/projects";

const url = "https://veepeeengr.com/projects";
const description =
  "Selected architectural and industrial steel commissions by VEEPEE Engineers — facades, gates, railings and laser-cut metalwork delivered from the Maheshpur workshop, Varanasi.";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects | VEEPEE Engineers — Architectural & Industrial Steel" },
      { name: "description", content: description },
      { property: "og:title", content: "Projects | VEEPEE Engineers" },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://veepeeengr.com/" },
            { "@type": "ListItem", position: 2, name: "Projects", item: url },
          ],
        }),
      },
    ],
  }),
  component: ProjectsIndex,
});

function ProjectsIndex() {
  return (
    <div className="min-h-screen bg-[color:var(--background)] text-[color:var(--ink)]">
      <SiteHeader />

      <main id="main">
        <section className="border-b hairline bg-[color:var(--deep)]">
          <div className="shell py-12 md:py-16">
            <nav
              className="mono flex items-center gap-2 text-[11px] text-[color:var(--ink-muted)]"
              aria-label="Breadcrumb"
            >
              <Link to="/" className="hover:text-[color:var(--ink)]">
                Home
              </Link>
              <span aria-hidden>/</span>
              <span className="text-[color:var(--ink-soft)]">Projects</span>
            </nav>

            <h1 className="mt-5 max-w-3xl text-[clamp(2rem,4.5vw,3.4rem)] font-medium leading-[1.02] tracking-[-0.035em]">
              Work that had to fit the first time.
            </h1>
            <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-[color:var(--ink-soft)]">
              A selection of architectural and industrial commissions delivered from the
              Maheshpur workshop. Each one lists the scope, the constraint and what was
              actually installed.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="shell">
            <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map((p) => (
                <Link key={p.slug} to="/projects/$slug" params={{ slug: p.slug }} className="group block">
                  <div className="aspect-[4/5] overflow-hidden rounded border hairline bg-[color:var(--raised)]">
                    <img
                      src={p.cover}
                      alt={p.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-opacity duration-300 group-hover:opacity-90"
                    />
                  </div>
                  <div className="mt-3 flex items-start justify-between gap-3">
                    <div>
                      <h2 className="text-[15px] font-medium leading-snug">{p.title}</h2>
                      <p className="mt-1 text-[12px] text-[color:var(--ink-muted)]">
                        {p.category} · {p.location}
                      </p>
                    </div>
                    <WorkTag code={p.year} className="mt-0.5 shrink-0" />
                  </div>
                  <p className="mt-2 line-clamp-2 text-[13px] leading-relaxed text-[color:var(--ink-soft)]">
                    {p.summary}
                  </p>
                  <span className="mono mt-2 inline-flex items-center gap-1 text-[11px] text-[color:var(--ink-muted)] group-hover:text-[color:var(--ink)]">
                    Read the case
                    <ArrowRight className="h-3 w-3" aria-hidden />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
      <WhatsAppFloat />
    </div>
  );
}
