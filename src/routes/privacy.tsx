import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const url = "https://veepeeengr.com/privacy";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy | VEEPEE Engineers" },
      {
        name: "description",
        content:
          "What VEEPEE Engineers collects when you send an enquiry, how the contact form and analytics work, and how to have your data removed.",
      },
      { property: "og:title", content: "Privacy | VEEPEE Engineers" },
      { property: "og:url", content: url },
    ],
    links: [{ rel: "canonical", href: url }],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[color:var(--background)] text-[color:var(--ink)]">
      <SiteHeader />

      <main id="main">
        <section className="border-b hairline bg-[color:var(--deep)]">
          <div className="shell py-10 md:py-14">
            <nav className="mono flex items-center gap-2 text-[11px] text-[color:var(--ink-muted)]" aria-label="Breadcrumb">
              <Link to="/" className="hover:text-[color:var(--ink)]">
                Home
              </Link>
              <span aria-hidden>/</span>
              <span className="text-[color:var(--ink-soft)]">Privacy</span>
            </nav>
            <h1 className="mt-4 text-[clamp(1.8rem,4vw,2.8rem)] font-medium tracking-[-0.03em]">
              Privacy
            </h1>
            <p className="mono mt-3 text-[11px] text-[color:var(--ink-muted)]">
              Last updated 2 December 2026
            </p>
          </div>
        </section>

        <section className="section">
          <div className="shell max-w-[68ch]">
            <div className="space-y-8 text-[15px] leading-relaxed text-[color:var(--ink-soft)]">
              <div>
                <h2 className="text-[17px] font-medium text-[color:var(--ink)]">
                  What this site collects
                </h2>
                <p className="mt-2">
                  The contact forms on this site do not post to a database. When you submit
                  one, your name, phone number, optional email, service and message are
                  placed into a WhatsApp message that opens in your own app. You choose
                  whether to send it. VEEPEE Engineers receives it only if you press send in
                  WhatsApp.
                </p>
              </div>

              <div>
                <h2 className="text-[17px] font-medium text-[color:var(--ink)]">
                  Analytics
                </h2>
                <p className="mt-2">
                  Page views and form interactions are recorded as anonymous events so we
                  can tell which pages are useful. No advertising profile is built, no
                  cookies are set by our analytics, and the data is not sold.
                </p>
              </div>

              <div>
                <h2 className="text-[17px] font-medium text-[color:var(--ink)]">
                  Third parties
                </h2>
                <ul className="mt-2 space-y-2">
                  <li>
                    <span className="text-[color:var(--ink)]">Google Fonts</span> serves the
                    Inter and IBM Plex Mono typefaces.
                  </li>
                  <li>
                    <span className="text-[color:var(--ink)]">Google Maps</span> is embedded
                    on the contact section; Google may set its own cookies there.
                  </li>
                  <li>
                    <span className="text-[color:var(--ink)]">WhatsApp</span> handles any
                    enquiry you choose to send, under its own privacy terms.
                  </li>
                </ul>
              </div>

              <div>
                <h2 className="text-[17px] font-medium text-[color:var(--ink)]">
                  Your data
                </h2>
                <p className="mt-2">
                  Enquiries received on WhatsApp are kept only as long as needed to quote and
                  deliver the work. To ask what we hold, or to have it deleted, email{" "}
                  <a
                    href="mailto:veepeeengr@gmail.com"
                    className="text-[color:var(--accent-ink)] underline underline-offset-2"
                  >
                    veepeeengr@gmail.com
                  </a>{" "}
                  or call +91 91251 42400.
                </p>
              </div>

              <div>
                <h2 className="text-[17px] font-medium text-[color:var(--ink)]">
                  Who is responsible
                </h2>
                <p className="mt-2">
                  VEEPEE Engineers, 225/1 Maheshpur Industrial Estate, Varanasi 221106,
                  Uttar Pradesh, India. GSTIN 09ABTPJ5945P1ZK.
                </p>
              </div>
            </div>

            <div className="mt-10 border-t hairline pt-6">
              <Link to="/" className="btn btn-secondary">
                Back home
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
