import "server-only";
import { RAW, type RawProduct } from "./catalog";
import { applyOverride, isHidden } from "./overrides";
import { getOverridesCached } from "./overrides-store";

/**
 * The generated catalogue with the admin overrides applied and hidden products dropped —
 * pass the result into the catalog.ts list functions (products, query, newIn, getProduct, …)
 * so the public site reflects what the manager edited in /admin.
 */
export async function liveRaw(): Promise<RawProduct[]> {
  const ov = await getOverridesCached();
  return RAW.map((p) => applyOverride(p, ov)).filter((p) => !isHidden(p.slug, ov));
}
