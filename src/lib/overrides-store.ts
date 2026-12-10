import "server-only";
import fs from "node:fs";
import path from "node:path";
import { unstable_cache } from "next/cache";
import { put, list } from "@vercel/blob";
import { RAW } from "./catalog";
import { OVERRIDES, type ColorOverride, type Override, type Overrides } from "./overrides";

/**
 * Storage for the admin overrides.
 *
 * - Production (Vercel): Vercel Blob — writable from the live site, so the manager edits from any
 *   device and the change goes live (pages read the Blob through a tagged cache; saving revalidates it).
 * - Local dev (no BLOB_READ_WRITE_TOKEN): the file src/data/overrides.json, reflected on refresh.
 *
 * The bundled src/data/overrides.json is also what `lib/overrides` imports as the build-time base.
 */

export const OVERRIDES_TAG = "overrides";
const BLOB_PATH = "overrides.json";
const FILE = path.join(process.cwd(), "src", "data", "overrides.json");

const hasBlob = () => Boolean(process.env.BLOB_READ_WRITE_TOKEN);
/** Blob is always writable; otherwise only a non-Vercel (local) filesystem is. */
export const canWrite = () => hasBlob() || !process.env.VERCEL;
export const backend = (): "blob" | "file" => (hasBlob() ? "blob" : "file");

type BaseColor = { id: string; name: string; hex: string; photo: string | null };
const BASE_BY_SLUG = new Map(RAW.map((p) => [p.slug, p]));

// ---- raw read (fresh, uncached) ----
async function readBlob(): Promise<Overrides> {
  try {
    const { blobs } = await list({ prefix: BLOB_PATH });
    const b = blobs.find((x) => x.pathname === BLOB_PATH) ?? blobs[0];
    if (!b) return {};
    const res = await fetch(b.url, { cache: "no-store" });
    return res.ok ? ((await res.json()) as Overrides) : {};
  } catch {
    return {};
  }
}

function readFile(): Overrides {
  try {
    return JSON.parse(fs.readFileSync(FILE, "utf8")) as Overrides;
  } catch {
    return OVERRIDES;
  }
}

/** Fresh current overrides — for the admin editor. */
export async function readOverridesFresh(): Promise<Overrides> {
  return hasBlob() ? readBlob() : readFile();
}

// ---- cached read (for the public site) ----
const cachedBlob = unstable_cache(async () => readBlob(), ["tp-overrides"], { tags: [OVERRIDES_TAG], revalidate: 120 });

/** Overrides for the public site — cached + tagged, busted on save (Blob); fresh file locally. */
export async function getOverridesCached(): Promise<Overrides> {
  return hasBlob() ? cachedBlob() : readFile();
}

// ---- validation / write ----
const clampStr = (v: unknown, n: number) => String(v ?? "").trim().slice(0, n);
const eqArr = (a: unknown[], b: unknown[]) => JSON.stringify(a) === JSON.stringify(b);
const num = (v: unknown): number | null => {
  if (v === null || v === "" || v === undefined) return null;
  const n = Math.round(Number(v));
  return Number.isFinite(n) ? Math.max(0, Math.min(n, 9_999_999)) : null;
};
function cleanList(v: unknown, max: number, len: number): string[] {
  if (!Array.isArray(v)) return [];
  return v.map((x) => clampStr(x, len)).filter(Boolean).slice(0, max);
}

/** Keep only real deltas vs the generated product, so the stored file stays a clean, minimal diff. */
export function sanitize(raw: unknown): Overrides {
  const out: Overrides = {};
  if (!raw || typeof raw !== "object") return out;
  for (const [slug, value] of Object.entries(raw as Record<string, unknown>)) {
    const base = BASE_BY_SLUG.get(slug);
    if (!base || !value || typeof value !== "object") continue;
    const o = value as Record<string, unknown>;
    const e: Override = {};

    if ("price" in o) {
      const price = num(o.price);
      if (price !== base.price) e.price = price;
    }
    if ("old" in o) {
      const old = num(o.old);
      if (old !== base.old) e.old = old;
    }
    if ("isNew" in o && Boolean(o.isNew) !== base.isNew) e.isNew = Boolean(o.isNew);
    if ("hidden" in o && Boolean(o.hidden)) e.hidden = true;
    if ("weight" in o && Number.isFinite(Number(o.weight))) {
      const weight = Math.max(-999, Math.min(999, Math.round(Number(o.weight))));
      if (weight !== 0) e.weight = weight;
    }
    if ("name" in o) {
      const name = clampStr(o.name, 120);
      if (name && name !== base.name.ru) e.name = name;
    }
    if ("lead" in o) {
      const lead = clampStr(o.lead, 800);
      if (lead && lead !== base.lead.ru) e.lead = lead;
    }
    if ("sizes" in o) {
      const sizes = cleanList(o.sizes, 20, 24);
      if (!eqArr(sizes, base.sizes)) e.sizes = sizes;
    }
    if ("details" in o) {
      const details = cleanList(o.details, 24, 200);
      const baseDetails = base.details.map((d) => d.ru);
      if (details.length && !eqArr(details, baseDetails)) e.details = details;
    }
    if ("colors" in o && Array.isArray(o.colors)) {
      const colors: ColorOverride[] = base.colors.map((c, i) => {
        const oc = (o.colors as Record<string, unknown>[])[i] ?? {};
        return { id: c.id, name: clampStr(oc.name, 40) || c.name.ru };
      });
      const baseColors = base.colors.map((c) => ({ id: c.id, name: c.name.ru }));
      if (!eqArr(colors, baseColors)) e.colors = colors;
    }

    if (Object.keys(e).length) out[slug] = e;
  }
  return out;
}

/** Validate + persist (Blob or file). Returns the saved overrides. */
export async function writeOverrides(raw: unknown): Promise<Overrides> {
  if (!canWrite()) throw new Error("read-only");
  const clean = sanitize(raw);
  const ordered: Overrides = {};
  for (const slug of Object.keys(clean).sort()) ordered[slug] = clean[slug];
  const json = JSON.stringify(ordered, null, 2) + "\n";
  if (hasBlob()) {
    await put(BLOB_PATH, json, { access: "public", addRandomSuffix: false, allowOverwrite: true, contentType: "application/json" });
  } else {
    fs.writeFileSync(FILE, json, "utf8");
  }
  return ordered;
}

/** Flat rows for the editor: every generated product + its current (fresh) override values. */
export async function editorRows() {
  const ov = await readOverridesFresh();
  return RAW.map((p) => {
    const o = ov[p.slug] ?? {};
    const photo = p.photos?.[0] ?? p.colors?.[0]?.photos?.[0] ?? null;
    const base = {
      name: p.name.ru,
      lead: p.lead.ru,
      price: p.price,
      old: p.old,
      isNew: p.isNew,
      sizes: p.sizes,
      details: p.details.map((d) => d.ru),
      colors: p.colors.map((c): BaseColor => ({ id: c.id, name: c.name.ru, hex: c.hex, photo: c.photos?.[0] ?? null })),
    };
    return { slug: p.slug, cat: p.cat, photo, base, override: o as Override };
  });
}

export type EditorRow = Awaited<ReturnType<typeof editorRows>>[number];
