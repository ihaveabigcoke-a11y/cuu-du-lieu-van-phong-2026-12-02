import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Check, Expand, Plus, ShieldCheck, X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { FulfillmentMode, ProductConfig } from "@/types/product";

export interface FeaturedProductHeroProps {
  product: ProductConfig;
  mode: FulfillmentMode;
  variantId: string;
  onVariantChange: (id: string) => void;
  onPrimaryCta: () => void;
}

/**
 * Adapted from 21st.dev component id: 29291 (ziegfiroyt/ecommerce5)
 * Data-driven Buy Box powered by ProductConfig JSON and active CSS theme tokens.
 */
export function FeaturedProductHero({
  product,
  mode,
  variantId,
  onVariantChange,
  onPrimaryCta,
}: FeaturedProductHeroProps) {
  const [selectedIdx, setSelectedIdx] = React.useState(0);
  const [lightboxOpen, setLightboxOpen] = React.useState(false);
  const [openAcc, setOpenAcc] = React.useState<string | null>(
    product.buyBox.accordions[0]?.id ?? null,
  );

  React.useEffect(() => {
    setSelectedIdx(0);
    setLightboxOpen(false);
    setOpenAcc(product.buyBox.accordions[0]?.id ?? null);
  }, [product.slug, product.buyBox.accordions]);

  const activePhoto = product.gallery[selectedIdx] ?? product.gallery[0];
  const selectedVariant =
    product.buyBox.variants.find((v) => v.id === variantId) ?? product.buyBox.variants[0];
  const disclosure = product.buyBox.disclosures[mode];

  const ctaText = disclosure.ctaLabel
    .replace("{SET}", selectedVariant.title)
    .replace("{PRICE}", selectedVariant.price);

  const disclosureBody = disclosure.body.replace("{PRICE}", selectedVariant.price);

  return (
    <section
      id="the-set"
      className="border-b border-dashed border-[var(--lp-ink-muted)]/45 bg-[var(--lp-canvas)] py-14 md:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-start gap-10 lg:grid-cols-[1.12fr_1fr] lg:gap-14">
          {/* Left: Matted Studio Gallery */}
          <div className="space-y-3.5">
            <div className="overflow-hidden rounded-2xl border-[1.5px] border-[var(--lp-ink)]/80 bg-[var(--lp-mat)]">
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activePhoto.id}
                    src={activePhoto.src}
                    alt={activePhoto.alt}
                    initial={{ opacity: 0.4 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0.4 }}
                    transition={{ duration: 0.2 }}
                    className="h-full w-full object-cover"
                  />
                </AnimatePresence>

                <span className="absolute left-3.5 top-3.5 rounded-full border border-[var(--lp-on-pop)] bg-[var(--lp-secondary-pop)] px-3 py-1 font-mono text-[11px] font-bold text-[var(--lp-on-pop)]">
                  {product.buyBox.conceptBadge}
                </span>

                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  aria-label="Enlarge product photo"
                  className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-full border-[1.5px] border-[var(--lp-ink)] bg-[var(--lp-canvas)] px-3 py-1.5 font-mono text-xs font-bold text-[var(--lp-ink)] transition hover:bg-[var(--lp-pop)] hover:text-[var(--lp-on-pop)] cursor-pointer"
                >
                  <Expand className="size-3.5" />
                  ZOOM
                </button>
              </div>

              <div className="flex flex-wrap items-baseline justify-between gap-2 border-t-[1.5px] border-[var(--lp-ink)]/60 bg-[var(--lp-mat)] px-5 py-3.5">
                <span className="font-display text-base font-semibold text-[var(--lp-ink)]">
                  {activePhoto.label}
                </span>
                <span className="font-mono text-xs text-[var(--lp-ink-muted)]">
                  {activePhoto.caption}
                </span>
              </div>
            </div>

            {/* Thumbnail Strip */}
            <div className="grid grid-cols-4 gap-2.5 sm:gap-3">
              {product.gallery.map((item, idx) => {
                const isSelected = idx === selectedIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedIdx(idx)}
                    aria-label={`View ${item.label}`}
                    aria-pressed={isSelected}
                    className={cn(
                      "overflow-hidden rounded-xl border-[1.5px] text-left transition cursor-pointer",
                      isSelected
                        ? "border-[var(--lp-on-pop)] bg-[var(--lp-pop)] text-[var(--lp-on-pop)] shadow-[3px_3px_0px_var(--lp-ink)]"
                        : "border-[var(--lp-ink)]/40 bg-[var(--lp-mat)] text-[var(--lp-ink)] opacity-85 hover:opacity-100",
                    )}
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden">
                      <img
                        src={item.src}
                        alt={item.shortLabel}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="px-2 py-2 text-center font-mono text-[11px] font-bold sm:text-xs">
                      {item.shortLabel}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Tactile Buy Box */}
          <div className="rounded-2xl border-[1.5px] border-[var(--lp-ink)]/70 bg-[var(--lp-mat)] p-6 sm:p-8 lg:sticky lg:top-24">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center rounded-full border border-[var(--lp-pop)]/40 bg-[var(--lp-stage)] px-3 py-1 font-mono text-[11px] font-bold text-[var(--lp-pop)]">
                {disclosure.badge}
              </span>
              <span className="font-mono text-xs font-bold text-[var(--lp-ink-muted)]">
                NO FAKE REVIEWS
              </span>
            </div>

            <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-[var(--lp-ink)] sm:text-4xl">
              {product.buyBox.titleRegular}{" "}
              <span className="italic font-normal text-[var(--lp-accent-serif)]">
                {product.buyBox.titleItalic}
              </span>
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-[var(--lp-ink-muted)] sm:text-base">
              {product.buyBox.description}
            </p>

            {/* Honest Price Row */}
            <div className="mt-5 flex flex-wrap items-baseline gap-3 border-y border-dashed border-[var(--lp-ink-muted)]/50 py-4">
              <span className="font-display text-4xl font-bold text-[var(--lp-ink)]">
                {selectedVariant.price}
              </span>
              <span className="font-mono text-xs font-bold uppercase text-[var(--lp-ink-muted)]">
                {selectedVariant.title} / {disclosure.priceContext}
              </span>
            </div>

            {/* Tactile Kit Selector */}
            <div className="mt-5">
              <span className="block font-mono text-xs font-bold uppercase tracking-wider text-[var(--lp-ink)]">
                Select option
              </span>
              <div className="mt-2.5 grid grid-cols-2 gap-3">
                {product.buyBox.variants.map((v, idx) => {
                  const isActive = v.id === selectedVariant.id;
                  return (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => onVariantChange(v.id)}
                      className={cn(
                        "rounded-xl border-[1.5px] p-3.5 text-left transition cursor-pointer",
                        isActive
                          ? "border-[var(--lp-ink)] bg-[var(--lp-canvas)] shadow-[3px_3px_0px_var(--lp-ink)]"
                          : "border-[var(--lp-ink)]/35 bg-[var(--lp-canvas)]/60 hover:border-[var(--lp-ink)]",
                      )}
                    >
                      <span
                        className={cn(
                          "inline-block rounded-full border px-2 py-0.5 font-mono text-[10px] font-bold",
                          idx === 0
                            ? "border-[var(--lp-on-pop)] bg-[var(--lp-pop)] text-[var(--lp-on-pop)]"
                            : "border-[var(--lp-ink)]/35 bg-[var(--lp-mat)] text-[var(--lp-ink-muted)]",
                        )}
                      >
                        {v.badge}
                      </span>
                      <span className="mt-2 block font-display text-base font-bold text-[var(--lp-ink)]">
                        {v.title}
                      </span>
                      <span className="mt-0.5 block font-mono text-xs text-[var(--lp-ink-muted)]">
                        {v.subtitle}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Key Truth Bullets */}
            <ul className="mt-5 space-y-2">
              {product.buyBox.bullets.map((line) => (
                <li
                  key={line}
                  className="flex items-start gap-2.5 text-sm font-medium text-[var(--lp-ink)]"
                >
                  <span className="mt-0.5 inline-flex size-4 shrink-0 items-center justify-center rounded-full bg-[var(--lp-stage)] text-[var(--lp-pop)]">
                    <Check className="size-2.5 stroke-[3]" />
                  </span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>

            {/* High-Contrast Pill CTA */}
            <div className="mt-6">
              <button
                type="button"
                onClick={onPrimaryCta}
                className="btn-graza flex min-h-[56px] w-full items-center justify-between rounded-full bg-[var(--lp-pop)] px-6 py-3.5 text-base font-bold text-[var(--lp-on-pop)] cursor-pointer"
              >
                <span>{ctaText}</span>
                <span className="inline-flex size-8 items-center justify-center rounded-full bg-[var(--lp-on-pop)] text-[var(--lp-pop)]">
                  <ArrowRight className="size-4" />
                </span>
              </button>
            </div>

            {/* Dashed FTC / Shipping Disclosure Box */}
            <div className="mt-4 rounded-xl border border-dashed border-[var(--lp-ink)]/70 bg-[var(--lp-canvas)] p-3.5 text-xs leading-relaxed text-[var(--lp-ink-muted)]">
              <div className="flex items-center gap-1.5 font-mono font-bold text-[var(--lp-ink)]">
                <ShieldCheck className="size-4 text-[var(--lp-ink)]" />
                <span>{disclosure.title}</span>
              </div>
              <p className="mt-1">{disclosureBody}</p>
            </div>

            {/* 3 Dashed-Divider Accordions */}
            <div className="mt-5 border-t border-dashed border-[var(--lp-ink-muted)]/50">
              {product.buyBox.accordions.map((item) => {
                const isOpen = openAcc === item.id;
                return (
                  <div
                    key={item.id}
                    className="border-b border-dashed border-[var(--lp-ink-muted)]/50"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenAcc(isOpen ? null : item.id)}
                      className="flex min-h-[48px] w-full items-center justify-between gap-4 py-3 text-left text-sm font-bold text-[var(--lp-ink)] cursor-pointer"
                    >
                      <span>{item.title}</span>
                      <Plus
                        className={cn(
                          "size-4 shrink-0 text-[var(--lp-ink)] transition-transform duration-200",
                          isOpen && "rotate-45",
                        )}
                      />
                    </button>
                    {isOpen ? (
                      <p className="pb-4 text-sm leading-relaxed text-[var(--lp-ink-muted)]">
                        {item.body}
                      </p>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Zoomed product photograph"
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] max-w-4xl overflow-hidden rounded-2xl border-2 border-[var(--lp-pop)] bg-[var(--lp-canvas)]"
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close zoomed view"
              className="absolute right-3 top-3 z-10 inline-flex size-10 items-center justify-center rounded-full border border-[var(--lp-on-pop)] bg-[var(--lp-pop)] text-[var(--lp-on-pop)] cursor-pointer"
            >
              <X className="size-4" />
            </button>
            <img
              src={activePhoto.src}
              alt={activePhoto.alt}
              className="max-h-[80vh] w-auto object-contain"
            />
            <div className="border-t border-[var(--lp-ink)]/50 bg-[var(--lp-mat)] px-5 py-3 font-mono text-xs font-bold text-[var(--lp-ink)]">
              {activePhoto.label} — {activePhoto.caption}
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
