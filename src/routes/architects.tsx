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

const workJaali = "/catalogue/jaali-screens/jaali-1.webp";
const workGate = "/catalogue/gates/gate-2.webp";
const workRailing = "/catalogue/railings/railing-5.webp";
const workPanel = "/catalogue/jaali-screens/latest-work-2.webp";

const steps = [
  {
    title: "Design-to-fabrication translation",
    body: "Curves, patterns and profiles are translated into CAD/CAM toolpaths, so the cut part follows the drawing rather than a simplified template.",
  },
  {
    title: "Pattern development",
    body: "We work through the geometry with you — geometric, traditional jaali or a bespoke pattern — to keep strength and visibility in balance.",
  },
  {
    title: "Site-ready coordination",
    body: "Work is delivered in modular units with standard anchor points, sized for installation on site.",
  },
  {
    title: "Finish and durability",
    body: "Powder coating with oven curing, or hot-dip galvanizing through our partner line, specified for the exposure the work will see.",
  },
];

export const Route = createFileRoute("/architects")({
  head: () => {
    const title = "Architectural Metalwork & CNC Jaali · VEEPEE Engineers";
    const description =
      "Premium custom laser-cut railings, gates, CNC jaali facades, and interior metallic partitions. Translating architectural concepts into steel.";
    const url = "https://veepeeengr.com/architects";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        {
          property: "og:description",
          content:
            "High-finish custom railings, gates, and facades. Perfect design translation for premium projects.",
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
              { "@type": "ListItem", position: 2, name: "Architects", item: url },
            ],
          }),
        },
      ],
    };
  },
  component: ArchitectsLandingPage,
});

const schema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters"),
  projectType: z.enum(["residential", "commercial"]),
  city: z.string().trim().min(2, "City is required"),
  phone: z.string().trim().min(7, "Enter a valid phone number"),
  description: z.string().trim().min(10, "Tell us about your design context"),
  timeline: z.string().trim().min(2, "Provide a target timeline"),
  contactMethod: z.enum(["whatsapp", "email"]),
});

type Errors = Partial<Record<keyof z.infer<typeof schema>, string>>;

function ArchitectsLandingPage() {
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

    trackEvent("architect_consultation_submit", { projectType: d.projectType });

    const via = sendEnquiry({
      subject: "New architect / builder enquiry",
      contactMethod: d.contactMethod,
      fields: [
        ["Name", d.name],
        ["City", d.city],
        ["Project type", d.projectType],
        ["Phone", d.phone],
        ["Brief", d.description],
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
              <span className="text-[color:var(--ink-soft)]">Architects</span>
            </nav>

            <Eyebrow className="mt-7">For architects and builders</Eyebrow>
            <h1 className="mt-4 max-w-3xl text-[clamp(2rem,4.5vw,3.4rem)] font-medium leading-[1.02] tracking-[-0.035em]">
              Custom railings, gates and CNC jaali, built to your drawings.
            </h1>
            <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-[color:var(--ink-soft)]">
              VEEPEE Engineers fabricates laser-cut railings, gates, jaali screens and facade panels
              at Maheshpur, Varanasi. Share an elevation or detail drawing and we will review it
              with you before fabrication.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#consultation-form" className="btn btn-primary">
                Share your drawing
                <ArrowRight className="h-4 w-4" aria-hidden />
              </a>
              <a
                href="/VEEPEE_Engineers_Architect_Lookbook.pdf"
                download="VEEPEE_Engineers_Architect_Lookbook.pdf"
                className="btn btn-secondary"
              >
                <Download className="h-4 w-4" aria-hidden />
                Download the lookbook
              </a>
            </div>

            <dl className="mt-10 flex flex-wrap gap-x-10 gap-y-4 border-t hairline pt-6">
              {[
                ["Since 1976", "Working in Varanasi"],
                ["5 kW", "Fiber laser"],
                ["3000 × 1500 mm", "Cutting bed"],
                ["DXF · DWG · STEP", "Drawing formats"],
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
              <Eyebrow>How we work with architects</Eyebrow>
              <h2 className="mt-4 text-[clamp(1.8rem,3.4vw,2.6rem)] font-medium leading-[1.05] tracking-[-0.03em]">
                From drawing to site-ready panel.
              </h2>
              <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[color:var(--ink-soft)]">
                The same four stages apply whether the job is a single gate or a run of facade
                screens.
              </p>
            </div>

            <ol className="border-t hairline">
              {steps.map((step, index) => (
                <li
                  key={step.title}
                  className="grid grid-cols-[40px_1fr] gap-4 border-b hairline py-6"
                >
                  <span className="mono text-[12px] text-[color:var(--ink-muted)]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-[16px] font-medium text-[color:var(--ink)]">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-[color:var(--ink-soft)]">
                      {step.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Section>

        <Section tight className="border-t hairline">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <Eyebrow>Work samples</Eyebrow>
              <h2 className="mt-4 text-[clamp(1.8rem,3.4vw,2.6rem)] font-medium leading-[1.05] tracking-[-0.03em]">
                Patterns, gates and screens.
              </h2>
            </div>
            <p className="max-w-sm text-[14px] leading-relaxed text-[color:var(--ink-soft)]">
              A small selection of the work. The catalogue carries the full range of patterns and
              sizes.
            </p>
          </div>

          <div className="mt-10 grid gap-x-6 gap-y-10 md:grid-cols-12">
            <figure className="md:col-span-5">
              <div className="aspect-[3/4] overflow-hidden rounded bg-[color:var(--raised)]">
                <img
                  src={workJaali}
                  alt="Two laser-cut jaali panels standing in the workshop"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="mt-3 border-t hairline pt-3 text-[13px] text-[color:var(--ink-soft)]">
                Laser-cut jaali panels in the workshop.
              </figcaption>
            </figure>

            <figure className="md:col-span-6 md:col-start-7 md:mt-16">
              <div className="aspect-[3/4] overflow-hidden rounded bg-[color:var(--raised)]">
                <img
                  src={workGate}
                  alt="A laser-cut steel gate leaf with a floral pattern"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="mt-3 border-t hairline pt-3 text-[13px] text-[color:var(--ink-soft)]">
                A laser-cut gate leaf in the workshop.
              </figcaption>
            </figure>

            <figure className="md:col-span-6 md:col-start-1">
              <div className="aspect-[3/4] overflow-hidden rounded bg-[color:var(--raised)]">
                <img
                  src={workRailing}
                  alt="Laser-cut railing panels along an interior staircase"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="mt-3 border-t hairline pt-3 text-[13px] text-[color:var(--ink-soft)]">
                Laser-cut railing on an interior stair.
              </figcaption>
            </figure>

            <figure className="md:col-span-5 md:col-start-8 md:mt-12">
              <div className="aspect-[3/4] overflow-hidden rounded bg-[color:var(--raised)]">
                <img
                  src={workPanel}
                  alt="A circular laser-cut steel panel with a geometric border"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="mt-3 border-t hairline pt-3 text-[13px] text-[color:var(--ink-soft)]">
                A laser-cut panel in the workshop.
              </figcaption>
            </figure>
          </div>

          <div className="mt-10">
            <a href="/catalogue" className="btn btn-secondary">
              Browse the catalogue
              <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
          </div>
        </Section>

        <Section id="consultation-form" className="border-t hairline bg-[color:var(--deep)]">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-14">
            <div>
              <Eyebrow>Consultation</Eyebrow>
              <h2 className="mt-4 text-[clamp(1.8rem,3.4vw,2.6rem)] font-medium leading-[1.05] tracking-[-0.03em]">
                Book a design review.
              </h2>
              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[color:var(--ink-soft)]">
                Send your elevation drawing or design reference. We will review it and schedule a
                consultation.
              </p>

              {submitted ? (
                <div className="card mt-8 p-8">
                  <CheckCircle2 className="h-5 w-5 text-[color:var(--accent-ink)]" aria-hidden />
                  <h3 className="mt-4 text-[20px] font-medium text-[color:var(--ink)]">
                    Consultation request ready
                  </h3>
                  <p className="mt-2 max-w-lg text-[14px] leading-relaxed text-[color:var(--ink-soft)]">
                    {submitted === "whatsapp"
                      ? "WhatsApp has opened with your details. Press send and attach the drawing in the chat."
                      : "Your email client has opened with the details. Press send and attach the drawing to the message."}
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
                        htmlFor="architect-name"
                        className="mb-1.5 block text-[13px] text-[color:var(--ink-soft)]"
                      >
                        Your name
                      </label>
                      <input
                        id="architect-name"
                        name="name"
                        type="text"
                        required
                        className="field"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "architect-name-error" : undefined}
                      />
                      {errors.name ? (
                        <p
                          id="architect-name-error"
                          className="mt-1 text-[12px] text-[color:var(--accent-ink)]"
                        >
                          {errors.name}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label
                        htmlFor="architect-project-type"
                        className="mb-1.5 block text-[13px] text-[color:var(--ink-soft)]"
                      >
                        Project type
                      </label>
                      <select
                        id="architect-project-type"
                        name="projectType"
                        defaultValue="residential"
                        className="field"
                      >
                        <option value="residential">Residential elevation</option>
                        <option value="commercial">Commercial or retail space</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid gap-5 md:grid-cols-2">
                    <div>
                      <label
                        htmlFor="architect-city"
                        className="mb-1.5 block text-[13px] text-[color:var(--ink-soft)]"
                      >
                        City
                      </label>
                      <input
                        id="architect-city"
                        name="city"
                        type="text"
                        required
                        className="field"
                        aria-invalid={Boolean(errors.city)}
                        aria-describedby={errors.city ? "architect-city-error" : undefined}
                      />
                      {errors.city ? (
                        <p
                          id="architect-city-error"
                          className="mt-1 text-[12px] text-[color:var(--accent-ink)]"
                        >
                          {errors.city}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label
                        htmlFor="architect-phone"
                        className="mb-1.5 block text-[13px] text-[color:var(--ink-soft)]"
                      >
                        Phone number
                      </label>
                      <input
                        id="architect-phone"
                        name="phone"
                        type="tel"
                        inputMode="tel"
                        required
                        className="field"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? "architect-phone-error" : undefined}
                      />
                      {errors.phone ? (
                        <p
                          id="architect-phone-error"
                          className="mt-1 text-[12px] text-[color:var(--accent-ink)]"
                        >
                          {errors.phone}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="architect-description"
                      className="mb-1.5 block text-[13px] text-[color:var(--ink-soft)]"
                    >
                      Design context
                    </label>
                    <textarea
                      id="architect-description"
                      name="description"
                      rows={4}
                      required
                      placeholder="Dimensions, style ideas, metal finish preferences, staircase layout..."
                      className="field"
                      aria-invalid={Boolean(errors.description)}
                      aria-describedby={
                        errors.description ? "architect-description-error" : undefined
                      }
                    />
                    {errors.description ? (
                      <p
                        id="architect-description-error"
                        className="mt-1 text-[12px] text-[color:var(--accent-ink)]"
                      >
                        {errors.description}
                      </p>
                    ) : null}
                  </div>

                  <div className="grid gap-5 md:grid-cols-2">
                    <div>
                      <label
                        htmlFor="architect-timeline"
                        className="mb-1.5 block text-[13px] text-[color:var(--ink-soft)]"
                      >
                        Target completion
                      </label>
                      <input
                        id="architect-timeline"
                        name="timeline"
                        type="text"
                        required
                        placeholder="e.g. under 4 weeks, urgent site-ready"
                        className="field"
                        aria-invalid={Boolean(errors.timeline)}
                        aria-describedby={errors.timeline ? "architect-timeline-error" : undefined}
                      />
                      {errors.timeline ? (
                        <p
                          id="architect-timeline-error"
                          className="mt-1 text-[12px] text-[color:var(--accent-ink)]"
                        >
                          {errors.timeline}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label
                        htmlFor="architect-drawing"
                        className="mb-1.5 block text-[13px] text-[color:var(--ink-soft)]"
                      >
                        Drawing or reference{" "}
                        <span className="text-[color:var(--ink-muted)]">(optional)</span>
                      </label>
                      <input
                        id="architect-drawing"
                        type="file"
                        onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
                        className="field h-auto py-2.5 text-[13px] file:mr-3 file:rounded-md file:border-0 file:bg-[color:var(--raised)] file:px-3 file:py-1.5 file:text-[12px] file:text-[color:var(--ink)]"
                      />
                      <p className="mt-1.5 text-[12px] leading-relaxed text-[color:var(--ink-muted)]">
                        JPG, PDF or DWG. Attach the file in WhatsApp or email after it opens.
                      </p>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="architect-contact-method"
                      className="mb-1.5 block text-[13px] text-[color:var(--ink-soft)]"
                    >
                      Preferred communication
                    </label>
                    <select
                      id="architect-contact-method"
                      name="contactMethod"
                      defaultValue="whatsapp"
                      className="field"
                    >
                      <option value="whatsapp">WhatsApp consultation</option>
                      <option value="email">Email with lookbook and quote</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-3 border-t hairline pt-5 sm:flex-row sm:items-center">
                    <button type="submit" disabled={submitting} className="btn btn-primary">
                      {submitting ? "Opening…" : "Send consultation request"}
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
                <ul className="mt-4 space-y-3">
                  {[
                    "An elevation, section or detail drawing — DXF, DWG, STEP or PDF.",
                    "A pattern reference if the design is not drawn yet.",
                    "Material and finish, if they are already decided.",
                    "The site city and the date the installation has to be ready.",
                  ].map((item) => (
                    <li
                      key={item}
                      className="border-t hairline pt-3 text-[13px] leading-relaxed text-[color:var(--ink-soft)]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t hairline pt-5">
                <h3 className="text-[13px] font-medium text-[color:var(--ink)]">
                  Talk to the workshop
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
                Working with architects, interior designers and builders since 1976.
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
