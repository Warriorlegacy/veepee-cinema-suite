import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { VeepeeMark } from "@/components/site-header";

const columns = [
  {
    title: "Capabilities",
    links: [
      { label: "Fiber laser cutting", href: "/#services" },
      { label: "CNC fabrication", href: "/#services" },
      { label: "Architectural metalwork", href: "/catalogue" },
      { label: "Plant & machinery", href: "/facilities" },
      { label: "Hot-dip galvanizing", href: "/facilities" },
    ],
  },
  {
    title: "For buyers",
    links: [
      { label: "Product catalogue", href: "/catalogue" },
      { label: "Architect studio", href: "/architects" },
      { label: "Procurement & RFQ", href: "/procurement" },
      { label: "Export enquiries", href: "/export" },
      { label: "Projects", href: "/projects" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t hairline bg-[color:var(--deep)]">
      <div className="shell py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link to="/" className="flex items-center gap-2.5">
              <VeepeeMark />
              <span className="leading-none">
                <span className="block text-[15px] font-medium tracking-tight text-[color:var(--ink)]">
                  VEEPEE
                </span>
                <span className="mono mt-0.5 block text-[10px] tracking-[0.08em] text-[color:var(--ink-muted)]">
                  ENGINEERS
                </span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-[14px] leading-relaxed text-[color:var(--ink-soft)]">
              Laser cutting, CNC fabrication and architectural metalwork from our workshop in
              Maheshpur Industrial Estate, Varanasi. Working since 1976.
            </p>
            <dl className="mono mt-6 space-y-1.5 text-[12px] text-[color:var(--ink-muted)]">
              <div className="flex gap-2">
                <dt className="w-16 shrink-0">GSTIN</dt>
                <dd className="text-[color:var(--ink-soft)]">09ABTPJ5945P1ZK</dd>
              </div>
              <div className="flex gap-2">
                <dt className="w-16 shrink-0">UDYAM</dt>
                <dd className="text-[color:var(--ink-soft)]">UDYAM-UP-75-0001103</dd>
              </div>
            </dl>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h2 className="text-[13px] font-medium text-[color:var(--ink)]">{col.title}</h2>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="text-[14px] text-[color:var(--ink-soft)] transition-colors hover:text-[color:var(--ink)]"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-3 border-t hairline pt-6 text-[13px] text-[color:var(--ink-soft)] sm:grid-cols-3">
          <a href="tel:+919125142400" className="flex items-center gap-2 hover:text-[color:var(--ink)]">
            <Phone className="h-3.5 w-3.5 text-[color:var(--ink-muted)]" aria-hidden />
            <span className="mono">+91 91251 42400</span>
          </a>
          <a href="mailto:veepeeengr@gmail.com" className="flex items-center gap-2 hover:text-[color:var(--ink)]">
            <Mail className="h-3.5 w-3.5 text-[color:var(--ink-muted)]" aria-hidden />
            veepeeengr@gmail.com
          </a>
          <p className="flex items-start gap-2 sm:text-right">
            <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[color:var(--ink-muted)]" aria-hidden />
            225/1 Maheshpur Industrial Estate, Varanasi 221106
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-2 text-[12px] text-[color:var(--ink-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} VEEPEE Engineers</p>
          <div className="flex items-center gap-4">
            <Link to="/privacy" className="transition-colors hover:text-[color:var(--ink-soft)]">
              Privacy
            </Link>
            <a
              href="https://signhify.dpdns.org"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[color:var(--ink-soft)]"
            >
              Site by Signhify Studio
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
