import * as React from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, Check, Droplets, Flame, PackageCheck, Plus, ShieldCheck, X } from "lucide-react";
import { FeaturedProductHero } from "@/components/21st/FeaturedProductHero";
import { BeforeAfterCard } from "@/components/21st/BeforeAfterCard";
import { PRODUCT_MAP, PRODUCTS, THEME_PRESETS, getInitialProduct } from "@/products";
import {
  buildShopifyCheckoutUrl,
  dispatchAnalyticsEvent,
  readUtmParams,
  type TrackedEvent,
} from "@/lib/tracking";
import { cn } from "@/lib/utils";
import type { FulfillmentMode, ProductConfig, ThemePresetId } from "@/types/product";

function getInitialTheme(fallback: ThemePresetId): ThemePresetId {
  if (typeof window !== "undefined") {
    const t = new URLSearchParams(window.location.search).get("theme") as ThemePresetId | null;
    if (t && THEME_PRESETS[t]) return t;
  }
  return fallback;
}

const CARE_ICONS = {
  droplets: Droplets,
  package: PackageCheck,
  shield: ShieldCheck,
  flame: Flame,
} as const;

export function App() {
  const initialProduct = React.useMemo(() => getInitialProduct(), []);
  const [productSlug, setProductSlug] = React.useState<string>(initialProduct.slug);
  const product: ProductConfig = PRODUCT_MAP[productSlug] ?? PRODUCTS[0];

  const [themeId, setThemeId] = React.useState<ThemePresetId>(() =>
    getInitialTheme(initialProduct.defaultTheme),
  );
  const [mode, setMode] = React.useState<FulfillmentMode>(initialProduct.defaultMode);
  const [variantId, setVariantId] = React.useState<string>(
    initialProduct.buyBox.variants[0]?.id ?? "",
  );
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [openFaq, setOpenFaq] = React.useState<number | null>(0);

  const [buyerName, setBuyerName] = React.useState("");
  const [buyerEmail, setBuyerEmail] = React.useState("");
  const [demoNotice, setDemoNotice] = React.useState<string | null>(null);

  const utm = React.useMemo(() => readUtmParams(), []);
  const [events, setEvents] = React.useState<TrackedEvent[]>([]);

  const logEvent = React.useCallback(
    (name: string, payload: Record<string, unknown>) => {
      const ev = dispatchAnalyticsEvent(name, { product: product.slug, ...utm, ...payload });
      setEvents((prev) => [ev, ...prev].slice(0, 12));
    },
    [product.slug, utm],
  );

  React.useEffect(() => {
    document.title = product.pageTitle;
    logEvent("ViewContent", { theme: themeId, mode });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [product.slug, product.pageTitle]);

  const theme = THEME_PRESETS[themeId];
  const selectedVariant =
    product.buyBox.variants.find((v) => v.id === variantId) ?? product.buyBox.variants[0];
  const disclosure = product.buyBox.disclosures[mode];

  const heroCtaLabel = disclosure.ctaLabel
    .replace("{SET}", selectedVariant.title)
    .replace("{PRICE}", selectedVariant.price);

  const handleProductSwitch = (slug: string) => {
    const next = PRODUCT_MAP[slug];
    if (!next) return;
    setProductSlug(slug);
    setThemeId(next.defaultTheme);
    setMode(next.defaultMode);
    setVariantId(next.buyBox.variants[0]?.id ?? "");
    setOpenFaq(0);
    setDrawerOpen(false);
    logEvent("SwitchProduct", { nextSlug: slug, nextTheme: next.defaultTheme });
  };

  const handlePrimaryCta = () => {
    logEvent("OpenCheckout", { mode, variantId: selectedVariant.id, price: selectedVariant.price });
    const checkoutUrl = buildShopifyCheckoutUrl(product, selectedVariant.id, utm);
    if (checkoutUrl && mode === "direct") {
      window.location.href = checkoutUrl;
      return;
    }
    setDemoNotice(null);
    setDrawerOpen(true);
  };

  const handleDemoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    logEvent("DemoSubmit", { mode, variantId: selectedVariant.id });
    setDemoNotice(
      `Local demo saved (${product.slug} · ${mode}): ${buyerName.trim()} (${buyerEmail.trim()}), ${selectedVariant.title} (${selectedVariant.price}). UTM=${utm.utm_source ?? "direct"}/${utm.utm_content ?? "none"}. No card collected.`,
    );
  };

  const themeVars = {
    "--lp-canvas": theme.canvas,
    "--lp-mat": theme.mat,
    "--lp-stage": theme.stage,
    "--lp-stage-deep": theme.stageDeep,
    "--lp-stage-card": theme.stageCard,
    "--lp-ink": theme.ink,
    "--lp-ink-muted": theme.inkMuted,
    "--lp-on-stage": theme.onStage,
    "--lp-on-stage-muted": theme.onStageMuted,
    "--lp-pop": theme.pop,
    "--lp-on-pop": theme.onPop,
    "--lp-secondary-pop": theme.secondaryPop,
    "--lp-alert": theme.alert,
    "--lp-accent-serif": theme.accentSerif,
  } as React.CSSProperties;

  return (
    <div style={themeVars} className="min-h-screen bg-[var(--lp-canvas)] text-[var(--lp-ink)]">
      {/* Slim Internal Engine Toolbar (Product + Theme + Mode + UTM Counter) */}
      <div
        role="region"
        aria-label="Hermes Landing Page Engine Controls"
        className="border-b border-white/15 bg-[#111310] px-4 py-2 text-[#F5E9DC] sm:px-6"
      >
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2.5">
          {/* Product & UTM telemetry pill */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[10.5px] font-bold tracking-wider text-[#C6D927]">
              HERMES LP ENGINE
            </span>
            <div className="inline-flex rounded-md border border-white/15 bg-[#1B1F19] p-0.5">
              {PRODUCTS.map((p) => (
                <button
                  key={p.slug}
                  type="button"
                  data-product-switch={p.slug}
                  onClick={() => handleProductSwitch(p.slug)}
                  className={cn(
                    "rounded px-2.5 py-1 font-mono text-[11px] font-bold transition cursor-pointer",
                    product.slug === p.slug
                      ? "bg-[#F5E9DC] text-[#111310]"
                      : "text-[#D7D4CC] hover:text-white",
                  )}
                >
                  {p.shortName}
                </button>
              ))}
            </div>

            <span className="rounded border border-white/15 bg-[#1B1F19] px-2 py-1 font-mono text-[10.5px] text-[#D7D4CC]">
              UTM: {utm.utm_source ?? "direct"}/{utm.utm_content ?? "none"} · Events: {events.length}
            </span>
          </div>

          {/* Theme Preset & Fulfillment Mode Switchers */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-md border border-white/15 bg-[#1B1F19] p-0.5">
              {(Object.keys(THEME_PRESETS) as ThemePresetId[]).map((tId) => (
                <button
                  key={tId}
                  type="button"
                  data-theme-switch={tId}
                  onClick={() => {
                    setThemeId(tId);
                    logEvent("SwitchTheme", { theme: tId });
                  }}
                  className={cn(
                    "rounded px-2.5 py-1 font-mono text-[11px] font-bold transition cursor-pointer",
                    themeId === tId
                      ? "bg-[#F2C94C] text-[#111310]"
                      : "text-[#D7D4CC] hover:text-white",
                  )}
                >
                  {THEME_PRESETS[tId].label}
                </button>
              ))}
            </div>

            <div className="inline-flex rounded-md border border-white/15 bg-[#1B1F19] p-0.5">
              {(
                [
                  ["preorder", "Mode A: Pre-Order $0"],
                  ["waitlist", "Mode B: Waitlist"],
                  ["direct", "Mode C: Direct ship"],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  data-mode={key}
                  onClick={() => setMode(key)}
                  className={cn(
                    "rounded px-2.5 py-1 font-mono text-[11px] font-bold transition cursor-pointer",
                    mode === key
                      ? "bg-[#C6D927] text-[#111310]"
                      : "text-[#D7D4CC] hover:text-white",
                  )}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Translucent Navbar */}
      <header className="sticky top-0 z-40 border-b border-dashed border-[var(--lp-ink-muted)]/45 bg-[var(--lp-canvas)]/92 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <a
            href="#top"
            className="font-display text-2xl font-bold tracking-tight text-[var(--lp-ink)]"
          >
            {product.brandMark}
            <span className="text-[var(--lp-alert)]">*</span>
          </a>

          <nav className="hidden items-center gap-7 font-mono text-xs font-bold uppercase tracking-wider text-[var(--lp-ink-muted)] md:flex">
            <a href="#the-set" className="hover:text-[var(--lp-ink)]">
              The Set
            </a>
            <a href="#oil-finish" className="hover:text-[var(--lp-ink)]">
              Comparison
            </a>
            {mode !== "direct" ? (
              <a href="#ftcSection" className="hover:text-[var(--lp-ink)]">
                FTC Rule
              </a>
            ) : null}
            <a href="#faq" className="hover:text-[var(--lp-ink)]">
              FAQ
            </a>
          </nav>

          <button
            type="button"
            onClick={handlePrimaryCta}
            className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[var(--lp-pop)]/60 bg-[var(--lp-stage)] py-1.5 pl-4 pr-1.5 font-mono text-xs font-bold text-[var(--lp-on-stage)] transition hover:opacity-90 cursor-pointer"
          >
            <span>{selectedVariant.price}</span>
            <span className="inline-flex size-7 items-center justify-center rounded-full bg-[var(--lp-pop)] text-[var(--lp-on-pop)]">
              <ArrowRight className="size-3.5" />
            </span>
          </button>
        </div>
      </header>

      <main id="top">
        {/* SECTION 1: Full-Bleed Dark Stage Hero */}
        <section className="bg-[var(--lp-stage)] text-[var(--lp-on-stage)]">
          <div className="mx-auto max-w-7xl px-4 pb-14 pt-10 sm:px-6 md:pb-20 md:pt-14 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_0.92fr]">
              {/* Left Copy Column */}
              <div>
                <span className="inline-flex items-center gap-2 rounded-full border border-[var(--lp-pop)]/50 bg-[var(--lp-stage-deep)] px-3.5 py-1.5 font-mono text-[11px] font-bold tracking-wider text-[var(--lp-pop)]">
                  <span>*</span>
                  <span>{product.hero.badge}</span>
                </span>

                <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-[var(--lp-on-stage)] sm:text-5xl lg:text-[62px] lg:leading-[1.02]">
                  {product.hero.headlinePrefix}{" "}
                  <span className="font-display italic font-medium text-[var(--lp-pop)]">
                    {product.hero.headlineItalic}
                  </span>{" "}
                  {product.hero.headlineSuffix}
                </h1>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--lp-on-stage-muted)] sm:text-lg">
                  {product.hero.subcopy}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={handlePrimaryCta}
                    className="btn-graza-on-stage inline-flex min-h-[54px] items-center gap-3 rounded-full bg-[var(--lp-pop)] px-6 py-3 text-base font-bold text-[var(--lp-on-pop)] cursor-pointer"
                  >
                    <span>{heroCtaLabel}</span>
                    <span className="inline-flex size-7 items-center justify-center rounded-full bg-[var(--lp-on-pop)] text-[var(--lp-pop)]">
                      <ArrowRight className="size-4" />
                    </span>
                  </button>

                  <a
                    href="#pieces-grid"
                    className="inline-flex min-h-[54px] items-center gap-2 rounded-full border border-[var(--lp-on-stage)]/35 px-5 py-3 font-mono text-xs font-bold uppercase tracking-wider text-[var(--lp-on-stage)] transition hover:border-[var(--lp-pop)] hover:text-[var(--lp-pop)]"
                  >
                    <span>{product.hero.secondaryCta}</span>
                    <ArrowDown className="size-3.5" />
                  </a>
                </div>

                {/* Dashed Utility Strip */}
                <div className="mt-10 grid grid-cols-3 gap-4 border-t border-dashed border-[var(--lp-on-stage)]/25 pt-5 font-mono text-[11px] text-[var(--lp-on-stage-muted)] sm:text-xs">
                  {product.hero.stats.map((st) => (
                    <div key={st.label}>
                      <span className="block font-bold text-[var(--lp-pop)]">{st.label}</span>
                      <span>{st.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Layered Editorial Stack (fixed zero overlap on bottom caption strip) */}
              <div className="relative mx-auto w-full max-w-lg pb-8 lg:pb-0">
                <div
                  style={{ boxShadow: "10px 10px 0px var(--lp-pop)" }}
                  className="relative overflow-hidden rounded-3xl border-2 border-[var(--lp-pop)] bg-[var(--lp-mat)]"
                >
                  <img
                    src={product.hero.mainImage}
                    alt={product.hero.mainImageAlt}
                    className="aspect-square w-full object-cover"
                  />
                  {/* Right-padded sm:pl-56 ensures tilted inset card never overlaps caption */}
                  <div className="flex items-center justify-between gap-2 border-t-2 border-[var(--lp-on-pop)] bg-[var(--lp-canvas)] px-5 py-3 sm:justify-end sm:gap-3 sm:pl-56">
                    <span className="font-display text-sm font-bold text-[var(--lp-ink)] sm:text-base">
                      {product.hero.mainCardCaption}
                    </span>
                    <span className="shrink-0 rounded-full border border-[var(--lp-on-pop)] bg-[var(--lp-pop)] px-3 py-0.5 font-mono text-xs font-bold text-[var(--lp-on-pop)]">
                      {selectedVariant.price}
                    </span>
                  </div>
                </div>

                {/* Layered Tilted Macro Card */}
                <div className="mt-4 w-52 rotate-[-2deg] overflow-hidden rounded-2xl border-2 border-[var(--lp-on-pop)] bg-[var(--lp-canvas)] shadow-[6px_6px_0px_var(--lp-stage-deep)] sm:absolute sm:-bottom-5 sm:-left-5 sm:mt-0">
                  <img
                    src={product.hero.insetImage}
                    alt={product.hero.insetImageAlt}
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <div className="border-t border-[var(--lp-ink)]/60 px-3 py-2 font-mono text-[10.5px] font-bold text-[var(--lp-ink)]">
                    {product.hero.insetLabel}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: Pop-Color Infinite Marquee Strip */}
        <div className="overflow-hidden border-y-2 border-[var(--lp-on-pop)] bg-[var(--lp-pop)] py-3 text-[var(--lp-on-pop)]">
          <div className="animate-marquee font-mono text-xs font-bold tracking-wider sm:text-sm">
            {[0, 1].map((loop) => (
              <div key={loop} className="flex shrink-0 items-center gap-6 pr-6">
                {product.marquee.map((txt) => (
                  <span key={`${loop}-${txt}`} className="inline-flex items-center gap-6">
                    <span>{txt}</span>
                    <span className="text-base">*</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* SECTION 3: Shoppable Buy Box (21st.dev id: 29291) */}
        <FeaturedProductHero
          product={product}
          mode={mode}
          variantId={selectedVariant.id}
          onVariantChange={(v) => {
            setVariantId(v);
            logEvent("SelectVariant", { variantId: v });
          }}
          onPrimaryCta={handlePrimaryCta}
        />

        {/* SECTION 4: Giant Wordmark + 4 Feature Cards */}
        <section
          id="pieces-grid"
          className="border-b border-dashed border-[var(--lp-ink-muted)]/45 bg-[var(--lp-canvas)] py-16 md:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="overflow-hidden border-b border-dashed border-[var(--lp-ink-muted)]/45 pb-8">
              <div className="font-display text-5xl font-bold tracking-tighter text-[var(--lp-ink)] sm:text-7xl lg:text-[92px] lg:leading-none">
                {product.showcaseSection.wordmarkLead}{" "}
                <span className="italic font-medium text-[var(--lp-accent-serif)]">
                  {product.showcaseSection.wordmarkAccent}
                </span>
              </div>
              <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
                <p className="max-w-xl text-lg font-medium text-[var(--lp-ink-muted)]">
                  {product.showcaseSection.subhead}
                </p>
                <span className="font-mono text-xs font-bold text-[var(--lp-ink)]">
                  {product.showcaseSection.countLabel}
                </span>
              </div>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {product.showcaseSection.cards.map((card, idx) => (
                <article
                  key={card.num}
                  className="flex flex-col justify-between rounded-2xl border-[1.5px] border-[var(--lp-ink)]/70 bg-[var(--lp-mat)] p-5 transition hover:-translate-y-0.5 hover:shadow-[5px_5px_0px_var(--lp-ink)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={cn(
                          "rounded-full border border-[var(--lp-on-pop)] px-3 py-0.5 font-mono text-[10.5px] font-bold text-[var(--lp-on-pop)]",
                          idx % 2 === 0
                            ? "bg-[var(--lp-pop)]"
                            : "bg-[var(--lp-secondary-pop)]",
                        )}
                      >
                        {card.tag}
                      </span>
                      <span className="font-mono text-xs font-bold text-[var(--lp-ink-muted)]">
                        {card.num}
                      </span>
                    </div>

                    <div className="mt-4 overflow-hidden rounded-xl border border-[var(--lp-ink)]/45 bg-[var(--lp-canvas)]">
                      <img
                        src={card.image}
                        alt={card.name}
                        className="aspect-[4/3] w-full object-cover"
                      />
                    </div>

                    <h3 className="mt-4 font-display text-xl font-bold text-[var(--lp-ink)] underline decoration-[var(--lp-pop)] decoration-2 underline-offset-4">
                      {card.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--lp-ink-muted)]">
                      {card.role}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-dashed border-[var(--lp-ink-muted)]/45 pt-3 font-mono text-[11px] font-bold text-[var(--lp-ink-muted)]">
                    {card.spec}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5: Deep Stage Showcase with 21st.dev BeforeAfterCard (id: 31523) */}
        <section
          id="oil-finish"
          className="bg-[var(--lp-stage)] py-16 text-[var(--lp-on-stage)] md:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid items-center gap-12 lg:grid-cols-[1.08fr_1fr]">
              <BeforeAfterCard
                key={product.slug}
                beforeSrc={product.comparisonSection.beforeSrc}
                afterSrc={product.comparisonSection.afterSrc}
                beforeAlt={product.comparisonSection.beforeAlt}
                afterAlt={product.comparisonSection.afterAlt}
                beforeLabel={product.comparisonSection.beforeLabel}
                afterLabel={product.comparisonSection.afterLabel}
                defaultPosition={52}
                caption={product.comparisonSection.sliderCaption}
              />

              <div>
                <span className="font-mono text-xs font-bold tracking-wider text-[var(--lp-pop)]">
                  {product.comparisonSection.eyebrow}
                </span>
                <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[var(--lp-on-stage)] sm:text-4xl">
                  {product.comparisonSection.headlinePrefix}{" "}
                  <span className="italic font-normal text-[var(--lp-pop)]">
                    {product.comparisonSection.headlineItalic}
                  </span>{" "}
                  {product.comparisonSection.headlineSuffix}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[var(--lp-on-stage-muted)]">
                  {product.comparisonSection.body}
                </p>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-[var(--lp-alert)]/60 bg-[var(--lp-stage-deep)] p-5">
                    <h3 className="flex items-center gap-2 font-mono text-xs font-bold uppercase text-[var(--lp-secondary-pop)]">
                      <Flame className="size-4 text-[var(--lp-alert)]" />
                      <span>{product.comparisonSection.leftTitle}</span>
                    </h3>
                    <ul className="mt-3 space-y-2 text-sm text-[var(--lp-on-stage-muted)]">
                      {product.comparisonSection.leftBullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-[var(--lp-pop)]/60 bg-[var(--lp-stage-card)] p-5">
                    <h3 className="flex items-center gap-2 font-mono text-xs font-bold uppercase text-[var(--lp-pop)]">
                      <Check className="size-4 text-[var(--lp-pop)]" />
                      <span>{product.comparisonSection.rightTitle}</span>
                    </h3>
                    <ul className="mt-3 space-y-2 text-sm text-[var(--lp-on-stage)]">
                      {product.comparisonSection.rightBullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 6: FTC 30-Day Rule & Batch 1 Timeline (Hidden in Direct mode) */}
        {mode !== "direct" ? (
          <motion.section
            id="ftcSection"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35 }}
            className="border-b border-dashed border-[var(--lp-ink-muted)]/45 bg-[var(--lp-mat)] py-16 md:py-24"
          >
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="grid gap-6 md:grid-cols-2 md:items-end">
                <div>
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--lp-accent-serif)]">
                    {product.ftcTimeline.eyebrow}
                  </span>
                  <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[var(--lp-ink)] sm:text-4xl">
                    {product.ftcTimeline.headlinePrefix}{" "}
                    <span className="italic font-normal">{product.ftcTimeline.headlineItalic}</span>
                  </h2>
                </div>
                <p className="text-base text-[var(--lp-ink-muted)]">
                  {mode === "preorder"
                    ? product.ftcTimeline.subPreorder
                    : product.ftcTimeline.subWaitlist}
                </p>
              </div>

              <div className="mt-10 grid gap-6 md:grid-cols-3">
                {product.ftcTimeline.steps.map((step) => (
                  <div
                    key={step.num}
                    className="rounded-2xl border-[1.5px] border-[var(--lp-ink)]/70 bg-[var(--lp-canvas)] p-6"
                  >
                    <span className="inline-flex size-10 items-center justify-center rounded-full border-[1.5px] border-[var(--lp-on-pop)] bg-[var(--lp-pop)] font-mono text-sm font-bold text-[var(--lp-on-pop)]">
                      {step.num}
                    </span>
                    <h3 className="mt-4 font-display text-xl font-bold text-[var(--lp-ink)]">
                      {mode === "waitlist" && step.titleWaitlist
                        ? step.titleWaitlist
                        : step.titlePreorder}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--lp-ink-muted)]">
                      {mode === "waitlist" && step.bodyWaitlist
                        ? step.bodyWaitlist
                        : step.bodyPreorder}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.section>
        ) : null}

        {/* SECTION 7: Care Grid & 5-Question FAQ */}
        <section className="bg-[var(--lp-canvas)] py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[var(--lp-ink)] sm:text-4xl">
                {product.careSection.headline}
              </h2>
              <span className="font-mono text-xs font-bold text-[var(--lp-accent-serif)]">
                {product.careSection.tag}
              </span>
            </div>

            <div className="mt-8 grid border-y border-dashed border-[var(--lp-ink-muted)]/50 sm:grid-cols-2 lg:grid-cols-4">
              {product.careSection.items.map((c, idx) => {
                const Icon = CARE_ICONS[c.icon];
                return (
                  <div
                    key={c.title}
                    className={cn(
                      "space-y-2 py-7 sm:px-6",
                      idx > 0 &&
                        "border-t border-dashed border-[var(--lp-ink-muted)]/40 sm:border-t-0 lg:border-l",
                    )}
                  >
                    <span className="inline-flex size-9 items-center justify-center rounded-full border border-[var(--lp-on-pop)] bg-[var(--lp-pop)] text-[var(--lp-on-pop)]">
                      <Icon className="size-4" />
                    </span>
                    <h3 className="pt-1 font-display text-lg font-bold text-[var(--lp-ink)]">
                      {c.title}
                    </h3>
                    <p className="text-sm text-[var(--lp-ink-muted)]">{c.desc}</p>
                  </div>
                );
              })}
            </div>

            <div id="faq" className="mt-16 max-w-3xl">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-[var(--lp-accent-serif)]">
                STRAIGHT ANSWERS
              </span>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[var(--lp-ink)]">
                Frequently asked questions
              </h2>

              <div className="mt-6 border-t border-dashed border-[var(--lp-ink-muted)]/50">
                {product.faqs.map((item, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={item.q}
                      className="border-b border-dashed border-[var(--lp-ink-muted)]/50"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="flex min-h-[54px] w-full items-center justify-between gap-4 py-4 text-left text-base font-bold text-[var(--lp-ink)] cursor-pointer"
                      >
                        <span>{item.q}</span>
                        <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full border border-[var(--lp-ink)]/60 bg-[var(--lp-mat)]">
                          <Plus
                            className={cn(
                              "size-4 text-[var(--lp-ink)] transition-transform duration-200",
                              isOpen && "rotate-45",
                            )}
                          />
                        </span>
                      </button>
                      {isOpen ? (
                        <p className="pb-5 text-sm leading-relaxed text-[var(--lp-ink-muted)]">
                          {item.a}
                        </p>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t-2 border-[var(--lp-pop)]/40 bg-[var(--lp-stage)] px-4 py-10 pb-28 text-xs text-[var(--lp-on-stage-muted)] sm:px-6 md:pb-12 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4">
          <span className="font-display text-lg font-bold text-[var(--lp-on-stage)]">
            {product.brandMark}
            <span className="text-[var(--lp-pop)]">*</span> {product.brandSub}
          </span>
          <span className="font-mono">
            HERMES LP ENGINE · ZERO FAKE REVIEWS · ZERO FAKE TIMERS · FTC 30-DAY TRANSPARENT
          </span>
        </div>
      </footer>

      {/* Mobile Sticky Bottom Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-between gap-3 border-t-2 border-[var(--lp-pop)] bg-[var(--lp-stage)] px-4 py-3 text-[var(--lp-on-stage)] md:hidden">
        <div className="min-w-0">
          <div className="font-display text-lg font-bold text-[var(--lp-on-stage)]">
            {selectedVariant.price}
          </div>
          <div className="truncate font-mono text-[11px] text-[var(--lp-pop)]">
            {selectedVariant.title} · {disclosure.mobileSub}
          </div>
        </div>
        <button
          type="button"
          onClick={handlePrimaryCta}
          className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border-2 border-[var(--lp-on-pop)] bg-[var(--lp-pop)] px-5 py-2 text-sm font-bold text-[var(--lp-on-pop)] cursor-pointer"
        >
          <span>{disclosure.mobileCta}</span>
          <ArrowRight className="size-3.5" />
        </button>
      </div>

      {/* Slide-Over Demo Drawer */}
      {drawerOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawerHeading"
          onClick={() => setDrawerOpen(false)}
          className="fixed inset-0 z-50 flex items-end justify-end bg-black/65 backdrop-blur-xs md:items-stretch"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[88vh] w-full flex-col gap-4 overflow-y-auto rounded-t-3xl border-t-2 border-[var(--lp-pop)] bg-[var(--lp-canvas)] p-6 md:max-h-none md:max-w-md md:rounded-none md:border-l-2 md:border-t-0"
          >
            <div className="flex items-center justify-between border-b border-dashed border-[var(--lp-ink-muted)]/50 pb-4">
              <h3 id="drawerHeading" className="font-display text-2xl font-bold text-[var(--lp-ink)]">
                {mode === "preorder"
                  ? "Reserve Batch 1 ($0 today)"
                  : mode === "waitlist"
                    ? "Join Batch 1 waitlist"
                    : "Direct order preview"}
              </h3>
              <button
                type="button"
                aria-label="Close drawer"
                onClick={() => setDrawerOpen(false)}
                className="inline-flex size-10 items-center justify-center rounded-full border border-[var(--lp-ink)]/60 bg-[var(--lp-mat)] text-[var(--lp-ink)] cursor-pointer"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="rounded-xl border border-[var(--lp-on-pop)] bg-[var(--lp-secondary-pop)] px-3.5 py-2.5 font-mono text-xs font-bold text-[var(--lp-on-pop)]">
              Demo preview — no card collected and no data submitted externally
            </div>

            <form onSubmit={handleDemoSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="demoName"
                  className="block font-mono text-xs font-bold uppercase text-[var(--lp-ink)]"
                >
                  Full name
                </label>
                <input
                  id="demoName"
                  type="text"
                  required
                  value={buyerName}
                  onChange={(e) => setBuyerName(e.target.value)}
                  placeholder="Jane Doe"
                  className="mt-1.5 min-h-[46px] w-full rounded-xl border-[1.5px] border-[var(--lp-ink)]/70 bg-white px-3.5 py-2.5 text-sm text-[#161614]"
                />
              </div>

              <div>
                <label
                  htmlFor="demoEmail"
                  className="block font-mono text-xs font-bold uppercase text-[var(--lp-ink)]"
                >
                  Email address
                </label>
                <input
                  id="demoEmail"
                  type="email"
                  required
                  value={buyerEmail}
                  onChange={(e) => setBuyerEmail(e.target.value)}
                  placeholder="redacted"
                  className="mt-1.5 min-h-[46px] w-full rounded-xl border-[1.5px] border-[var(--lp-ink)]/70 bg-white px-3.5 py-2.5 text-sm text-[#161614]"
                />
              </div>

              <div>
                <label
                  htmlFor="demoVariant"
                  className="block font-mono text-xs font-bold uppercase text-[var(--lp-ink)]"
                >
                  Option selection
                </label>
                <select
                  id="demoVariant"
                  value={selectedVariant.id}
                  onChange={(e) => setVariantId(e.target.value)}
                  className="mt-1.5 min-h-[46px] w-full rounded-xl border-[1.5px] border-[var(--lp-ink)]/70 bg-white px-3.5 py-2.5 text-sm text-[#161614]"
                >
                  {product.buyBox.variants.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.title} ({v.price})
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="btn-graza flex min-h-[50px] w-full items-center justify-center rounded-full bg-[var(--lp-pop)] px-5 py-3 text-sm font-bold text-[var(--lp-on-pop)] cursor-pointer"
              >
                {mode === "preorder"
                  ? "Confirm demo reservation"
                  : mode === "waitlist"
                    ? "Save demo waitlist spot"
                    : "Simulate direct order"}
              </button>
            </form>

            {demoNotice ? (
              <div className="rounded-xl border border-dashed border-[var(--lp-ink)]/70 bg-[var(--lp-mat)] p-3.5 font-mono text-xs font-bold text-[var(--lp-ink)]">
                {demoNotice}
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}

export default App;
