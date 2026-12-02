import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Plus,
} from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { BrochureDownloadButton } from "@/components/brochure-download-button";
import { ServiceImage } from "@/components/service-image";
import { WorkTag, Eyebrow as Label } from "@/components/ui/work-tag";
import { listServices } from "@/lib/services.functions";
import { getServiceIcon } from "@/lib/service-icons";
import {
  categories as catalogueCategories,
  products as catalogueProducts,
  resolveCategoryId,
} from "@/data/catalogue-data";

const heroBanner = "/assets/banners/laser-cutting-hero.webp";
const workshopBanner = "/assets/banners/industrial-manufacturing-hero.webp";
const productGate = "/catalogue/gates/designer-gate-peacock.png";
const productRailing = "/catalogue/railings/railing-1.webp";
const projectHero = "/catalogue/self-designing-facades/facade-sample.png";

/* ─────────── HERO ─────────── */
export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-[color:var(--deep)]">
      <img
        src={heroBanner}
        alt="A fiber laser cutting a sheet of steel, sparks at the kerf"
        className="absolute inset-0 h-full w-full object-cover object-[65%_center]"
        fetchPriority="high"
      />
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, var(--deep) 0%, rgba(13,13,12,0.94) 38%, rgba(13,13,12,0.72) 64%, rgba(13,13,12,0.45) 100%)",
        }}
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-40"
        style={{ background: "linear-gradient(180deg, rgba(13,13,12,0) 0%, rgba(13,13,12,0.85) 100%)" }}
      />

      <div className="shell relative flex min-h-[620px] flex-col justify-end pb-12 pt-28 md:min-h-[700px] md:pt-32">
        <p className="mono flex items-center gap-2.5 text-[11px] tracking-[0.04em] text-[color:var(--ink-muted)]">
          <span className="inline-block h-1 w-1 bg-[color:var(--accent)]" aria-hidden />
          Varanasi · metal fabrication since 1976
        </p>

        <h1 className="mt-6 max-w-4xl text-[clamp(2.5rem,7vw,5.5rem)] font-medium leading-[0.94] tracking-[-0.04em] text-[color:var(--ink)]">
          Steel cut, bent
          <br />
          and <span className="text-[color:var(--accent-ink)]">finished</span> in Varanasi.
        </h1>

        <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-[color:var(--ink-soft)] md:text-base">
          Laser cutting, CNC fabrication and architectural metalwork from a workshop that has
          run in Maheshpur Industrial Estate since 1976.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a href="#contact" className="btn btn-primary">
            Request a quote
            <ArrowRight className="h-4 w-4" aria-hidden />
          </a>
          <a href="/catalogue" className="btn btn-secondary">
            Browse the catalogue
          </a>
        </div>

        <dl className="mt-14 grid max-w-3xl grid-cols-2 gap-x-8 gap-y-4 border-t border-[color:var(--border)] pt-6 sm:grid-cols-4">
          {[
            ["5 kW", "Fiber laser"],
            ["3000 × 1500", "Bed, mm"],
            ["±0.1 mm", "Cut tolerance"],
            ["225/1", "Maheshpur Estate"],
          ].map(([value, label]) => (
            <div key={label}>
              <dt className="mono text-[13px] text-[color:var(--ink)]">{value}</dt>
              <dd className="mt-0.5 text-[12px] text-[color:var(--ink-muted)]">{label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ─────────── TRUST STRIP ─────────── */
const credentials = [
  ["ISO 9001:2015", "Quality management"],
  ["09ABTPJ5945P1ZK", "GSTIN"],
  ["UDYAM-UP-75-0001103", "MSME registration"],
  ["Since 1976", "Family-run workshop"],
];

export function TrustBar() {
  return (
    <section className="border-b hairline bg-[color:var(--deep)]">
      <div className="shell grid gap-x-8 gap-y-4 py-6 sm:grid-cols-2 lg:grid-cols-4">
        {credentials.map(([value, label]) => (
          <div key={label} className="flex items-baseline justify-between gap-4 border-l hairline pl-4">
            <span className="mono text-[12px] text-[color:var(--ink)]">{value}</span>
            <span className="text-[12px] text-[color:var(--ink-muted)]">{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ─────────── SERVICES ─────────── */
export function Services() {
  const { data: services = [] } = useQuery({
    queryKey: ["services"],
    queryFn: () => listServices(),
  });

  return (
    <section id="services" className="section">
      <div className="shell">
        <div className="max-w-3xl">
          <Label>Capabilities</Label>
          <h2 className="mt-4 text-[clamp(1.9rem,4vw,3.1rem)] font-medium leading-[1.02] tracking-[-0.03em] text-[color:var(--ink)]">
            From a single cut sheet to a finished facade.
          </h2>
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-[color:var(--ink-soft)]">
            Cutting, forming, welding and finishing sit in one workshop, so a job does not
            leave the estate between processes. Every part is checked against the drawing
            before it is packed.
          </p>
        </div>

        <div className="mt-10 grid gap-6 border-y hairline py-8 md:grid-cols-[1fr_1fr]">
          <p className="text-[15px] leading-relaxed text-[color:var(--ink-soft)]">
            <span className="text-[color:var(--ink)]">The tolerance that matters is the one on your drawing.</span>{" "}
            We hold ±0.1 mm across a 3000 × 1500 bed and measure the first article before
            the run continues — for pipeline flanges, loco components and architectural
            panels alike.
          </p>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-4 self-start sm:grid-cols-3">
            {[
              ["MS", "to 25 mm"],
              ["SS", "to 16 mm"],
              ["Aluminium", "to 12 mm"],
              ["Brass / copper", "to 8 mm"],
              ["GI", "to 6 mm"],
              ["Formats", "DXF · DWG · STEP"],
            ].map(([k, v]) => (
              <div key={k}>
                <dt className="text-[12px] text-[color:var(--ink-muted)]">{k}</dt>
                <dd className="mono mt-0.5 text-[13px] text-[color:var(--ink)]">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => {
            const Icon = getServiceIcon(s.icon);
            return (
              <Link
                key={s.id}
                to="/services/$id"
                params={{ id: s.id }}
                className="group grid grid-cols-[88px_1fr] gap-4 border-t hairline pt-4"
              >
                <div className="aspect-square overflow-hidden rounded bg-[color:var(--raised)]">
                  <ServiceImage
                    src={s.image_url}
                    alt={s.name}
                    className="h-full w-full object-cover transition-opacity duration-300 group-hover:opacity-90"
                  />
                </div>
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-[15px] font-medium leading-snug text-[color:var(--ink)]">
                      {s.name}
                    </h3>
                    <Icon
                      className="mt-0.5 h-4 w-4 shrink-0 text-[color:var(--ink-muted)]"
                      strokeWidth={1.5}
                      aria-hidden
                    />
                  </div>
                  <p className="mt-1.5 line-clamp-3 text-[13px] leading-relaxed text-[color:var(--ink-soft)]">
                    {s.description}
                  </p>
                  <span className="mono mt-2 inline-flex items-center gap-1 text-[11px] text-[color:var(--ink-muted)] transition-colors group-hover:text-[color:var(--accent-ink)]">
                    Read the spec
                    <ArrowRight className="h-3 w-3" aria-hidden />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ─────────── FEATURED PRODUCTS ─────────── */
export function Products() {
  const [filter, setFilter] = useState("all");

  const featuredProducts = useMemo(
    () =>
      catalogueProducts
        .filter((p) => {
          const cid = resolveCategoryId(p);
          const indexInCat = catalogueProducts
            .filter((x) => resolveCategoryId(x) === cid)
            .indexOf(p);
          return indexInCat < 2;
        })
        .slice(0, 12),
    [],
  );

  const visible =
    filter === "all"
      ? featuredProducts
      : featuredProducts.filter((p) => resolveCategoryId(p) === filter);

  return (
    <section id="products" className="section border-t hairline bg-[color:var(--deep)]">
      <div className="shell">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <Label>Catalogue</Label>
            <h2 className="mt-4 text-[clamp(1.9rem,4vw,3.1rem)] font-medium leading-[1.02] tracking-[-0.03em] text-[color:var(--ink)]">
              Made in the workshop. Priced in the catalogue.
            </h2>
          </div>
          <a href="/catalogue" className="btn btn-secondary shrink-0">
            All 65+ designs
            <ArrowRight className="h-4 w-4" aria-hidden />
          </a>
        </div>

        <div className="-mx-6 mt-8 overflow-x-auto px-6 no-scrollbar">
          <div className="flex min-w-max gap-2">
            <button
              type="button"
              onClick={() => setFilter("all")}
              aria-pressed={filter === "all"}
              className="chip"
            >
              All
            </button>
            {catalogueCategories.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => setFilter(c.id)}
                aria-pressed={filter === c.id}
                className="chip"
              >
                {c.shortName}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {visible.map((p) => {
            const cat = catalogueCategories.find((c) => c.id === resolveCategoryId(p));
            return (
              <a key={p.id} href="/catalogue" className="group block">
                <div className="aspect-[4/5] overflow-hidden rounded bg-[color:var(--raised)]">
                  <img
                    src={p.image}
                    alt={p.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-opacity duration-300 group-hover:opacity-90"
                  />
                </div>
                <div className="mt-3 flex items-baseline justify-between gap-3">
                  <h3 className="text-[14px] font-medium leading-snug text-[color:var(--ink)]">
                    {p.name}
                  </h3>
                  {cat ? (
                    <span className="mono shrink-0 text-[10px] text-[color:var(--ink-muted)]">
                      {cat.shortName}
                    </span>
                  ) : null}
                </div>
                {p.material ? (
                  <p className="mt-0.5 text-[12px] text-[color:var(--ink-muted)]">{p.material}</p>
                ) : null}
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ─────────── PROCESS ─────────── */
const steps = [
  { n: "01", title: "Drawing", text: "Brief, sample or DXF received and checked for buildability." },
  { n: "02", title: "Engineering", text: "Material selected, nesting planned, cut file approved." },
  { n: "03", title: "Laser cutting", text: "Cut on the fiber laser, edges inspected at the machine." },
  { n: "04", title: "Fabrication", text: "Press-brake forming, welding and assembly against the drawing." },
  { n: "05", title: "Finishing", text: "Powder coat, hot-dip galvanize or polish, then a final check." },
  { n: "06", title: "Dispatch", text: "Packed, labelled by part, delivered or installed on site." },
];

export function Process() {
  return (
    <section id="process" className="section">
      <div className="shell">
        <div className="max-w-2xl">
          <Label>Process</Label>
          <h2 className="mt-4 text-[clamp(1.9rem,4vw,3.1rem)] font-medium leading-[1.02] tracking-[-0.03em] text-[color:var(--ink)]">
            Six steps, one work order.
          </h2>
        </div>

        <ol className="mt-12 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((s) => (
            <li key={s.n} className="border-t hairline pt-4">
              <span className="mono text-[11px] text-[color:var(--accent-ink)]">{s.n}</span>
              <h3 className="mt-1.5 text-[15px] font-medium text-[color:var(--ink)]">{s.title}</h3>
              <p className="mt-1 text-[13px] leading-relaxed text-[color:var(--ink-soft)]">
                {s.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ─────────── FEATURED PROJECT ─────────── */
export function FeaturedProject() {
  return (
    <section id="projects" className="section border-y hairline bg-[color:var(--deep)]">
      <div className="shell">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <Label>Selected work</Label>
            <h2 className="mt-4 text-[clamp(1.9rem,4vw,3.1rem)] font-medium leading-[1.02] tracking-[-0.03em] text-[color:var(--ink)]">
              Steel that had to fit the first time.
            </h2>
          </div>
          <a href="/projects" className="btn btn-secondary shrink-0">
            All projects
            <ArrowRight className="h-4 w-4" aria-hidden />
          </a>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.6fr_1fr] lg:items-stretch">
          <a href="/projects/rm-plaza-facade" className="group block">
            <div className="aspect-[16/10] overflow-hidden rounded bg-[color:var(--raised)]">
              <img
                src={projectHero}
                alt="Blackened-steel facade and glazing at RM Plaza, Varanasi"
                loading="lazy"
                className="h-full w-full object-cover transition-opacity duration-300 group-hover:opacity-90"
              />
            </div>
            <div className="mt-4 flex items-start justify-between gap-6">
              <div>
                <h3 className="text-[17px] font-medium text-[color:var(--ink)]">
                  RM Plaza — blackened-steel facade
                </h3>
                <p className="mt-1 text-[13px] text-[color:var(--ink-soft)]">
                  1,200 sq.m. of facade with laser-cut signage panels, delivered in 11 weeks.
                </p>
              </div>
              <WorkTag code="VP-FL-01" items={["2025", "Varanasi"]} className="mt-1 shrink-0" />
            </div>
          </a>

          <div className="grid gap-6">
            {[
              {
                img: productGate,
                cat: "Residential",
                name: "Heritage villa gate",
                code: "VP-GT-14",
                note: "Laser-cut peacock panel, MS, powder coated.",
              },
              {
                img: productRailing,
                cat: "Architectural",
                name: "Atrium spiral railing",
                code: "VP-RL-07",
                note: "Formed stringer, 1,100 mm handrail, site-welded.",
              },
            ].map((p) => (
              <a key={p.name} href="/projects" className="group grid grid-cols-[120px_1fr] gap-4">
                <div className="aspect-square overflow-hidden rounded bg-[color:var(--raised)]">
                  <img
                    src={p.img}
                    alt={p.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-opacity duration-300 group-hover:opacity-90"
                  />
                </div>
                <div className="self-center">
                  <p className="mono text-[10px] text-[color:var(--ink-muted)]">{p.cat}</p>
                  <h3 className="mt-1 text-[14px] font-medium leading-snug text-[color:var(--ink)]">
                    {p.name}
                  </h3>
                  <p className="mt-1 text-[12px] leading-relaxed text-[color:var(--ink-soft)]">
                    {p.note}
                  </p>
                  <WorkTag code={p.code} className="mt-2" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────── WORKSHOP ─────────── */
const workshopStats = [
  ["50", "years in the trade"],
  ["1,000+", "projects delivered"],
  ["20+", "product categories"],
  ["24 h", "typical quote turnaround"],
  ["Pan-UP", "delivery coverage"],
  ["100%", "made to order"],
];

export function Workshop() {
  return (
    <section id="about" className="section">
      <div className="shell grid gap-12 lg:grid-cols-2 lg:items-center">
        <div className="overflow-hidden rounded bg-[color:var(--raised)]">
          <img
            src={workshopBanner}
            alt="The VEEPEE workshop floor in Maheshpur Industrial Estate"
            loading="lazy"
            className="aspect-[5/4] w-full object-cover"
          />
          <div className="flex flex-wrap items-center justify-between gap-2 border-t hairline px-4 py-3">
            <span className="mono text-[11px] text-[color:var(--ink-muted)]">
              225/1 Maheshpur Industrial Estate
            </span>
            <span className="mono text-[11px] text-[color:var(--ink-muted)]">Varanasi 221106</span>
          </div>
        </div>

        <div>
          <Label>The workshop</Label>
          <h2 className="mt-4 text-[clamp(1.9rem,4vw,3.1rem)] font-medium leading-[1.02] tracking-[-0.03em] text-[color:var(--ink)]">
            A fifty-year-old workshop with a fiber laser.
          </h2>
          <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-[color:var(--ink-soft)]">
            <p>
              For nearly five decades the workshop has shaped steel for buildings and
              infrastructure across Eastern India. A fiber laser, a CNC press brake and a
              galvanizing line now work alongside craftsmen who learned the trade on the
              river side of the Ganga.
            </p>
            <p>
              The estate is on the Varanasi–Jaunpur road, which keeps dispatch short for
              buyers in UP, Bihar and Jharkhand.
            </p>
          </div>

          <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-3">
            {workshopStats.map(([value, label]) => (
              <div key={label} className="border-t hairline pt-3">
                <dt className="mono text-[15px] text-[color:var(--ink)]">{value}</dt>
                <dd className="mt-0.5 text-[12px] leading-snug text-[color:var(--ink-muted)]">
                  {label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

/* ─────────── INDUSTRIES ─────────── */
const industries = [
  "Construction",
  "Infrastructure",
  "Industrial plant",
  "Architecture",
  "Residential",
  "Commercial",
  "Agriculture",
  "Government",
];

export function IndustriesTicker() {
  return (
    <section className="border-y hairline bg-[color:var(--deep)]">
      <div className="shell flex flex-wrap items-center gap-x-6 gap-y-2 py-5">
        <span className="mono text-[11px] text-[color:var(--ink-muted)]">Supplying</span>
        <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
          {industries.map((ind) => (
            <li key={ind} className="text-[13px] text-[color:var(--ink-soft)]">
              {ind}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ─────────── TESTIMONIALS ─────────── */
const testimonials = [
  {
    quote:
      "Veepee delivered our entire facade — laser-cut, galvanized, installed — three weeks ahead of schedule. The finish is what convinced our client.",
    name: "Ar. Anika Rao",
    role: "Principal Architect, Studio Rao",
  },
  {
    quote:
      "We've sourced industrial railings from Veepee for 12 projects. Tolerance, finish, on-time delivery — every single time.",
    name: "Vikram Singh",
    role: "Procurement Head, NCR Infra",
  },
  {
    quote:
      "The jaali panels for our temple complex look like they were carved by hand. Magnificent precision.",
    name: "R. Mishra",
    role: "Trust Chairman, Kashi Heritage",
  },
];

export function Testimonials() {
  return (
    <section className="section">
      <div className="shell">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <Label>Clients</Label>
            <h2 className="mt-4 text-[clamp(1.9rem,4vw,3.1rem)] font-medium leading-[1.02] tracking-[-0.03em] text-[color:var(--ink)]">
              What buyers say after handover.
            </h2>
          </div>
          <p className="mono text-[11px] text-[color:var(--ink-muted)]">
            Rated 4.7 on Google · 93 reviews
          </p>
        </div>

        <div className="mt-10 grid gap-x-8 gap-y-10 md:grid-cols-3">
          {testimonials.map((t) => (
            <figure key={t.name} className="border-t hairline pt-5">
              <blockquote className="text-[15px] leading-relaxed text-[color:var(--ink-soft)]">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-5">
                <div className="text-[13px] font-medium text-[color:var(--ink)]">{t.name}</div>
                <div className="mt-0.5 text-[12px] text-[color:var(--ink-muted)]">{t.role}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────── CONTACT ─────────── */
export function ContactCTA() {
  return (
    <section id="contact" className="section border-t hairline bg-[color:var(--deep)]">
      <div className="shell">
        <div className="max-w-2xl">
          <Label>Enquiries</Label>
          <h2 className="mt-4 text-[clamp(1.9rem,4vw,3.1rem)] font-medium leading-[1.02] tracking-[-0.03em] text-[color:var(--ink)]">
            Send the drawing. We will price it.
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed text-[color:var(--ink-soft)]">
            Share a DXF, a sketch or a photograph with a few dimensions. We reply on
            WhatsApp within one working day with material, finish and price.
          </p>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.35fr_1fr]">
          <div className="rounded border hairline bg-[color:var(--card)] p-5 sm:p-6">
            <ContactForm />
          </div>

          <div>
            <div className="grid gap-2">
              <a
                href="https://wa.me/919125142400"
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary justify-start"
              >
                <MessageCircle className="h-4 w-4" aria-hidden />
                WhatsApp +91 91251 42400
              </a>
              <a href="tel:+919125142400" className="btn btn-secondary justify-start">
                <Phone className="h-4 w-4" aria-hidden />
                Call the workshop
              </a>
              <a href="mailto:veepeeengr@gmail.com" className="btn btn-secondary justify-start">
                <Mail className="h-4 w-4" aria-hidden />
                veepeeengr@gmail.com
              </a>
              <BrochureDownloadButton
                className="btn btn-secondary justify-start disabled:opacity-60"
                label="Download brochure (PDF)"
              />
            </div>

            <dl className="mt-8 space-y-4 border-t hairline pt-5 text-[13px]">
              <div>
                <dt className="mono text-[10px] text-[color:var(--ink-muted)]">Workshop</dt>
                <dd className="mt-1 leading-relaxed text-[color:var(--ink-soft)]">
                  225/1 Maheshpur Industrial Estate,
                  <br />
                  Varanasi 221106, Uttar Pradesh
                </dd>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <dt className="mono text-[10px] text-[color:var(--ink-muted)]">GSTIN</dt>
                  <dd className="mono mt-1 text-[12px] text-[color:var(--ink-soft)]">
                    09ABTPJ5945P1ZK
                  </dd>
                </div>
                <div>
                  <dt className="mono text-[10px] text-[color:var(--ink-muted)]">UDYAM</dt>
                  <dd className="mono mt-1 text-[12px] text-[color:var(--ink-soft)]">
                    UDYAM-UP-75-0001103
                  </dd>
                </div>
              </div>
              <div>
                <dt className="mono text-[10px] text-[color:var(--ink-muted)]">Hours</dt>
                <dd className="mt-1 text-[color:var(--ink-soft)]">
                  Monday to Saturday, 09:00–19:00 IST
                </dd>
              </div>
            </dl>

            <a
              href="https://www.google.com/maps/dir/?api=1&destination=225%2F1%2C+Maheshpur+Industrial+Estate%2C+Varanasi%2C+Uttar+Pradesh+221106%2C+India"
              target="_blank"
              rel="noreferrer"
              className="mono mt-6 inline-flex items-center gap-1.5 text-[11px] text-[color:var(--accent-ink)] hover:underline"
            >
              <MapPin className="h-3.5 w-3.5" aria-hidden />
              Get directions
            </a>
          </div>
        </div>

        <div className="mt-10 overflow-hidden rounded border hairline">
          <iframe
            title="VEEPEE Engineers location"
            src="https://maps.google.com/maps?q=225%2F1%2C+Maheshpur+Industrial+Estate%2C+Varanasi%2C+Uttar+Pradesh+221106%2C+India&output=embed"
            width="100%"
            height="320"
            style={{ border: 0, filter: "grayscale(100%)" }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}

/* ─────────── CATALOGUE CTA ─────────── */
export function CatalogueCTA() {
  const previewImages = [
    "/catalogue/jaali-screens/catalogue-34.webp",
    "/catalogue/gates/designer-gate-peacock.png",
    "/catalogue/shadow-art/shadow-3.webp",
    "/catalogue/pooja-panels/pooja-1.webp",
    "/catalogue/railings/railing-1.webp",
    "/catalogue/mirror-frames/mirror-1.webp",
  ];

  return (
    <section className="section border-t hairline">
      <div className="shell">
        <div className="grid gap-8 md:grid-cols-[1fr_1.1fr] md:items-end">
          <div>
            <Label>Catalogue</Label>
            <h2 className="mt-4 text-[clamp(1.9rem,4vw,3.1rem)] font-medium leading-[1.02] tracking-[-0.03em] text-[color:var(--ink)]">
              65+ designs, with prices.
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[color:var(--ink-soft)]">
              Jaali screens, designer gates, pooja panels, shadow art, railings and mirror
              frames — photographed from the workshop, sized and priced per piece.
            </p>
            <a href="/catalogue" className="btn btn-primary mt-6">
              Open the catalogue
              <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {previewImages.map((img, i) => (
              <div
                key={img}
                className="aspect-[4/5] overflow-hidden rounded bg-[color:var(--raised)]"
                style={{ marginTop: i % 2 === 1 ? 24 : 0 }}
              >
                <img
                  src={img}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover"
                  aria-hidden
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────── FAQ ─────────── */
const faqs = [
  {
    q: "What metal fabrication services does VEEPEE Engineers offer?",
    a: "We offer fiber laser cutting, CNC fabrication, custom steel gates and grilles, jaali screens, decorative railings, architectural metalwork, hot-dip galvanizing, industrial manufacturing, pipe repair clamps, dismantling joints, and tubewell fittings — serving residential, commercial, and industrial clients across Varanasi, Uttar Pradesh, and Eastern India.",
  },
  {
    q: "Where is VEEPEE Engineers located in Varanasi?",
    a: "Our workshop is at 225/1 Maheshpur Industrial Estate, Varanasi, Uttar Pradesh 221106. Call us at +91-9125142400 or +91-7985759501, or reach us on WhatsApp.",
  },
  {
    q: "How do I get a quote for laser cutting or fabrication?",
    a: "Share your drawings, DXF/CAD files, required quantity, and material via WhatsApp (+91-9125142400) or the contact form on this page. We respond within one working day with a detailed quote.",
  },
  {
    q: "Does VEEPEE Engineers supply across India or only in Varanasi?",
    a: "Our workshop is in Varanasi, but we supply across Uttar Pradesh, Bihar, Jharkhand, and Eastern India — including Prayagraj, Mirzapur, Jaunpur, Ghazipur, Chandauli, Bhadohi, and Lucknow.",
  },
  {
    q: "Is VEEPEE Engineers GST registered and UDYAM certified?",
    a: "Yes. GSTIN: 09ABTPJ5945P1ZK. UDYAM: UDYAM-UP-75-0001103. We are a certified MSME unit in Uttar Pradesh, also listed on IndiaMART and JustDial.",
  },
  {
    q: "What materials and thicknesses do you cut?",
    a: "We work with mild steel (MS), stainless steel (SS), aluminium, galvanised iron (GI), and corten steel. Our fiber laser cuts up to 25 mm on mild steel. Finishing options include powder coating, hot-dip galvanizing, and polishing.",
  },
];

export function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="section border-t hairline bg-[color:var(--deep)]"
      itemScope
      itemType="https://schema.org/FAQPage"
    >
      <div className="shell grid gap-10 lg:grid-cols-[1fr_1.6fr]">
        <div>
          <Label>FAQ</Label>
          <h2 className="mt-4 text-[clamp(1.9rem,4vw,3.1rem)] font-medium leading-[1.02] tracking-[-0.03em] text-[color:var(--ink)]">
            Questions we get before an order.
          </h2>
          <p className="mt-4 text-[14px] leading-relaxed text-[color:var(--ink-soft)]">
            Something not covered here?{" "}
            <a
              href="https://wa.me/919125142400"
              target="_blank"
              rel="noreferrer"
              className="text-[color:var(--accent-ink)] underline underline-offset-2"
            >
              Message the workshop
            </a>
            .
          </p>
        </div>

        <div className="border-t hairline">
          {faqs.map((faq, i) => {
            const isOpen = open === i;
            return (
              <div
                key={faq.q}
                className="border-b hairline"
                itemScope
                itemProp="mainEntity"
                itemType="https://schema.org/Question"
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-start justify-between gap-4 py-4 text-left"
                >
                  <span
                    className="text-[14px] font-medium leading-snug text-[color:var(--ink)]"
                    itemProp="name"
                  >
                    {faq.q}
                  </span>
                  {isOpen ? (
                    <ChevronDown className="mt-0.5 h-4 w-4 shrink-0 text-[color:var(--ink-muted)]" aria-hidden />
                  ) : (
                    <Plus className="mt-0.5 h-4 w-4 shrink-0 text-[color:var(--ink-muted)]" aria-hidden />
                  )}
                </button>
                <div
                  className={`overflow-hidden transition-[max-height] duration-300 ${
                    isOpen ? "max-h-[420px]" : "max-h-0"
                  }`}
                  itemScope
                  itemProp="acceptedAnswer"
                  itemType="https://schema.org/Answer"
                >
                  <p
                    className="max-w-[62ch] pb-5 text-[14px] leading-relaxed text-[color:var(--ink-soft)]"
                    itemProp="text"
                  >
                    {faq.a}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ─────────── TECHNICAL SPECS ─────────── */
const specs = [
  { material: "Mild steel (MS)", thickness: "Up to 25 mm", process: "Fiber laser / plasma" },
  { material: "Stainless steel (SS)", thickness: "Up to 16 mm", process: "Fiber laser, nitrogen" },
  { material: "Aluminium", thickness: "Up to 12 mm", process: "Fiber laser" },
  { material: "Brass and copper", thickness: "Up to 8 mm", process: "Fiber laser" },
  { material: "Galvanized iron (GI)", thickness: "Up to 6 mm", process: "Fiber laser / plasma" },
];

export function TechnicalSpecs() {
  return (
    <section id="specs" className="section border-t hairline">
      <div className="shell">
        <div className="max-w-2xl">
          <Label>Technical</Label>
          <h2 className="mt-4 text-[clamp(1.9rem,4vw,3.1rem)] font-medium leading-[1.02] tracking-[-0.03em] text-[color:var(--ink)]">
            What the machines will take.
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed text-[color:var(--ink-soft)]">
            Cutting capacity by material, and the machine envelope a drawing has to fit.
            Anything outside these limits goes to plasma or mechanical cutting — tell us
            the thickness and we will say which.
          </p>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div className="overflow-x-auto">
            <table className="spec-table min-w-[460px]">
              <thead>
                <tr>
                  <th>Material</th>
                  <th>Thickness</th>
                  <th>Process</th>
                </tr>
              </thead>
              <tbody>
                {specs.map((s) => (
                  <tr key={s.material}>
                    <td>{s.material}</td>
                    <td>
                      <span className="num">{s.thickness}</span>
                    </td>
                    <td>{s.process}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div>
            <dl className="grid grid-cols-2 gap-x-6 gap-y-6">
              {[
                ["±0.1 mm", "Cut tolerance"],
                ["3000 × 1500", "Bed size, mm"],
                ["5.0 kW", "Fiber source"],
                ["DXF · DWG · STEP", "Import formats"],
              ].map(([value, label]) => (
                <div key={label} className="border-t hairline pt-3">
                  <dt className="mono text-[17px] text-[color:var(--ink)]">{value}</dt>
                  <dd className="mt-1 text-[12px] text-[color:var(--ink-muted)]">{label}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 border-t hairline pt-5">
              <h3 className="text-[13px] font-medium text-[color:var(--ink)]">
                Registrations
              </h3>
              <ul className="mt-3 space-y-2 text-[13px] text-[color:var(--ink-soft)]">
                {[
                  "ISO 9001:2015 quality management",
                  "GSTIN 09ABTPJ5945P1ZK",
                  "UDYAM-UP-75-0001103",
                  "IndiaMART TrustSEAL verified",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[color:var(--ink-muted)]"
                      aria-hidden
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
