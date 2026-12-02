import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { z } from "zod";
import { ArrowRight, CheckCircle2, Download, Send } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { Section } from "@/components/ui/section";
import { Eyebrow } from "@/components/ui/work-tag";
import { trackEvent } from "@/lib/analytics";
import { sendEnquiry, type ContactMethod } from "@/lib/enquiry";

const productIndustrial = "/catalogue/generated/p_fb_1.webp";
const workshopImg = "/assets/banners/industrial-manufacturing-hero.webp";

const url = "https://veepeeengr.com/procurement";
const pageDescription =
  "Reliable engineering and metal fabrication vendor for industrial, public sector, and institutional procurement requirements in Varanasi.";

export const Route = createFileRoute("/procurement")({
  head: () => ({
    meta: [
      { title: "Industrial Procurement & CNC Fabrication · VEEPEE Engineers" },
      { name: "description", content: pageDescription },
      {
        property: "og:title",
        content: "Industrial Procurement & CNC Fabrication · VEEPEE Engineers",
      },
      {
        property: "og:description",
        content:
          "High-capacity metal fabrication, CNC laser cutting, and hot-dip galvanizing for procurement teams.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Industrial Procurement & CNC Fabrication · VEEPEE Engineers",
      },
      {
        name: "twitter:description",
        content:
          "High-capacity metal fabrication, CNC laser cutting, and hot-dip galvanizing for procurement teams.",
      },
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
            { "@type": "ListItem", position: 2, name: "Procurement", item: url },
          ],
        }),
      },
    ],
  }),
  component: ProcurementLandingPage,
});

const schema = z.object({
  organizationName: z.string().trim().min(2, "Organization name must be at least 2 characters"),
  departmentProject: z.string().trim().min(2, "Department/Project details are required"),
  phone: z.string().trim().min(7, "Enter a valid phone number"),
  description: z.string().trim().min(10, "Please describe the scope of BOQ/Specs"),
  quantity: z.string().trim().min(1, "Please specify estimated quantity"),
  requiredDate: z.string().trim().min(2, "Please specify required delivery date"),
  contactDesignation: z.string().trim().min(2, "Your contact designation is required"),
  contactMethod: z.enum(["whatsapp", "email"]),
});

type Errors = Partial<Record<keyof z.infer<typeof schema>, string>>;

const procurementFacts = [
  "GSTIN 09ABTPJ5945P1ZK",
  "UDYAM-UP-75-0001103",
  "Maheshpur Industrial Estate, Varanasi",
  "Operating since 1976",
];

const compliancePoints = [
  {
    title: "Quality repeatability",
    body: "CNC cutting, forming and machining keep parts within the drawing's tolerances, batch after batch.",
  },
  {
    title: "Volume capacity",
    body: "High-tonnage project orders, bulk structural elements and municipal fitting runs are handled on the same floor.",
  },
  {
    title: "Documentation",
    body: "Mill test certificates, hot-dip galvanizing test logs and formal invoices are prepared as part of the job.",
  },
  {
    title: "Timeline discipline",
    body: "Manufacturing schedules are agreed before work starts and held, backed by our material inventory.",
  },
];

const processSteps = [
  {
    title: "Send the requirement",
    body: "Use the RFQ form or WhatsApp. Attach the BOQ, drawing or specification sheet — XLSX, PDF or DWG.",
  },
  {
    title: "Estimator review",
    body: "We check material, process, quantity and delivery date, then respond with a quotation within one working day.",
  },
  {
    title: "Manufacturing",
    body: "Cutting, forming, machining, welding and coating run against the agreed schedule, with first-article checks.",
  },
  {
    title: "Documentation and dispatch",
    body: "Mill test certificates, galvanizing logs and invoice papers are compiled for dispatch.",
  },
];

function ProcurementLandingPage() {
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<ContactMethod | false>(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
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

    trackEvent("procurement_enquiry_submit", {
      org: d.organizationName,
      designation: d.contactDesignation,
    });

    const via = sendEnquiry({
      subject: "New industrial / government procurement enquiry",
      contactMethod: d.contactMethod,
      fields: [
        ["Organisation", d.organizationName],
        ["Department or project", d.departmentProject],
        ["Designation", d.contactDesignation],
        ["Phone", d.phone],
        ["Scope", d.description],
        ["Quantity", d.quantity],
        ["Delivery by", d.requiredDate],
        ...(selectedFile
          ? ([["BOQ file", `${selectedFile.name} (attaching in chat)`]] as Array<[string, string]>)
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
              <a href="/" className="transition-colors hover:text-[color:var(--ink)]">
                Home
              </a>
              <span aria-hidden>/</span>
              <span className="text-[color:var(--ink-soft)]">Procurement</span>
            </nav>

            <Eyebrow className="mt-8">Institutional procurement</Eyebrow>

            <h1 className="mt-4 max-w-4xl text-[clamp(2rem,4.5vw,3.4rem)] font-medium leading-[1.02] tracking-[-0.035em]">
              Steelwork for tender, institutional and industrial supply.
            </h1>
            <p className="mt-5 max-w-[68ch] text-[15px] leading-relaxed text-[color:var(--ink-soft)]">
              VEEPEE Engineers is a GST-registered MSME fabrication unit in Varanasi. Submit a BOQ
              or specification and our estimators quote against it, with mill test certificates and
              galvanizing logs prepared as part of the job.
            </p>

            <ul className="mono mt-8 flex flex-wrap gap-x-8 gap-y-2 text-[11px] text-[color:var(--ink-muted)]">
              {procurementFacts.map((fact) => (
                <li key={fact}>{fact}</li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="#enquiry-form" className="btn btn-primary">
                Submit a requirement
                <ArrowRight className="h-4 w-4" aria-hidden />
              </a>
              <a
                href="/VEEPEE_Engineers_Capability_Statement.pdf"
                download="VEEPEE_Engineers_Capability_Statement.pdf"
                className="btn btn-secondary"
              >
                <Download className="h-4 w-4" aria-hidden />
                Download capability statement (PDF)
              </a>
            </div>
          </div>
        </section>

        <Section>
          <div className="grid gap-10 md:grid-cols-[260px_minmax(0,1fr)] md:gap-16">
            <div>
              <Eyebrow>Compliance</Eyebrow>
              <h2 className="mt-4 max-w-[15ch] text-[clamp(1.7rem,3vw,2.35rem)] font-medium leading-[1.08] tracking-[-0.03em]">
                What procurement teams check.
              </h2>
              <p className="mt-4 max-w-[34ch] text-[13.5px] leading-relaxed text-[color:var(--ink-soft)]">
                The questions that come up in vendor evaluation, and what we can put on file.
              </p>
            </div>

            <ul>
              {compliancePoints.map((point) => (
                <li
                  key={point.title}
                  className="border-t hairline py-5 first:border-t-0 first:pt-0 last:pb-0"
                >
                  <h3 className="text-[16px] font-medium tracking-[-0.01em]">{point.title}</h3>
                  <p className="mt-1.5 max-w-[62ch] text-[13.5px] leading-relaxed text-[color:var(--ink-soft)]">
                    {point.body}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </Section>

        <Section tight className="border-t hairline bg-[color:var(--deep)]">
          <div className="grid gap-10 md:grid-cols-[240px_minmax(0,1fr)] md:gap-16">
            <div>
              <Eyebrow>Plant assets</Eyebrow>
              <h2 className="mt-4 max-w-[12ch] text-[clamp(1.7rem,3vw,2.35rem)] font-medium leading-[1.08] tracking-[-0.03em]">
                Production capacity.
              </h2>
              <p className="mt-4 max-w-[36ch] text-[13.5px] leading-relaxed text-[color:var(--ink-soft)]">
                Sheet cut up to 20 mm, formed on a 3-metre press brake, and fabricated into
                municipal tubewell fittings, columns, beams and custom structural brackets.
              </p>
            </div>

            <div className="grid gap-8 sm:grid-cols-2">
              <figure>
                <img
                  src={workshopImg}
                  alt="Rolled steel ring sections stacked at the VEEPEE workshop"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full rounded-lg border hairline object-cover"
                />
                <figcaption className="mt-3">
                  <p className="text-[13.5px] font-medium">Rolled ring sections</p>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-[color:var(--ink-muted)]">
                    Curved sections after rolling, stacked at the Maheshpur workshop.
                  </p>
                </figcaption>
              </figure>

              <figure>
                <img
                  src={productIndustrial}
                  alt="Fabricated steel assembly with drilled fixing holes"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full rounded-lg border hairline object-cover"
                />
                <figcaption className="mt-3">
                  <p className="text-[13.5px] font-medium">Fabricated assembly</p>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-[color:var(--ink-muted)]">
                    A formed, welded and drilled steel assembly.
                  </p>
                </figcaption>
              </figure>
            </div>
          </div>
        </Section>

        <Section className="border-t hairline">
          <div className="grid gap-10 md:grid-cols-[260px_minmax(0,1fr)] md:gap-16">
            <div>
              <Eyebrow>How an RFQ moves</Eyebrow>
              <h2 className="mt-4 max-w-[12ch] text-[clamp(1.7rem,3vw,2.35rem)] font-medium leading-[1.08] tracking-[-0.03em]">
                From BOQ to dispatch.
              </h2>
              <p className="mt-4 max-w-[34ch] text-[13.5px] leading-relaxed text-[color:var(--ink-soft)]">
                One team quotes, manufactures and documents the job.
              </p>
            </div>

            <ol className="border-t hairline">
              {processSteps.map((step, i) => (
                <li
                  key={step.title}
                  className="grid grid-cols-[2rem_minmax(0,1fr)] gap-4 border-b hairline py-5 first:pt-0 last:border-b-0 last:pb-0"
                >
                  <span className="mono pt-0.5 text-[11px] text-[color:var(--ink-muted)]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-[16px] font-medium tracking-[-0.01em]">{step.title}</h3>
                    <p className="mt-1.5 max-w-[62ch] text-[13.5px] leading-relaxed text-[color:var(--ink-soft)]">
                      {step.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Section>

        <Section id="enquiry-form" className="border-t hairline bg-[color:var(--deep)]">
          <div className="grid gap-10 lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-16">
            <div className="lg:sticky lg:top-24 lg:self-start">
              <Eyebrow>Formal RFQ</Eyebrow>
              <h2 className="mt-4 max-w-[13ch] text-[clamp(1.7rem,3vw,2.35rem)] font-medium leading-[1.08] tracking-[-0.03em]">
                Submit a procurement RFQ.
              </h2>
              <p className="mt-4 max-w-[38ch] text-[13.5px] leading-relaxed text-[color:var(--ink-soft)]">
                Share your technical BOQ or specification sheet. Our sales estimators respond within
                one working day.
              </p>

              <dl className="mt-6 border-t hairline">
                <div className="flex items-baseline justify-between gap-4 border-b hairline py-2.5">
                  <dt className="text-[12px] text-[color:var(--ink-muted)]">Response</dt>
                  <dd className="mono text-right text-[11px] text-[color:var(--ink-soft)]">
                    One working day
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b hairline py-2.5">
                  <dt className="text-[12px] text-[color:var(--ink-muted)]">Reply on</dt>
                  <dd className="mono text-right text-[11px] text-[color:var(--ink-soft)]">
                    WhatsApp or e-mail
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 border-b hairline py-2.5">
                  <dt className="text-[12px] text-[color:var(--ink-muted)]">Quote basis</dt>
                  <dd className="mono text-right text-[11px] text-[color:var(--ink-soft)]">
                    Drawing, BOQ or specification
                  </dd>
                </div>
              </dl>

              <p className="mt-6 max-w-[38ch] text-[12px] leading-relaxed text-[color:var(--ink-muted)]">
                Fabrication supply for tender, institutional and industrial requirements.
              </p>
            </div>

            {submitted ? (
              <div className="self-start rounded-lg border hairline bg-[color:var(--card)] p-6 md:p-8">
                <CheckCircle2 className="h-5 w-5 text-[color:var(--accent-ink)]" aria-hidden />
                <h3 className="mt-3 text-[20px] font-medium tracking-[-0.02em]">RFQ prepared.</h3>
                <p className="mt-2 max-w-[52ch] text-[13.5px] leading-relaxed text-[color:var(--ink-soft)]">
                  {submitted === "whatsapp"
                    ? "A WhatsApp session has opened with your procurement details. Press send, then attach the BOQ or drawing in the chat."
                    : "Your email client has opened with the procurement details. Press send, then attach the BOQ or drawing to the message."}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setSelectedFile(null);
                  }}
                  className="btn btn-secondary btn-sm mt-6"
                >
                  Submit another request
                </button>
              </div>
            ) : (
              <form
                onSubmit={onSubmit}
                className="rounded-lg border hairline bg-[color:var(--card)] p-6 md:p-8"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="organizationName"
                      className="block text-[13px] font-medium text-[color:var(--ink)]"
                    >
                      Organization name <span className="text-[color:var(--accent-ink)]">*</span>
                    </label>
                    <input
                      id="organizationName"
                      name="organizationName"
                      type="text"
                      required
                      autoComplete="organization"
                      className="field mt-2"
                    />
                    {errors.organizationName && (
                      <p className="mt-1.5 text-[12px] text-[color:var(--accent-ink)]">
                        {errors.organizationName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="departmentProject"
                      className="block text-[13px] font-medium text-[color:var(--ink)]"
                    >
                      Department or project{" "}
                      <span className="text-[color:var(--accent-ink)]">*</span>
                    </label>
                    <input
                      id="departmentProject"
                      name="departmentProject"
                      type="text"
                      required
                      placeholder="e.g. Water Works division, NHAI Highway Project"
                      className="field mt-2"
                    />
                    {errors.departmentProject && (
                      <p className="mt-1.5 text-[12px] text-[color:var(--accent-ink)]">
                        {errors.departmentProject}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contactDesignation"
                      className="block text-[13px] font-medium text-[color:var(--ink)]"
                    >
                      Designation <span className="text-[color:var(--accent-ink)]">*</span>
                    </label>
                    <input
                      id="contactDesignation"
                      name="contactDesignation"
                      type="text"
                      required
                      autoComplete="organization-title"
                      placeholder="e.g. Project Manager, Purchasing Officer"
                      className="field mt-2"
                    />
                    {errors.contactDesignation && (
                      <p className="mt-1.5 text-[12px] text-[color:var(--accent-ink)]">
                        {errors.contactDesignation}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-[13px] font-medium text-[color:var(--ink)]"
                    >
                      Phone number <span className="text-[color:var(--accent-ink)]">*</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      autoComplete="tel"
                      inputMode="tel"
                      className="field mt-2"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-[12px] text-[color:var(--accent-ink)]">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="description"
                      className="block text-[13px] font-medium text-[color:var(--ink)]"
                    >
                      Scope and specifications{" "}
                      <span className="text-[color:var(--accent-ink)]">*</span>
                    </label>
                    <textarea
                      id="description"
                      name="description"
                      rows={4}
                      required
                      placeholder="Material specs, IS code standards required, galvanizing micron levels..."
                      className="field mt-2"
                    />
                    {errors.description && (
                      <p className="mt-1.5 text-[12px] text-[color:var(--accent-ink)]">
                        {errors.description}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="quantity"
                      className="block text-[13px] font-medium text-[color:var(--ink)]"
                    >
                      Quantity <span className="text-[color:var(--accent-ink)]">*</span>
                    </label>
                    <input
                      id="quantity"
                      name="quantity"
                      type="text"
                      required
                      placeholder="e.g. 2000 units, 15 metric tons"
                      className="field mt-2"
                    />
                    {errors.quantity && (
                      <p className="mt-1.5 text-[12px] text-[color:var(--accent-ink)]">
                        {errors.quantity}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="requiredDate"
                      className="block text-[13px] font-medium text-[color:var(--ink)]"
                    >
                      Required delivery date{" "}
                      <span className="text-[color:var(--accent-ink)]">*</span>
                    </label>
                    <input
                      id="requiredDate"
                      name="requiredDate"
                      type="text"
                      required
                      placeholder="e.g. 15 March 2027"
                      className="field mt-2"
                    />
                    {errors.requiredDate && (
                      <p className="mt-1.5 text-[12px] text-[color:var(--accent-ink)]">
                        {errors.requiredDate}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contactMethod"
                      className="block text-[13px] font-medium text-[color:var(--ink)]"
                    >
                      Preferred communication{" "}
                      <span className="text-[color:var(--accent-ink)]">*</span>
                    </label>
                    <select
                      id="contactMethod"
                      name="contactMethod"
                      defaultValue="whatsapp"
                      className="field mt-2"
                    >
                      <option value="whatsapp">WhatsApp enquiry session</option>
                      <option value="email">Formal e-mail quotation</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="boqFile"
                      className="block text-[13px] font-medium text-[color:var(--ink)]"
                    >
                      BOQ or specification sheet
                    </label>
                    <input
                      id="boqFile"
                      type="file"
                      onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
                      className="field mt-2 cursor-pointer text-[12.5px] file:mr-3 file:rounded-[4px] file:border-0 file:bg-[color:var(--raised)] file:px-2.5 file:py-1 file:text-[12px] file:font-medium file:text-[color:var(--ink)]"
                    />
                    <p className="mt-1.5 text-[12px] leading-relaxed text-[color:var(--ink-muted)]">
                      Accepted formats: XLSX, PDF, DWG. Attach this file in the WhatsApp chat or
                      e-mail that opens after you submit.
                    </p>
                  </div>

                  <div className="sm:col-span-2">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="btn btn-primary w-full disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      <Send className="h-4 w-4" aria-hidden />
                      Submit procurement RFQ
                    </button>
                    <p className="mt-2.5 text-[12px] leading-relaxed text-[color:var(--ink-muted)]">
                      Submitting opens WhatsApp or your email client with these details prefilled.
                      Attach the BOQ file there.
                    </p>
                  </div>
                </div>
              </form>
            )}
          </div>
        </Section>
      </main>

      <SiteFooter />
      <WhatsAppFloat />
    </div>
  );
}
