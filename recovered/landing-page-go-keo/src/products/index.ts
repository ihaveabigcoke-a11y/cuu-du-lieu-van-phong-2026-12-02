import goKeoData from "@/products/go-keo.json";
import matNaData from "@/products/mat-na-ngu-3d.json";
import presetsData from "@/themes/presets.json";
import type { ProductConfig, ThemePresetId, ThemeTokens } from "@/types/product";

export const PRODUCTS: ProductConfig[] = [
  goKeoData as ProductConfig,
  matNaData as ProductConfig,
];

export const PRODUCT_MAP: Record<string, ProductConfig> = Object.fromEntries(
  PRODUCTS.map((p) => [p.slug, p]),
);

export const THEME_PRESETS: Record<ThemePresetId, ThemeTokens> = presetsData as Record<
  ThemePresetId,
  ThemeTokens
>;

export function getInitialProduct(): ProductConfig {
  if (typeof window !== "undefined") {
    const slug = new URLSearchParams(window.location.search).get("product");
    if (slug && PRODUCT_MAP[slug]) {
      return PRODUCT_MAP[slug];
    }
  }
  return PRODUCTS[0];
}
