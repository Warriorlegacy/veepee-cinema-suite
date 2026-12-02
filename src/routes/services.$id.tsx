import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { queryOptions } from "@tanstack/react-query";
import { ArrowLeft, ArrowRight, MessageCircle } from "lucide-react";
import { getServiceDetail } from "@/lib/services.functions";
import { ServiceImage } from "@/components/service-image";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { WorkTag } from "@/components/ui/work-tag";

const serviceQuery = (id: string) =>
  queryOptions({
    queryKey: ["service", id],
    queryFn: () => getServiceDetail({ data: { id } }),
  });

const absolute = (url?: string | null) =>
  url ? (url.startsWith("http") ? url : `https://veepeeengr.com${url.startsWith("/") ? "" : "/"}${url}`) : undefined;

export const Route = createFileRoute("/services/$id")({
  loader: async ({ context, params }) => {
    const res = await context.queryClient.ensureQueryData(serviceQuery(params.id));
    if (!res) throw notFound();
    return res;
  },
  head: ({ loaderData, params }) => {
    const s = loaderData?.service;
    const title = s
      ? `${s.name} in Varanasi | VEEPEE Engineers`
      : "Service | VEEPEE Engineers — Metal Fabrication Varanasi";
    const desc = s?.description
      ? `${s.description} ${s.name} in Varanasi, Uttar Pradesh by VEEPEE Engineers. Call +91-9125142400 for a quote.`
      : "Precision engineering services by VEEPEE Engineers, Varanasi. Call +91-9125142400.";
    const image = absolute(s?.image_url);
    const url = `https://veepeeengr.com/services/${params.id}`;

    const serviceJsonLd = s
      ? {
          "@context": "https://schema.org",
          "@type": "Service",
          name: s.name,
          description: desc,
          url,
          ...(image ? { image } : {}),
          provider: {
            "@type": "LocalBusiness",
            "@id": "https://veepeeengr.com/#business",
            name: "VEEPEE Engineers",
            url: "https://veepeeengr.com",
            telephone: "+91-9125142400",
            address: {
              "@type": "PostalAddress",
              streetAddress: "225/1 Maheshpur Industrial Estate",
              addressLocality: "Varanasi",
              addressRegion: "Uttar Pradesh",
              postalCode: "221106",
              addressCountry: "IN",
            },
          },
          areaServed: [
            { "@type": "City", name: "Varanasi" },
            { "@type": "City", name: "Prayagraj" },
            { "@type": "City", name: "Mirzapur" },
            { "@type": "City", name: "Jaunpur" },
            { "@type": "City", name: "Ghazipur" },
            { "@type": "State", name: "Uttar Pradesh" },
            { "@type": "Country", name: "India" },
          ],
          offers: {
            "@type": "Offer",
            priceCurrency: "INR",
            description: "Contact for quote. Custom pricing based on design, material, and quantity.",
            eligibleRegion: { "@type": "Country", name: "India" },
          },
        }
      : null;

    const breadcrumbJsonLd = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://veepeeengr.com/" },
        { "@type": "ListItem", position: 2, name: "Services", item: "https://veepeeengr.com/#services" },
        ...(s ? [{ "@type": "ListItem", position: 3, name: s.name, item: url }] : []),
      ],
    };

    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
        { property: "og:locale", content: "en_IN" },
        ...(image
          ? [
              { property: "og:image", content: image },
              { name: "twitter:image", content: image },
            ]
          : []),
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: desc },
        {
          name: "robots",
          content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1",
        },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        ...(serviceJsonLd
          ? [{ type: "application/ld+json", children: JSON.stringify(serviceJsonLd) }]
          : []),
        { type: "application/ld+json", children: JSON.stringify(breadcrumbJsonLd) },
      ],
    };
  },
  component: ServiceDetail,
  notFoundComponent: () => (
    <div className="flex min-h-screen items-center justify-center bg-[color:var(--background)] px-6">
      <div>
        <p className="mono text-[11px] text-[color:var(--ink-muted)]">404</p>
        <h1 className="mt-2 text-2xl font-medium text-[color:var(--ink)]">Service not found</h1>
        <Link
          to="/"
          className="mono mt-5 inline-flex items-center gap-1.5 text-[12px] text-[color:var(--ink-soft)] underline underline-offset-2 hover:text-[color:var(--ink)]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden /> Back home
        </Link>
      </div>
    </div>
  ),
  errorComponent: ({ reset }) => (
    <div className="flex min-h-screen items-center justify-center bg-[color:var(--background)] px-6">
      <div>
        <h1 className="text-2xl font-medium text-[color:var(--ink)]">This service didn't load</h1>
        <button type="button" onClick={reset} className="btn btn-secondary mt-5">
          Try again
        </button>
      </div>
    </div>
  ),
});

function ServiceDetail() {
  const { id } = Route.useParams();
  const { data } = useSuspenseQuery(serviceQuery(id));
  if (!data) return null;
  const { service, images } = data;
  const hero = service.image_url ?? images[0]?.url ?? null;
  const rest = images.filter((img) => img.url !== hero);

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
              <Link to="/" hash="services" className="hover:text-[color:var(--ink)]">
                Services
              </Link>
              <span aria-hidden>/</span>
              <span className="text-[color:var(--ink-soft)]">{service.name}</span>
            </nav>

            <WorkTag code={`VP-SVC-${id.slice(0, 4).toUpperCase()}`} items={["Varanasi"]} className="mt-6" />

            <h1 className="mt-3 max-w-3xl text-[clamp(2rem,4.5vw,3.4rem)] font-medium leading-[1.02] tracking-[-0.035em]">
              {service.name}
            </h1>
            <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-[color:var(--ink-soft)]">
              {service.description}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link to="/" hash="contact" className="btn btn-primary">
                Request a quote
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <a
                href="https://wa.me/919125142400"
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary"
              >
                <MessageCircle className="h-4 w-4" aria-hidden />
                WhatsApp the workshop
              </a>
            </div>
          </div>
        </section>

        {hero ? (
          <div className="shell pt-8 md:pt-10">
            <div className="overflow-hidden rounded border hairline bg-[color:var(--raised)]">
              <ServiceImage
                src={hero}
                alt={`${service.name} at the VEEPEE Engineers workshop`}
                eager
                responsive
                sizes="(min-width: 1280px) 1180px, 100vw"
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
            <p className="mono mt-2 text-[10px] text-[color:var(--ink-muted)]">
              {service.name} · VEEPEE Engineers, Maheshpur Industrial Estate
            </p>
          </div>
        ) : null}

        {rest.length > 0 ? (
          <section className="section">
            <div className="shell">
              <p className="eyebrow">In the workshop</p>
              <h2 className="mt-3 text-[clamp(1.6rem,3vw,2.4rem)] font-medium tracking-[-0.025em]">
                Recent work in {service.name.toLowerCase()}
              </h2>

              <div className="mt-8 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
                {rest.map((img) => (
                  <figure key={img.id}>
                    <div className="aspect-[4/3] overflow-hidden rounded border hairline bg-[color:var(--raised)]">
                      <ServiceImage
                        src={img.url}
                        alt={img.caption ?? service.name}
                        responsive
                        sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    {img.caption ? (
                      <figcaption className="mt-2 text-[12px] leading-relaxed text-[color:var(--ink-muted)]">
                        {img.caption}
                      </figcaption>
                    ) : null}
                  </figure>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        <section className={rest.length > 0 ? "border-t hairline" : "section border-t hairline"}>
          <div className="shell grid gap-8 py-12 md:grid-cols-[1.4fr_1fr] md:items-center">
            <div>
              <p className="eyebrow">Next step</p>
              <h2 className="mt-3 max-w-xl text-[clamp(1.6rem,3vw,2.4rem)] font-medium leading-tight tracking-[-0.025em]">
                Have a {service.name.toLowerCase()} job on the drawing board?
              </h2>
              <p className="mt-3 max-w-lg text-[14px] leading-relaxed text-[color:var(--ink-soft)]">
                Send the drawing, quantity and deadline. We reply with material, finish and
                price within one working day.
              </p>
            </div>
            <div className="flex flex-col gap-2 md:items-end">
              <Link to="/" hash="contact" className="btn btn-primary">
                Send an enquiry
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
              <Link
                to="/"
                hash="services"
                className="mono inline-flex items-center gap-1.5 text-[11px] text-[color:var(--ink-muted)] hover:text-[color:var(--ink)]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
                All services
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
