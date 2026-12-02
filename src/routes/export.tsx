import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { z } from "zod";
import { ArrowRight, CheckCircle2, Download } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/work-tag";
import { trackEvent } from "@/lib/analytics";
import { sendEnquiry, type ContactMethod } from "@/lib/enquiry";

const workshopImg = "/assets/banners/industrial-manufacturing-hero.webp";
const perforatedPlatform = "/catalogue/generated/p_fb_2.webp";
const fabricatedFrame = "/catalogue/generated/p_fb_4.webp";

export const Route = createFileRoute("/export")({
  head: () => {
    const title = "Export Custom Metal Fabrication · VEEPEE Engineers";
    const description =
      "Reliable B2B custom metal fabrication and laser cutting export services. Built for precision and international delivery standards.";
    const url = "https://veepeeengr.com/export";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        {
          property: "og:description",
          content:
            "Reliable B2B custom metal fabrication export services. Certified quality and packaging standards.",
        },
        { property: "og:type", content: "website" },
        { property: "og:url", content: url },
        { property: "og:locale", content: "en_IN" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://veepeeengr.com" },
              { "@type": "ListItem", position: 2, name: "Export", item: url },
            ],
          }),
        },
      ],
    };
  },
  component: ExportLandingPage,
});

const schema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters"),
  company: z.string().trim().min(2, "Company name is required"),
  country: z.string().trim().min(2, "Country is required"),
  phone: z.string().trim().min(7, "Enter a valid phone number"),
  description: z.string().trim().min(10, "Provide a brief description of specifications"),
  quantity: z.string().trim().min(1, "Please specify estimated quantity"),
  timeline: z.string().trim().min(2, "Please specify target delivery timeline"),
  contactMethod: z.enum(["whatsapp", "email"]),
});

type Errors = Partial<Record<keyof z.infer<typeof schema>, string>>;

function ExportLandingPage() {
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<ContactMethod | false>(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const raw = Object.fromEntries(fd.entries());
    const parsed = schema.safeParse(raw);
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const k = issue.path[0] as keyof Errors;
        if (!next[k]) next[k] = issue.message;
      }
      setErrors(next);
      return;
    }

    setErrors({});
    setSubmitting(true);
    const d = parsed.data;

    trackEvent("export_rfq_submit", { country: d.country });

    const via = sendEnquiry({
      subject: "New export / B2B RFQ",
      contactMethod: d.contactMethod,
      fields: [
        ["Name", d.name],
        ["Company", d.company],
        ["Country", d.country],
        ["Phone", d.phone],
        ["Specification", d.description],
        ["Quantity", d.quantity],
        ["Timeline", d.timeline],
        ...(selectedFile
          ? ([["Drawing", `${selectedFile.name} (attaching in chat)`]] as Array<[string, string]>)
          : []),
      ],
    });

    setSubmitting(false);
    setSubmitted(via);
  }

  return (
    <div className="min-h-screen bg-[color:var(--background)] text-[color:var(--ink)]">
      <SiteHeader />

      <main>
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
              <span className="text-[color:var(--ink-soft)]">Export</span>
            </nav>

            <Eyebrow className="mt-7">Export and B2B enquiries</Eyebrow>
            <h1 className="mt-4 max-w-3xl text-[clamp(2rem,4.5vw,3.4rem)] font-medium leading-[1.02] tracking-[-0.035em]">
              Custom metal fabrication for export buyers.
            </h1>
            <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-[color:var(--ink-soft)]">
              VEEPEE Engineers cuts, fabricates and finishes to your drawings at Maheshpur,
              Varanasi, then packs the order for export. Send specifications and a drawing to start
              an RFQ.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#rfq-form" className="btn btn-primary">
                Request an export quote
                <ArrowRight className="h-4 w-4" aria-hidden />
              </a>
              <a
                href="/VEEPEE_Engineers_Capability_Deck.pdf"
                download="VEEPEE_Engineers_Capability_Deck.pdf"
                className="btn btn-secondary"
              >
                <Download className="h-4 w-4" aria-hidden />
                Download the capability deck
              </a>
            </div>

            <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4 border-t hairline pt-6">
              {[
                ["Since 1976", "Working in Varanasi"],
                ["5 kW", "Fiber laser"],
                ["3000 × 1500 mm", "Cutting bed"],
                ["09ABTPJ5945P1ZK", "GSTIN"],
              ].map(([value, label]) => (
                <div key={label} className="border-l hairline pl-4">
                  <dt className="mono text-[15px] text-[color:var(--ink)]">{value}</dt>
                  <dd className="mt-0.5 text-[12px] text-[color:var(--ink-muted)]">{label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <Section>
          <div className="grid gap-10 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:gap-16">
            <div>
              <Eyebrow>Why buyers work with us</Eyebrow>
              <h2 className="mt-4 text-[clamp(1.8rem,3.4vw,2.6rem)] font-medium leading-[1.05] tracking-[-0.03em]">
                Built to the drawing. Packed for the journey.
              </h2>
              <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[color:var(--ink-soft)]">
                Export orders are handled from the same plant as our architectural and industrial
                work, with drawing review, fabrication and packing in the same workshop.
              </p>
            </div>

            <dl className="border-t hairline">
              {[
                {
                  title: "Engineering-led QA",
                  body: "Checks at every fabrication step, against your drawing and the standard you specify.",
                },
                {
                  title: "Drawing interpretation",
                  body: "We review metric and imperial CAD files, then confirm material and thickness before cutting.",
                },
                {
                  title: "Export-ready packaging",
                  body: "Structured packing, anti-rust coating and containerized handling.",
                },
                {
                  title: "Coordination",
                  body: "Responsive communication, tracking logs and a project schedule from enquiry to dispatch.",
                },
              ].map((item) => (
                <div key={item.title} className="border-b hairline py-5">
                  <dt className="text-[16px] font-medium text-[color:var(--ink)]">{item.title}</dt>
                  <dd className="mt-1.5 text-[14px] leading-relaxed text-[color:var(--ink-soft)]">
                    {item.body}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Section>

        <Section tight className="border-t hairline bg-[color:var(--deep)]">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow>Inside the workshop</Eyebrow>
              <h2 className="mt-4 text-[clamp(1.8rem,3.4vw,2.6rem)] font-medium leading-[1.05] tracking-[-0.03em]">
                Cut, fabricated, checked, packed.
              </h2>
            </div>
            <p className="max-w-sm text-[14px] leading-relaxed text-[color:var(--ink-soft)]">
              The same plant handles architectural panels and heavier fabricated components.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <figure>
              <div className="aspect-[4/3] overflow-hidden rounded bg-[color:var(--raised)]">
                <img
                  src={workshopImg}
                  alt="Galvanized rings and cut sections on the workshop floor"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="mt-3 border-t hairline pt-3 text-[13px] text-[color:var(--ink-soft)]">
                Galvanized rings and cut sections on the shop floor.
              </figcaption>
            </figure>

            <figure>
              <div className="aspect-[4/3] overflow-hidden rounded bg-[color:var(--raised)]">
                <img
                  src={perforatedPlatform}
                  alt="A perforated steel platform in the workshop"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="mt-3 border-t hairline pt-3 text-[13px] text-[color:var(--ink-soft)]">
                A perforated steel platform in the workshop.
              </figcaption>
            </figure>

            <figure>
              <div className="aspect-[4/3] overflow-hidden rounded bg-[color:var(--raised)]">
                <img
                  src={fabricatedFrame}
                  alt="A welded steel frame standing in the workshop"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="mt-3 border-t hairline pt-3 text-[13px] text-[color:var(--ink-soft)]">
                A fabricated frame on the shop floor.
              </figcaption>
            </figure>
          </div>
        </Section>

        <Section id="rfq-form" className="border-t hairline">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-14">
            <div>
              <Eyebrow>Request for quotation</Eyebrow>
              <h2 className="mt-4 text-[clamp(1.8rem,3.4vw,2.6rem)] font-medium leading-[1.05] tracking-[-0.03em]">
                Request an export quote.
              </h2>
              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[color:var(--ink-soft)]">
                Provide the specification and target delivery. Our engineering team will review it
                and share quote terms.
              </p>

              {submitted ? (
                <div className="card mt-8 p-8">
                  <CheckCircle2 className="h-5 w-5 text-[color:var(--accent-ink)]" aria-hidden />
                  <h3 className="mt-4 text-[20px] font-medium text-[color:var(--ink)]">
                    RFQ ready to send
                  </h3>
                  <p className="mt-2 max-w-lg text-[14px] leading-relaxed text-[color:var(--ink-soft)]">
                    {submitted === "whatsapp"
                      ? "WhatsApp has opened with your enquiry. Press send and attach the drawings in the chat."
                      : "Your email client has opened with the enquiry. Press send and attach the drawings to the message."}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="btn btn-secondary btn-sm mt-5"
                  >
                    Start another request
                  </button>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="card mt-8 grid gap-5 p-6 md:p-8">
                  <p className="mono text-[11px] text-[color:var(--ink-muted)]">
                    All fields required except the drawing.
                  </p>

                  <div className="grid gap-5 md:grid-cols-2">
                    <div>
                      <label
                        htmlFor="export-name"
                        className="mb-1.5 block text-[13px] text-[color:var(--ink-soft)]"
                      >
                        Contact name
                      </label>
                      <input
                        id="export-name"
                        name="name"
                        type="text"
                        required
                        className="field"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "export-name-error" : undefined}
                      />
                      {errors.name ? (
                        <p
                          id="export-name-error"
                          className="mt-1 text-[12px] text-[color:var(--accent-ink)]"
                        >
                          {errors.name}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label
                        htmlFor="export-company"
                        className="mb-1.5 block text-[13px] text-[color:var(--ink-soft)]"
                      >
                        Company
                      </label>
                      <input
                        id="export-company"
                        name="company"
                        type="text"
                        required
                        className="field"
                        aria-invalid={Boolean(errors.company)}
                        aria-describedby={errors.company ? "export-company-error" : undefined}
                      />
                      {errors.company ? (
                        <p
                          id="export-company-error"
                          className="mt-1 text-[12px] text-[color:var(--accent-ink)]"
                        >
                          {errors.company}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div className="grid gap-5 md:grid-cols-2">
                    <div>
                      <label
                        htmlFor="export-country"
                        className="mb-1.5 block text-[13px] text-[color:var(--ink-soft)]"
                      >
                        Country
                      </label>
                      <input
                        id="export-country"
                        name="country"
                        type="text"
                        required
                        className="field"
                        aria-invalid={Boolean(errors.country)}
                        aria-describedby={errors.country ? "export-country-error" : undefined}
                      />
                      {errors.country ? (
                        <p
                          id="export-country-error"
                          className="mt-1 text-[12px] text-[color:var(--accent-ink)]"
                        >
                          {errors.country}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label
                        htmlFor="export-phone"
                        className="mb-1.5 block text-[13px] text-[color:var(--ink-soft)]"
                      >
                        Phone number
                      </label>
                      <input
                        id="export-phone"
                        name="phone"
                        type="tel"
                        inputMode="tel"
                        required
                        className="field"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? "export-phone-error" : undefined}
                      />
                      {errors.phone ? (
                        <p
                          id="export-phone-error"
                          className="mt-1 text-[12px] text-[color:var(--accent-ink)]"
                        >
                          {errors.phone}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="export-description"
                      className="mb-1.5 block text-[13px] text-[color:var(--ink-soft)]"
                    >
                      Product and specifications
                    </label>
                    <textarea
                      id="export-description"
                      name="description"
                      rows={4}
                      required
                      placeholder="Material grade, tolerances, finish requirements..."
                      className="field"
                      aria-invalid={Boolean(errors.description)}
                      aria-describedby={errors.description ? "export-description-error" : undefined}
                    />
                    {errors.description ? (
                      <p
                        id="export-description-error"
                        className="mt-1 text-[12px] text-[color:var(--accent-ink)]"
                      >
                        {errors.description}
                      </p>
                    ) : null}
                  </div>

                  <div className="grid gap-5 md:grid-cols-2">
                    <div>
                      <label
                        htmlFor="export-quantity"
                        className="mb-1.5 block text-[13px] text-[color:var(--ink-soft)]"
                      >
                        Estimated quantity
                      </label>
                      <input
                        id="export-quantity"
                        name="quantity"
                        type="text"
                        required
                        placeholder="e.g. 500 units, 10 metric tons"
                        className="field"
                        aria-invalid={Boolean(errors.quantity)}
                        aria-describedby={errors.quantity ? "export-quantity-error" : undefined}
                      />
                      {errors.quantity ? (
                        <p
                          id="export-quantity-error"
                          className="mt-1 text-[12px] text-[color:var(--accent-ink)]"
                        >
                          {errors.quantity}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label
                        htmlFor="export-timeline"
                        className="mb-1.5 block text-[13px] text-[color:var(--ink-soft)]"
                      >
                        Target delivery
                      </label>
                      <input
                        id="export-timeline"
                        name="timeline"
                        type="text"
                        required
                        placeholder="e.g. under 6 weeks, October 2026"
                        className="field"
                        aria-invalid={Boolean(errors.timeline)}
                        aria-describedby={errors.timeline ? "export-timeline-error" : undefined}
                      />
                      {errors.timeline ? (
                        <p
                          id="export-timeline-error"
                          className="mt-1 text-[12px] text-[color:var(--accent-ink)]"
                        >
                          {errors.timeline}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div className="grid gap-5 md:grid-cols-2">
                    <div>
                      <label
                        htmlFor="export-contact-method"
                        className="mb-1.5 block text-[13px] text-[color:var(--ink-soft)]"
                      >
                        Preferred reply channel
                      </label>
                      <select
                        id="export-contact-method"
                        name="contactMethod"
                        defaultValue="whatsapp"
                        className="field"
                      >
                        <option value="whatsapp">WhatsApp business chat</option>
                        <option value="email">Email reply</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="export-drawing"
                        className="mb-1.5 block text-[13px] text-[color:var(--ink-soft)]"
                      >
                        Drawing or specification{" "}
                        <span className="text-[color:var(--ink-muted)]">(optional)</span>
                      </label>
                      <input
                        id="export-drawing"
                        type="file"
                        onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
                        className="field h-auto py-2.5 text-[13px] file:mr-3 file:rounded-md file:border-0 file:bg-[color:var(--raised)] file:px-3 file:py-1.5 file:text-[12px] file:text-[color:var(--ink)]"
                      />
                      <p className="mt-1.5 text-[12px] leading-relaxed text-[color:var(--ink-muted)]">
                        CAD or PDF. Attach the file in WhatsApp or email after it opens.
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 border-t hairline pt-5 sm:flex-row sm:items-center">
                    <button type="submit" disabled={submitting} className="btn btn-primary">
                      {submitting ? "Opening…" : "Submit export RFQ"}
                    </button>
                    <p className="text-[12px] leading-relaxed text-[color:var(--ink-muted)]">
                      This opens WhatsApp or your email client with the details filled in. Nothing
                      is sent until you press send.
                    </p>
                  </div>
                </form>
              )}
            </div>

            <aside className="space-y-8">
              <div className="border-t hairline pt-5">
                <h3 className="text-[13px] font-medium text-[color:var(--ink)]">What to send</h3>
                <ol className="mt-4 space-y-3">
                  {[
                    "A drawing or CAD file — DXF, DWG, STEP or PDF.",
                    "Material, thickness and finish.",
                    "Quantity and unit — pieces, metres or tonnes.",
                    "Target delivery date.",
                    "Destination country.",
                  ].map((item, index) => (
                    <li
                      key={item}
                      className="grid grid-cols-[28px_1fr] gap-2 border-t hairline pt-3"
                    >
                      <span className="mono text-[11px] text-[color:var(--ink-muted)]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="text-[13px] leading-relaxed text-[color:var(--ink-soft)]">
                        {item}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="border-t hairline pt-5">
                <h3 className="text-[13px] font-medium text-[color:var(--ink)]">
                  Export enquiries
                </h3>
                <dl className="mt-4 space-y-4">
                  <div>
                    <dt className="mono text-[10px] text-[color:var(--ink-muted)]">
                      Phone and WhatsApp
                    </dt>
                    <dd className="mt-0.5 text-[13px]">
                      <a
                        href="tel:+919125142400"
                        className="text-[color:var(--ink-soft)] hover:text-[color:var(--ink)]"
                      >
                        +91 91251 42400
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="mono text-[10px] text-[color:var(--ink-muted)]">Email</dt>
                    <dd className="mt-0.5 text-[13px]">
                      <a
                        href="mailto:veepeeengr@gmail.com"
                        className="text-[color:var(--ink-soft)] hover:text-[color:var(--ink)]"
                      >
                        veepeeengr@gmail.com
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt className="mono text-[10px] text-[color:var(--ink-muted)]">Workshop</dt>
                    <dd className="mt-0.5 text-[13px] leading-relaxed text-[color:var(--ink-soft)]">
                      225/1 Maheshpur Industrial Estate, Varanasi 221106
                    </dd>
                  </div>
                </dl>
              </div>

              <p className="border-t hairline pt-5 text-[12px] leading-relaxed text-[color:var(--ink-muted)]">
                Fabrication for architectural, industrial and custom metal requirements, from
                Varanasi since 1976.
              </p>
            </aside>
          </div>
        </Section>
      </main>

      <SiteFooter />
      <WhatsAppFloat />
    </div>
  );
}
