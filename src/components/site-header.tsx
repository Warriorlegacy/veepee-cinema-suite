import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/ui/theme-toggle";

/**
 * Flat mark: the corner of a cut sheet, two kerfs meeting. No gradient, no
 * glow — one solid stroke in the accent.
 */
export function VeepeeMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden
      className={className}
      stroke="currentColor"
      strokeWidth="1.5"
    >
      <path d="M2 26V2h24" strokeLinecap="square" className="text-[color:var(--ink)]" />
      <path d="M9 19v-8h8" strokeLinecap="square" className="text-[color:var(--accent)]" />
      <path d="M14.5 3.5v5M3.5 14.5h5" strokeLinecap="square" className="text-[color:var(--ink-muted)]" />
    </svg>
  );
}

const nav = [
  { label: "Services", href: "/#services" },
  { label: "Catalogue", href: "/catalogue" },
  { label: "Facilities", href: "/facilities" },
  { label: "Projects", href: "/projects" },
  { label: "Export", href: "/export" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const path = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    setOpen(false);
  }, [path]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-[color:var(--border)] bg-[color:var(--background)]">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded focus:bg-[color:var(--card)] focus:px-3 focus:py-2 focus:text-[13px] focus:text-[color:var(--ink)]"
      >
        Skip to content
      </a>
      <div className="shell flex h-16 items-center justify-between gap-6">
        <Link to="/" className="flex items-center gap-2.5" aria-label="VEEPEE Engineers, home">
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

        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[14px] text-[color:var(--ink-soft)] transition-colors hover:text-[color:var(--ink)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a href="/#contact" className="btn btn-primary btn-sm hidden sm:inline-flex">
            Request a quote
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid h-9 w-9 place-items-center rounded-md border hairline text-[color:var(--ink-soft)] md:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-nav" className="border-t hairline bg-[color:var(--card)] md:hidden">
          <nav className="shell flex flex-col py-2" aria-label="Mobile">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="flex h-11 items-center text-[15px] text-[color:var(--ink-soft)]"
              >
                {item.label}
              </a>
            ))}
            <a href="/#contact" className="btn btn-primary my-2">
              Request a quote
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
