export type ThemePresetId = "graza-olive" | "caraway-warm" | "hexclad-dark";
export type FulfillmentMode = "preorder" | "waitlist" | "direct";

export interface ThemeTokens {
  id: ThemePresetId;
  label: string;
  canvas: string;
  mat: string;
  stage: string;
  stageDeep: string;
  stageCard: string;
  ink: string;
  inkMuted: string;
  onStage: string;
  onStageMuted: string;
  pop: string;
  onPop: string;
  secondaryPop: string;
  alert: string;
  accentSerif: string;
}

export interface ProductGalleryItem {
  id: string;
  src: string;
  alt: string;
  shortLabel: string;
  label: string;
  caption: string;
}

export interface ProductVariant {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  price: string;
  shopifyVariantId?: string | null;
}

export interface ProductFeatureCard {
  num: string;
  tag: string;
  name: string;
  image: string;
  role: string;
  spec: string;
}

export interface ProductConfig {
  slug: string;
  shortName: string;
  brandMark: string;
  brandSub: string;
  pageTitle: string;
  defaultTheme: ThemePresetId;
  defaultMode: FulfillmentMode;
  shopifyStoreDomain?: string | null;
  hero: {
    badge: string;
    headlinePrefix: string;
    headlineItalic: string;
    headlineSuffix: string;
    subcopy: string;
    secondaryCta: string;
    stats: Array<{ label: string; value: string }>;
    mainImage: string;
    mainImageAlt: string;
    mainCardCaption: string;
    insetImage: string;
    insetImageAlt: string;
    insetLabel: string;
  };
  marquee: string[];
  buyBox: {
    conceptBadge: string;
    titleRegular: string;
    titleItalic: string;
    description: string;
    bullets: string[];
    accordions: Array<{ id: string; title: string; body: string }>;
    variants: ProductVariant[];
    disclosures: Record<
      FulfillmentMode,
      {
        badge: string;
        priceContext: string;
        ctaLabel: string;
        mobileCta: string;
        mobileSub: string;
        title: string;
        body: string;
      }
    >;
  };
  gallery: ProductGalleryItem[];
  showcaseSection: {
    wordmarkLead: string;
    wordmarkAccent: string;
    subhead: string;
    countLabel: string;
    cards: ProductFeatureCard[];
  };
  comparisonSection: {
    beforeSrc: string;
    afterSrc: string;
    beforeAlt: string;
    afterAlt: string;
    beforeLabel: string;
    afterLabel: string;
    sliderCaption: string;
    eyebrow: string;
    headlinePrefix: string;
    headlineItalic: string;
    headlineSuffix: string;
    body: string;
    leftTitle: string;
    leftBullets: string[];
    rightTitle: string;
    rightBullets: string[];
  };
  ftcTimeline: {
    eyebrow: string;
    headlinePrefix: string;
    headlineItalic: string;
    subPreorder: string;
    subWaitlist: string;
    steps: Array<{
      num: string;
      titlePreorder: string;
      titleWaitlist?: string;
      bodyPreorder: string;
      bodyWaitlist?: string;
    }>;
  };
  careSection: {
    headline: string;
    tag: string;
    items: Array<{ icon: "droplets" | "package" | "shield" | "flame"; title: string; desc: string }>;
  };
  faqs: Array<{ q: string; a: string }>;
}
