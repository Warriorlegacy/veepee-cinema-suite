import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Phone } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { Section } from "@/components/ui/section";
import { Eyebrow, WorkTag } from "@/components/ui/work-tag";
import { facilities } from "@/data/catalogue-data";

/* ─── Detailed per-machine specifications ────────────────────────────
   Rich technical data (process, capacity, tolerances, materials) for
   engineers evaluating VEEPEE as a supplier. Keyed by facility.id so
   the existing `facilities` array stays the single source of truth for
   name / short description. */
type MachineSpec = {
  id: string;
  tagline: string;
  process: string;
  capacity: string[];
  tolerances: string[];
  materials: string[];
  applications: string[];
};

const machineSpecs: MachineSpec[] = [
  {
    id: "fiber-laser",
    tagline:
      "5 kW IPG-class fiber laser — contour cutting from delicate jaali work to 20 mm structural plate on a single bed.",
    process:
      "CNC fiber laser cutting with auto-focus head, assist-gas control (N₂ / O₂ / compressed air) and nested part programming from DXF / DWG / STEP.",
    capacity: [
      "Sheet size — 3000 × 1500 mm",
      "Rapid traverse — up to 100 m/min",
      "Nesting software — full-sheet material yield",
      "Assist gases — N₂, O₂, compressed air",
    ],
    tolerances: [
      "Positional accuracy ±0.05 mm",
      "Repeatability ±0.03 mm",
      "Kerf width 0.1 – 0.3 mm (material-dependent)",
      "Edge squareness within ISO 9013 range 3–4",
    ],
    materials: [
      "Mild Steel — up to 20 mm",
      "Stainless Steel (304 / 316) — up to 12 mm",
      "Aluminium — up to 8 mm",
      "Brass & Copper — up to 6 mm",
    ],
    applications: [
      "Architectural jaalis",
      "Gate & railing panels",
      "Loco brackets",
      "Fabricated flanges & gussets",
    ],
  },
  {
    id: "cnc-press-brake",
    tagline: "Hydraulic CNC press brake — cold-formed bends without thermal deformation or sparks.",
    process:
      "Cold forming with CNC back-gauge, servo-controlled ram descent and programmable bend sequence. Punch/die tooling library for V-bend, U-bend, hemming and off-set forming.",
    capacity: [
      "Bending length — up to 3200 mm",
      "Press tonnage — heavy-plate class",
      "Ram stroke with programmable dwell",
      "Multi-axis CNC back-gauge",
    ],
    tolerances: [
      "Bend angle ±0.5°",
      "Bend length ±0.2 mm across the ram",
      "Springback compensation programmed per material",
      "Repeat accuracy across production runs",
    ],
    materials: [
      "Mild Steel plate up to 12 mm",
      "Stainless Steel plate up to 8 mm",
      "Aluminium plate up to 10 mm",
      "Pre-coated / galvanised sheet (protected tooling)",
    ],
    applications: [
      "Enclosures & panels",
      "Structural sections",
      "Pipeline covers & gusset plates",
      "Loco / railway trays",
    ],
  },
  {
    id: "three-roll-bender",
    tagline:
      "Pyramid three-roll bender — controlled radii on pipe, tube and structural section without kinking.",
    process:
      "Three-roll cold rolling with pyramid roll geometry. Progressive pinch of the top roll produces continuous, uniform curvature over long pieces. Suitable for arches, structural rings and pipeline segments.",
    capacity: [
      "Pipe & tube up to Ø 150 mm NB",
      "Angle, channel, flat and square section",
      "Rings, arches, spirals and large-radius curves",
      "Long-piece feed with roller supports",
    ],
    tolerances: [
      "Ovality < 3% on standard pipe",
      "Radius accuracy ±1% of set radius",
      "Uniform curvature end-to-end",
      "Minimal springback with pre-set overbend",
    ],
    materials: [
      "MS pipe / ERW / seamless",
      "Stainless Steel pipe (304 / 316)",
      "Structural sections — angle, channel, RHS",
      "Non-ferrous tube on request",
    ],
    applications: [
      "Pipeline segments",
      "Structural arches & rings",
      "Balustrade curves",
      "Roll-cage frames",
    ],
  },
  {
    id: "cnc-machining",
    tagline: "CNC turning, milling and boring — tight-tolerance machined parts is our core domain.",
    process:
      "CNC lathes and machining centres running from CAM-generated tool paths. First-article inspection, in-process gauging and CMM verification for tolerance-critical loco and pipeline hardware.",
    capacity: [
      "CNC turning — chuck size up to 315 mm",
      "CNC milling — 3-axis machining centre",
      "Boring, drilling, tapping, threading",
      "Batch production with tool-life management",
    ],
    tolerances: [
      "General machining IT7 – IT8",
      "Turned diameters ±0.02 mm",
      "Bored bores H7 / H8",
      "Surface finish Ra 1.6 – 3.2 μm",
    ],
    materials: [
      "MS, EN-series alloy steel",
      "Stainless Steel — 304 / 316 / 410",
      "Cast iron & SG iron",
      "Non-ferrous — brass, bronze, aluminium",
    ],
    applications: [
      "Pipeline flanges & fittings",
      "Loco brake gear pins & bushes",
      "Coupling components",
      "Fabricated hardware",
    ],
  },
  {
    id: "welding-fab",
    tagline: "Multi-station MIG / TIG / SMAW welding — pipeline, structural and loco assemblies.",
    process:
      "Dedicated welding bays with jigs and fixtures for repeatable weldments. Qualified welders following ASME Sec IX / AWS D1.1 procedures on request. Root, hot-pass and cap sequencing on pipeline segments.",
    capacity: [
      "Multi-station bays (structural, pipeline, loco)",
      "MIG (GMAW) — production speed",
      "TIG (GTAW) — SS & thin-section precision",
      "SMAW (arc) — heavy-plate & site prep",
    ],
    tolerances: [
      "Fit-up gap 1.5 – 3 mm per WPS",
      "Weld reinforcement 1 – 3 mm cap",
      "Distortion controlled via jig & sequence",
      "Visual & DPT acceptance to ASME / AWS",
    ],
    materials: [
      "Carbon steel plate & pipe",
      "Stainless Steel 304 / 316",
      "Structural sections — RHS, ISMB, ISMC",
      "Dissimilar joints with qualified WPS",
    ],
    applications: [
      "Pipeline spool fabrication",
      "Loco underframes & brackets",
      "Fabricated skids & hoppers",
      "Railway coach hardware",
    ],
  },
  {
    id: "powder-coating",
    tagline:
      "Seven-tank pre-treatment + oven-cured powder — architectural finishes at production scale.",
    process:
      "Pre-treatment (degrease → derust → phosphate → passivate → rinse → DM rinse) followed by electrostatic powder spray and gas-fired convection oven cure. Colour-consistent batches across gates, railings and industrial parts.",
    capacity: [
      "Batch oven — accommodates gate & railing panels",
      "Electrostatic spray booths",
      "Full pre-treatment line",
      "Colour library — RAL / architectural shades",
    ],
    tolerances: [
      "Coating thickness 60 – 120 μm (DFT)",
      "Adhesion — cross-cut Gt 0/1 (ISO 2409)",
      "Impact & bend resistance per ASTM D2794",
      "Gloss & colour matched to RAL reference",
    ],
    materials: [
      "MS & GI substrates",
      "Aluminium (Cr-free pre-treatment)",
      "Polyester & epoxy-polyester powders",
      "Architectural, industrial & textured finishes",
    ],
    applications: [
      "Gates & railings",
      "Facade panels & jaalis",
      "Industrial enclosures",
      "Loco hardware & brackets",
    ],
  },
  {
    id: "hot-dip-galv",
    tagline:
      "Coordinated hot-dip galvanizing (partner line) — corrosion protection for pipeline & structural work.",
    process:
      "Batch hot-dip galvanizing per IS 4759 / ASTM A123: caustic degrease → acid pickle → flux → molten zinc immersion (~450 °C) → quench / passivate. Coordinated through our approved partner line with dispatch back to Maheshpur for inspection.",
    capacity: [
      "Kettle size accommodates pipeline & structural pieces",
      "Batch scheduling with pre-treatment control",
      "Passivation / chromate quench",
      "Full documentation & inspection reports",
    ],
    tolerances: [
      "Coating mass 610 g/m² (85 μm) typical",
      "Coating adhesion per IS 2629",
      "Uniform coverage — internal & external surfaces",
      "Compliance with IS 4759 / ASTM A123",
    ],
    materials: [
      "MS pipe & structural sections",
      "Fabricated pipeline segments",
      "Bolts, nuts and hardware",
      "Structural gratings & handrails",
    ],
    applications: [
      "Buried / outdoor pipelines",
      "Structural steelwork",
      "Handrails & walkways",
      "Long-life industrial hardware",
    ],
  },
];

const specBuckets = [
  { key: "capacity", label: "Capacity" },
  { key: "tolerances", label: "Tolerances" },
  { key: "materials", label: "Materials" },
  { key: "applications", label: "Typical applications" },
] as const;

const headerFacts = [
  "Maheshpur Industrial Estate, Varanasi",
  "Operating since 1976",
  `${machineSpecs.length} processing stations`,
  "CNC-driven production",
  "Job work welcome",
];

const workingStandards = [
  {
    title: "In-house quality control",
    body: "First-article inspection, dimensional checks and weld visual inspection on every batch. Radiography and DPT on request.",
  },
  {
    title: "Buy-to-drawing",
    body: "Send DXF, STEP or PDF drawings. We quote, cut, form, machine, coat and ship as one accountable line.",
  },
  {
    title: "Job-work welcome",
    body: "Spare laser bed, press-brake and machining hours are booked as job work for architects, fabricators and OEMs across Eastern India.",
  },
];

export const Route = createFileRoute("/facilities")({
  head: () => {
    const title =
      "Plant & Machinery — 5kW Fiber Laser, CNC Press Brake, Pipe Bending | VEEPEE Engineers, Varanasi";
    const description =
      "Inside VEEPEE Engineers' Maheshpur (Varanasi) plant: 5 kW fiber laser (3000×1500 bed), CNC press brake, three-roll pipe bender, CNC turning & milling cell, powder coating line, galvanizing partner and multi-station MIG/TIG welding — process, capacity, tolerances and materials for every machine.";
    const url = "https://veepeeengr.com/facilities";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        {
          name: "keywords",
          content:
            "fiber laser cutting, CNC press brake, pipe bending, CNC machining, powder coating, galvanizing, MIG TIG welding, sheet metal fabrication, Varanasi manufacturing",
        },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { property: "og:url", content: url },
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
            "@type": "AboutPage",
            name: "Plant & Machinery — VEEPEE Engineers",
            url,
            description,
            isPartOf: {
              "@type": "WebSite",
              name: "VEEPEE Engineers",
              url: "https://veepeeengr.com",
            },
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: "https://veepeeengr.com" },
              { "@type": "ListItem", position: 2, name: "Facilities", item: url },
            ],
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "VEEPEE Engineers Plant & Machinery",
            numberOfItems: machineSpecs.length,
            itemListElement: machineSpecs.map((m, i) => {
              const f = facilities.find((x) => x.id === m.id);
              return {
                "@type": "ListItem",
                position: i + 1,
                item: {
                  "@type": "Product",
                  "@id": `${url}#${m.id}`,
                  name: f?.name ?? m.id,
                  category: "Manufacturing Equipment",
                  description: m.tagline,
                  additionalProperty: [
                    { "@type": "PropertyValue", name: "Process", value: m.process },
                    { "@type": "PropertyValue", name: "Capacity", value: m.capacity.join("; ") },
                    {
                      "@type": "PropertyValue",
                      name: "Tolerances",
                      value: m.tolerances.join("; "),
                    },
                    { "@type": "PropertyValue", name: "Materials", value: m.materials.join("; ") },
                    {
                      "@type": "PropertyValue",
                      name: "Applications",
                      value: m.applications.join("; "),
                    },
                  ],
                  brand: { "@type": "Brand", name: "VEEPEE Engineers" },
                  manufacturer: {
                    "@type": "Organization",
                    name: "VEEPEE Engineers",
                    url: "https://veepeeengr.com",
                  },
                },
              };
            }),
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "VEEPEE Engineers",
            url: "https://veepeeengr.com",
            address: {
              "@type": "PostalAddress",
              streetAddress: "Maheshpur Industrial Estate",
              addressLocality: "Varanasi",
              addressRegion: "Uttar Pradesh",
              addressCountry: "IN",
            },
            makesOffer: machineSpecs.map((m) => ({
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: facilities.find((f) => f.id === m.id)?.name ?? m.id,
                description: m.tagline,
                serviceType: m.process,
                areaServed: "IN",
                provider: { "@type": "Organization", name: "VEEPEE Engineers" },
              },
            })),
          }),
        },
      ],
    };
  },
  component: FacilitiesPage,
});

function FacilitiesPage() {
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
              <Link to="/" className="transition-colors hover:text-[color:var(--ink)]">
                Home
              </Link>
              <span aria-hidden>/</span>
              <span className="text-[color:var(--ink-soft)]">Facilities</span>
            </nav>

            <Eyebrow className="mt-8">Plant &amp; machinery</Eyebrow>

            <h1 className="mt-4 max-w-3xl text-[clamp(2rem,4.5vw,3.4rem)] font-medium leading-[1.02] tracking-[-0.035em]">
              The plant behind the products.
            </h1>
            <p className="mt-5 max-w-[68ch] text-[15px] leading-relaxed text-[color:var(--ink-soft)]">
              Machines, processes and floor capacity at our Maheshpur Industrial Estate workshop.
              Kept separate from the sellable catalogue, so buyers see products and engineers see
              the plant behind them.
            </p>

            <ul className="mono mt-8 flex flex-wrap gap-x-8 gap-y-2 text-[11px] text-[color:var(--ink-muted)]">
              {headerFacts.map((fact) => (
                <li key={fact}>{fact}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section">
          <div className="shell grid gap-12 md:grid-cols-[260px_minmax(0,1fr)] md:gap-16">
            <aside className="md:sticky md:top-24 md:self-start">
              <Eyebrow>Equipment specifications</Eyebrow>
              <h2 className="mt-4 max-w-[15ch] text-[clamp(1.7rem,3vw,2.35rem)] font-medium leading-[1.08] tracking-[-0.03em]">
                Every machine, on record.
              </h2>
              <p className="mt-4 max-w-[36ch] text-[13.5px] leading-relaxed text-[color:var(--ink-soft)]">
                Process, working envelope, achievable tolerances and material range for every
                station on the shop floor.
              </p>

              <nav aria-label="Machines on this page" className="mt-8 border-t hairline">
                {machineSpecs.map((m, i) => {
                  const facility = facilities.find((f) => f.id === m.id);
                  if (!facility) return null;
                  return (
                    <a
                      key={m.id}
                      href={`#${m.id}`}
                      className="flex items-baseline justify-between gap-4 border-b hairline py-2.5 text-[12.5px] text-[color:var(--ink-soft)] transition-colors hover:text-[color:var(--ink)]"
                    >
                      <span>{facility.name}</span>
                      <span className="mono shrink-0 text-[10px] text-[color:var(--ink-muted)]">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </a>
                  );
                })}
              </nav>
            </aside>

            <div>
              <div>
                {machineSpecs.map((m, i) => {
                  const facility = facilities.find((f) => f.id === m.id);
                  if (!facility) return null;
                  return (
                    <article
                      key={m.id}
                      id={m.id}
                      className="scroll-mt-24 border-t hairline py-10 first:border-t-0 first:pt-0 last:pb-0"
                      aria-labelledby={`spec-${m.id}-title`}
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                        <WorkTag
                          code={facility.shortName}
                          items={[facility.spec]}
                          className="flex-wrap"
                        />
                        <span className="mono text-[11px] text-[color:var(--ink-muted)]">
                          {String(i + 1).padStart(2, "0")} /{" "}
                          {String(machineSpecs.length).padStart(2, "0")}
                        </span>
                      </div>

                      <h3
                        id={`spec-${m.id}-title`}
                        className="mt-4 text-[clamp(1.35rem,2.4vw,1.8rem)] font-medium leading-tight tracking-[-0.025em]"
                      >
                        {facility.name}
                      </h3>
                      <p className="mt-3 max-w-[68ch] text-[15px] leading-relaxed text-[color:var(--ink-soft)]">
                        {m.tagline}
                      </p>
                      <p className="mt-2 max-w-[68ch] text-[13.5px] leading-relaxed text-[color:var(--ink-muted)]">
                        {facility.description}
                      </p>

                      <dl className="mt-6 border-t hairline">
                        <div className="grid gap-1.5 border-b hairline py-4 sm:grid-cols-[150px_minmax(0,1fr)] sm:gap-6">
                          <dt className="mono text-[11px] text-[color:var(--ink-muted)]">
                            Process
                          </dt>
                          <dd className="max-w-[62ch] text-[13.5px] leading-relaxed text-[color:var(--ink-soft)]">
                            {m.process}
                          </dd>
                        </div>

                        {specBuckets.map((bucket) => (
                          <div
                            key={bucket.key}
                            className="grid gap-1.5 border-b hairline py-4 last:border-b-0 sm:grid-cols-[150px_minmax(0,1fr)] sm:gap-6"
                          >
                            <dt className="mono text-[11px] text-[color:var(--ink-muted)]">
                              {bucket.label}
                            </dt>
                            <dd>
                              <ul className="space-y-1">
                                {bucket.key === "capacity" ? (
                                  <li className="text-[13.5px] leading-relaxed text-[color:var(--ink)]">
                                    {facility.capacity}
                                  </li>
                                ) : null}
                                {m[bucket.key].map((line) => (
                                  <li
                                    key={line}
                                    className="text-[13.5px] leading-relaxed text-[color:var(--ink-soft)]"
                                  >
                                    {line}
                                  </li>
                                ))}
                              </ul>
                            </dd>
                          </div>
                        ))}
                      </dl>
                    </article>
                  );
                })}
              </div>

              <div className="mt-10 border-t hairline pt-6">
                <p className="max-w-[60ch] text-[13.5px] leading-relaxed text-[color:var(--ink-soft)]">
                  Need a machine-level capability statement or process qualification record for
                  vendor registration? We can share PQR, WPS and calibration certificates on
                  request.
                </p>
                <a
                  href="https://wa.me/919125142400?text=Hi%2C%20please%20share%20your%20plant%20capability%20statement%20and%20PQR%2FWPS."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary mt-4"
                >
                  Request documentation
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </a>
              </div>
            </div>
          </div>
        </section>

        <Section tight className="border-t hairline bg-[color:var(--deep)]">
          <div className="grid gap-10 md:grid-cols-[260px_minmax(0,1fr)] md:gap-16">
            <div>
              <Eyebrow>How we work</Eyebrow>
              <h2 className="mt-4 max-w-[14ch] text-[clamp(1.7rem,3vw,2.35rem)] font-medium leading-[1.08] tracking-[-0.03em]">
                What you can hold us to.
              </h2>
            </div>

            <ol className="border-t hairline">
              {workingStandards.map((item, i) => (
                <li
                  key={item.title}
                  className="grid grid-cols-[2rem_minmax(0,1fr)] gap-4 border-b hairline py-5 first:pt-0 last:border-b-0 last:pb-0"
                >
                  <span className="mono pt-0.5 text-[11px] text-[color:var(--ink-muted)]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="text-[16px] font-medium tracking-[-0.01em]">{item.title}</h3>
                    <p className="mt-1.5 max-w-[62ch] text-[13.5px] leading-relaxed text-[color:var(--ink-soft)]">
                      {item.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Section>

        <Section tight className="border-t hairline">
          <div className="grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
            <div>
              <Eyebrow>Start a job</Eyebrow>
              <h2 className="mt-4 max-w-[22ch] text-[clamp(1.8rem,3.4vw,2.6rem)] font-medium leading-[1.05] tracking-[-0.03em]">
                Have a drawing? We can make it.
              </h2>
              <p className="mt-3 max-w-[58ch] text-[14px] leading-relaxed text-[color:var(--ink-soft)]">
                Share a DXF, STEP or PDF and we'll come back with a fabrication plan and quote.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href="https://wa.me/919125142400?text=Hi%2C%20I%27d%20like%20to%20discuss%20a%20fabrication%20job."
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <Phone className="h-4 w-4" aria-hidden />
                WhatsApp us
              </a>
              <Link to="/catalogue" className="btn btn-secondary">
                Browse products
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </div>
        </Section>
      </main>

      <SiteFooter />
      <WhatsAppFloat />
    </div>
  );
}
