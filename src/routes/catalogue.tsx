import { createFileRoute, useSearch } from "@tanstack/react-router";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Phone,
  Search,
  X,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { WorkTag } from "@/components/ui/work-tag";
import { BrochureDownloadButton } from "@/components/brochure-download-button";
import {
  categories,
  products,
  resolveCategoryId,
  getVisibleProducts,
  HIDDEN_FROM_CATALOGUE,
  type CatalogueProduct,
  type CatalogueCategory,
} from "@/data/catalogue-data";

type CatalogueSearch = { cat?: string; q?: string };

const validCategoryIds = new Set(categories.map((c) => c.id));
const groups = [
  { id: "all", label: "All" },
  { id: "architectural", label: "Architectural" },
  { id: "industrial", label: "Industrial" },
  { id: "decor", label: "Decor" },
  { id: "services", label: "Workshop services" },
] as const;

type GroupId = (typeof groups)[number]["id"];

export const Route = createFileRoute("/catalogue")({
  validateSearch: (s: Record<string, unknown>): CatalogueSearch => {
    const rawCat = typeof s.cat === "string" ? s.cat : undefined;
    const cat = rawCat && (rawCat === "all" || validCategoryIds.has(rawCat)) ? rawCat : undefined;
    return {
      cat,
      q: typeof s.q === "string" ? s.q.slice(0, 80) : undefined,
    };
  },
  head: () => {
    const title =
      "Product Catalogue — Pipeline, Fabricated, Loco & Architectural Metalwork | VEEPEE Engineers";
    const description =
      "Browse VEEPEE Engineers' full catalogue: pipeline products (elbows, flanges, tees, reducers), fabricated products (skids, hoppers, tanks), loco and railway components, and CNC laser-cut architectural gates, railings, jaalis, facades and grilles. Manufactured in Varanasi to tight tolerances.";
    const url = "https://veepeeengr.com/catalogue";
    return {
      meta: [
        { title },
        { name: "description", content: description },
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
            "@type": "CollectionPage",
            name: "VEEPEE Engineers — Product Catalogue",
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
              { "@type": "ListItem", position: 2, name: "Catalogue", item: url },
            ],
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "VEEPEE Engineers Product Catalogue",
            numberOfItems: products.filter((p) => p.categoryId !== HIDDEN_FROM_CATALOGUE).length,
            itemListElement: products
              .filter((p) => p.categoryId !== HIDDEN_FROM_CATALOGUE)
              .slice(0, 60)
              .map((p, i) => {
                const cat = categories.find((c) => c.id === p.categoryId);
                return {
                  "@type": "ListItem",
                  position: i + 1,
                  item: {
                    "@type": "Product",
                    "@id": `https://veepeeengr.com/catalogue#${p.id}`,
                    name: p.name,
                    category: cat?.name ?? "Metal Fabrication",
                    ...(p.material ? { material: p.material } : {}),
                    ...(p.description ? { description: p.description } : {}),
                    image: p.image?.startsWith("http")
                      ? p.image
                      : `https://veepeeengr.com${p.image?.startsWith("/") ? "" : "/"}${p.image ?? ""}`,
                    brand: { "@type": "Brand", name: "VEEPEE Engineers" },
                    manufacturer: {
                      "@type": "Organization",
                      name: "VEEPEE Engineers",
                      url: "https://veepeeengr.com",
                    },
                    offers: {
                      "@type": "Offer",
                      priceCurrency: "INR",
                      price: (p.priceRange.match(/\d[\d,]*/)?.[0] ?? "0").replace(/,/g, ""),
                      availability: "https://schema.org/InStock",
                      url,
                    },
                  },
                };
              }),
          }),
        },
      ],
    };
  },
  component: CataloguePage,
});

function toWebp(src: string): string | null {
  const m = src.match(/^(.+)\.(jpe?g|png)(\?.*)?$/i);
  if (!m) return null;
  return `${m[1]}.webp${m[3] ?? ""}`;
}

/* ─── Product card ─── */
function ProductCard({
  product,
  category,
  onOpen,
}: {
  product: CatalogueProduct;
  category?: CatalogueCategory;
  onOpen: () => void;
}) {
  const webp = toWebp(product.image);
  const alt = category
    ? `${product.name} — ${category.shortName}${product.material ? `, ${product.material}` : ""} by VEEPEE Engineers`
    : `${product.name} by VEEPEE Engineers`;

  return (
    <button
      type="button"
      onClick={onOpen}
      className="group block w-full text-left"
      aria-label={`View details for ${product.name}`}
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded bg-[color:var(--raised)]">
        <picture>
          {webp ? <source srcSet={webp} type="image/webp" /> : null}
          <img
            src={product.image}
            alt={alt}
            loading="lazy"
            decoding="async"
            width={640}
            height={800}
            sizes="(min-width: 1280px) 300px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="h-full w-full object-cover transition-opacity duration-300 group-hover:opacity-90"
          />
        </picture>
        <span className="mono absolute left-2 top-2 rounded-sm bg-[color:var(--deep)]/90 px-1.5 py-1 text-[10px] leading-none text-[color:var(--ink-muted)]">
          from {product.priceRange.split(/[–-]/)[0].trim()}
        </span>
      </div>

      <div className="mt-2.5">
        <h3 className="truncate text-[13.5px] font-medium text-[color:var(--ink)]">
          {product.name}
        </h3>
        <p className="mt-0.5 truncate text-[12px] text-[color:var(--ink-muted)]">
          {[category?.shortName, product.material].filter(Boolean).join(" · ")}
        </p>
      </div>
    </button>
  );
}

/* ─── Lightbox ─── */
function Lightbox({
  product,
  category,
  onClose,
  onPrev,
  onNext,
}: {
  product: CatalogueProduct;
  category?: CatalogueCategory;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const titleId = `lightbox-title-${product.id}`;
  const [activeImg, setActiveImg] = useState(product.image);

  useEffect(() => {
    setActiveImg(product.image);
  }, [product]);

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeBtnRef.current?.focus();

    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        onNext();
        return;
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        onPrev();
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handler);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handler);
      document.body.style.overflow = prevOverflow;
      previouslyFocused?.focus?.();
    };
  }, [onClose, onNext, onPrev]);

  const webp = toWebp(activeImg);
  const alt = category
    ? `${product.name} — ${category.shortName}${product.material ? `, ${product.material}` : ""}`
    : product.name;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center bg-[rgba(13,13,12,0.9)] sm:items-center sm:p-6"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative grid max-h-[92vh] w-full max-w-4xl grid-cols-1 overflow-y-auto rounded-t border hairline bg-[color:var(--background)] sm:rounded-xl lg:grid-cols-[1.15fr_1fr]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative flex flex-col bg-[color:var(--deep)]">
          <div className="flex min-h-[300px] flex-1 items-center justify-center p-4 sm:min-h-[420px]">
            <picture>
              {webp ? <source srcSet={webp} type="image/webp" /> : null}
              <img
                src={activeImg}
                alt={alt}
                decoding="async"
                width={1200}
                height={1200}
                className="max-h-[46vh] w-full object-contain sm:max-h-[56vh]"
              />
            </picture>
          </div>

          <div className="flex items-center justify-between gap-2 border-t border-[color:var(--border)] px-3 py-2">
            <button
              type="button"
              onClick={onPrev}
              aria-label="Previous product"
              className="grid h-8 w-8 place-items-center rounded border border-[color:var(--border)] text-[color:var(--ink-muted)] transition-colors hover:text-[color:var(--ink)]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            {product.images && product.images.length > 1 ? (
              <div className="flex max-w-[80%] gap-1.5 overflow-x-auto no-scrollbar">
                {product.images.map((img) => {
                  const thumbWebp = toWebp(img);
                  const active = activeImg === img;
                  return (
                    <button
                      key={img}
                      type="button"
                      onClick={() => setActiveImg(img)}
                      aria-label="View image"
                      aria-pressed={active}
                      className={`h-10 w-10 shrink-0 overflow-hidden rounded border ${
                        active
                          ? "border-[color:var(--accent)]"
                          : "border-[color:var(--border)] opacity-60 hover:opacity-100"
                      }`}
                    >
                      <picture>
                        {thumbWebp ? <source srcSet={thumbWebp} type="image/webp" /> : null}
                        <img src={img} alt="" className="h-full w-full object-cover" />
                      </picture>
                    </button>
                  );
                })}
              </div>
            ) : (
              <span className="mono text-[10px] text-[color:var(--ink-muted)]">
                {category?.shortName ?? "Catalogue"}
              </span>
            )}

            <button
              type="button"
              onClick={onNext}
              aria-label="Next product"
              className="grid h-8 w-8 place-items-center rounded border border-[color:var(--border)] text-[color:var(--ink-muted)] transition-colors hover:text-[color:var(--ink)]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex flex-col p-5 sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              {category ? (
                <p className="mono text-[10px] text-[color:var(--ink-muted)]">
                  {category.shortName}
                </p>
              ) : null}
              <h2
                id={titleId}
                className="mt-1 text-[20px] font-medium leading-snug tracking-[-0.01em] text-[color:var(--ink)]"
              >
                {product.name}
              </h2>
            </div>
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close product details"
              className="grid h-8 w-8 shrink-0 place-items-center rounded border hairline text-[color:var(--ink-muted)] transition-colors hover:text-[color:var(--ink)]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 border-y hairline py-3">
            <div>
              <div className="text-[11px] text-[color:var(--ink-muted)]">Price range</div>
              <div className="mono mt-0.5 text-[14px] text-[color:var(--ink)]">
                {product.priceRange}
              </div>
            </div>
            {product.material ? (
              <div>
                <div className="text-[11px] text-[color:var(--ink-muted)]">Material</div>
                <div className="mt-0.5 text-[13px] text-[color:var(--ink-soft)]">
                  {product.material}
                </div>
              </div>
            ) : null}
          </div>

          <p className="mt-4 text-[13px] leading-relaxed text-[color:var(--ink-soft)]">
            {product.description ??
              "Pricing depends on design complexity, sheet thickness and material grade. Send the drawing or a reference image for an exact quote."}
          </p>

          <WorkTag code={`VP-${product.id.slice(0, 6).toUpperCase()}`} items={["Made to order"]} className="mt-4" />

          <div className="mt-auto flex flex-col gap-2 pt-6">
            <a
              href={`https://wa.me/919125142400?text=${encodeURIComponent(
                `Hi, I'm interested in this product from your catalogue: ${product.name} (${product.priceRange}).`,
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary justify-start"
            >
              <Phone className="h-4 w-4" aria-hidden />
              Enquire on WhatsApp
            </a>
            <a href="/#contact" className="btn btn-primary justify-start">
              Request a detailed quote
              <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Page ─── */
function CataloguePage() {
  const search = useSearch({ from: "/catalogue" });
  const [activeCategory, setActiveCategory] = useState<string>(search.cat ?? "all");
  const [activeGroup, setActiveGroup] = useState<GroupId>("all");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [query, setQuery] = useState<string>(search.q ?? "");
  const filterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (search.cat) {
      setActiveCategory(search.cat);
      const cat = categories.find((c) => c.id === search.cat);
      if (cat?.group) setActiveGroup(cat.group as GroupId);
    }
  }, [search.cat]);

  const productCategories = useMemo(
    () => categories.filter((c) => (c.type ?? "product") === "product"),
    [],
  );

  const visibleCategories = useMemo(
    () =>
      activeGroup === "all"
        ? productCategories
        : productCategories.filter((c) => c.group === activeGroup),
    [activeGroup, productCategories],
  );

  const visibleAll = useMemo(() => getVisibleProducts(), []);
  const q = query.trim().toLowerCase();

  const baseProducts = useMemo(() => {
    if (activeCategory !== "all") {
      return visibleAll.filter((p) => resolveCategoryId(p) === activeCategory);
    }
    if (activeGroup === "all") return visibleAll;
    return visibleAll.filter((p) => {
      const cat = categories.find((c) => c.id === resolveCategoryId(p));
      return cat?.group === activeGroup;
    });
  }, [activeCategory, activeGroup, visibleAll]);

  const filteredProducts = useMemo(() => {
    if (!q) return baseProducts;
    return baseProducts.filter((p) => {
      const cat = categories.find((c) => c.id === resolveCategoryId(p));
      const haystack = [p.name, p.material, p.description, p.priceRange, cat?.name, cat?.shortName]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [baseProducts, q]);

  const categoryCounts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const p of visibleAll) {
      const id = resolveCategoryId(p);
      map[id] = (map[id] ?? 0) + 1;
    }
    return map;
  }, [visibleAll]);

  const openLightbox = useCallback((idx: number) => setLightboxIdx(idx), []);
  const closeLightbox = useCallback(() => setLightboxIdx(null), []);
  const navigateLightbox = useCallback(
    (dir: number) => {
      setLightboxIdx((current) => {
        if (current === null) return current;
        const len = filteredProducts.length;
        if (len === 0) return current;
        return (current + dir + len) % len;
      });
    },
    [filteredProducts.length],
  );

  function selectGroup(group: GroupId) {
    setActiveGroup(group);
    setActiveCategory("all");
  }

  function resetFilters() {
    setActiveCategory("all");
    setActiveGroup("all");
    setQuery("");
  }

  const activeCategoryName =
    activeCategory === "all"
      ? null
      : categories.find((c) => c.id === activeCategory)?.name ?? null;

  return (
    <div className="min-h-screen bg-[color:var(--background)] text-[color:var(--ink)]">
      <SiteHeader />

      <main id="main">
        <section className="border-b hairline bg-[color:var(--deep)]">
          <div className="shell py-12 md:py-16">
            <nav className="mono flex items-center gap-2 text-[11px] text-[color:var(--ink-muted)]" aria-label="Breadcrumb">
              <a href="/" className="hover:text-[color:var(--ink)]">
                Home
              </a>
              <span aria-hidden>/</span>
              <span className="text-[color:var(--ink-soft)]">Catalogue</span>
            </nav>

            <h1 className="mt-5 max-w-3xl text-[clamp(2rem,4.5vw,3.4rem)] font-medium leading-[1.02] tracking-[-0.035em]">
              Steel, cut and finished. Priced by the piece.
            </h1>
            <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-[color:var(--ink-soft)]">
              Architectural and industrial work made in the Varanasi workshop. Every
              design can be resized, made in a different material or combined with
              another — the prices are a starting range, not a fixed list.
            </p>

            <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
              {[
                [`${visibleAll.length}`, "designs in the catalogue"],
                [`${productCategories.length}`, "product categories"],
                ["7–10 days", "typical lead time"],
              ].map(([value, label]) => (
                <div key={label} className="border-l hairline pl-4">
                  <dt className="mono text-[16px] text-[color:var(--ink)]">{value}</dt>
                  <dd className="mt-0.5 text-[12px] text-[color:var(--ink-muted)]">{label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="section">
          <div className="shell">
            {/* Controls */}
            <div ref={filterRef} className="grid gap-4 md:grid-cols-[minmax(0,320px)_1fr] md:items-center">
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[color:var(--ink-muted)]"
                  aria-hidden
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search products or materials"
                  aria-label="Search catalogue"
                  className="field pl-9"
                />
                {query ? (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[color:var(--ink-muted)] hover:text-[color:var(--ink)]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                ) : null}
              </div>

              <div className="-mx-6 overflow-x-auto px-6 md:mx-0 md:px-0 no-scrollbar">
                <div className="flex min-w-max gap-2">
                  {groups.map((g) => (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => selectGroup(g.id)}
                      aria-pressed={activeGroup === g.id}
                      className="chip"
                    >
                      {g.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-5 border-t hairline pt-4">
              <div className="-mx-6 overflow-x-auto px-6 no-scrollbar">
                <div className="flex min-w-max gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveCategory("all")}
                    aria-pressed={activeCategory === "all"}
                    className="chip"
                  >
                    All categories
                  </button>
                  {visibleCategories.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setActiveCategory(c.id)}
                      aria-pressed={activeCategory === c.id}
                      className="chip"
                    >
                      {c.shortName}
                      <span className="mono text-[10px] opacity-60">
                        {categoryCounts[c.id] ?? 0}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-baseline justify-between gap-3">
              <p className="mono text-[11px] text-[color:var(--ink-muted)]">
                {filteredProducts.length} result{filteredProducts.length === 1 ? "" : "s"}
                {activeCategoryName ? ` in ${activeCategoryName}` : ""}
                {q ? ` for “${query}”` : ""}
              </p>
              {activeCategory !== "all" || activeGroup !== "all" || query ? (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mono text-[11px] text-[color:var(--ink-soft)] underline underline-offset-2 hover:text-[color:var(--ink)]"
                >
                  Clear filters
                </button>
              ) : null}
            </div>

            {filteredProducts.length > 0 ? (
              <div className="mt-6 grid grid-cols-2 gap-x-5 gap-y-8 md:grid-cols-3 xl:grid-cols-4">
                {filteredProducts.map((product, idx) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    category={categories.find((c) => c.id === resolveCategoryId(product))}
                    onOpen={() => openLightbox(idx)}
                  />
                ))}
              </div>
            ) : (
              <div className="mt-10 max-w-md border-t hairline py-8">
                <h2 className="text-[16px] font-medium text-[color:var(--ink)]">
                  Nothing matches that search.
                </h2>
                <p className="mt-2 text-[13px] leading-relaxed text-[color:var(--ink-soft)]">
                  Try a material like “MS” or “SS”, or clear the filters to see the full
                  catalogue.
                </p>
                <button type="button" onClick={resetFilters} className="btn btn-secondary btn-sm mt-4">
                  Clear filters
                </button>
              </div>
            )}

            <div className="mt-14 flex flex-wrap items-center gap-4 border-t hairline pt-6">
              <BrochureDownloadButton label="Download brochure (PDF)" />
              <a href="/#contact" className="btn btn-primary">
                Ask for a quote
                <ArrowRight className="h-4 w-4" aria-hidden />
              </a>
              <p className="max-w-sm text-[12px] leading-relaxed text-[color:var(--ink-muted)]">
                Prices are indicative ranges in INR, ex-works Varanasi. GST and freight
                quoted separately.
              </p>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
      <WhatsAppFloat />

      {lightboxIdx !== null && filteredProducts[lightboxIdx] ? (
        <Lightbox
          product={filteredProducts[lightboxIdx]}
          category={categories.find((c) => c.id === resolveCategoryId(filteredProducts[lightboxIdx]))}
          onClose={closeLightbox}
          onPrev={() => navigateLightbox(-1)}
          onNext={() => navigateLightbox(1)}
        />
      ) : null}
    </div>
  );
}
