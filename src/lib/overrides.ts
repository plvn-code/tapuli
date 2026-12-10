import type { RawProduct, RawColor } from "./catalog";
import bundled from "@/data/overrides.json";

/**
 * Admin overrides — a thin layer the /admin panel writes over the generated catalogue
 * (src/data/catalog.json, produced by scripts/build.py). Keeping edits separate means a
 * re-build of the catalogue never clobbers what the manager changed by hand.
 *
 * Only the fields that differ from the generated product are stored (a minimal diff), keyed
 * by product slug. Text fields are the Ukrainian (ru slot) value. `hidden` drops a product
 * from the whole site; `weight` lifts it earlier in every list.
 */

export interface ColorOverride {
  id: string;
  name: string;
}

export interface Override {
  price?: number | null;
  old?: number | null;
  isNew?: boolean;
  hidden?: boolean;
  weight?: number;
  name?: string;
  lead?: string;
  sizes?: string[];
  details?: string[];
  colors?: ColorOverride[];
}

export type Overrides = Record<string, Override>;

export const OVERRIDES = bundled as Overrides;

/** Replace the ru slot of a T2 text, keeping any other language slot intact. */
const setRu = <T extends { ru: string }>(t: T, ru: string): T => ({ ...t, ru });

/** Apply a product's override onto its generated raw product. Pure — returns a new object. */
export function applyOverride(p: RawProduct, overrides: Overrides = OVERRIDES): RawProduct {
  const o = overrides[p.slug];
  if (!o) return p;
  return {
    ...p,
    price: o.price !== undefined ? o.price : p.price,
    old: o.old !== undefined ? o.old : p.old,
    isNew: o.isNew ?? p.isNew,
    weight: o.weight ?? p.weight ?? 0,
    name: o.name ? setRu(p.name, o.name) : p.name,
    lead: o.lead ? setRu(p.lead, o.lead) : p.lead,
    sizes: o.sizes ?? p.sizes,
    details: o.details ? o.details.map((ru) => ({ ru })) : p.details,
    colors: mergeColors(p.colors, o.colors),
  };
}

/** Rename colours in place (by position), keeping each colour's hex and photos. */
function mergeColors(base: RawColor[], ov?: ColorOverride[]): RawColor[] {
  if (!ov) return base;
  return base.map((c, i) => (ov[i]?.name ? { ...c, name: setRu(c.name, ov[i].name) } : c));
}

export const isHidden = (slug: string, overrides: Overrides = OVERRIDES): boolean => Boolean(overrides[slug]?.hidden);
