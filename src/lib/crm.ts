/**
 * Orders → the client's CRM (server only, so the access key is never sent to the browser).
 * Set CRM_URL (+ CRM_KEY, sent as `Authorization: Bearer …`) and every order placed on /checkout is POSTed as JSON
 * (shape: CrmOrder below). Without CRM_URL nothing is sent. The CRM's own field names / product IDs are mapped here:
 * `CRM_IDS` maps our product slug (+ size) to the CRM's id once the client's tech sends them.
 */

export interface CrmOrder {
  id: string;
  createdAt: string;
  customer: { name: string; phone: string };
  items: { slug: string; crmId: string | null; name: string; color: string; size: string; qty: number; price: number | null }[];
  total: number;
  delivery: { service: "nova_poshta"; type: "branch" | "locker"; city: string; branch: string };
  payment: "card" | "cod";
  comment: string;
  utm: Record<string, string>;
}

/** «<slug>» or «<slug>:<size>» → CRM product id (fill in from the CRM) */
export const CRM_IDS: Record<string, string> = {};

export const crmId = (slug: string, size: string) => CRM_IDS[`${slug}:${size}`] ?? CRM_IDS[slug] ?? null;

export async function sendToCrm(order: CrmOrder) {
  const url = process.env.CRM_URL;
  if (!url) return null;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...(process.env.CRM_KEY ? { Authorization: `Bearer ${process.env.CRM_KEY}` } : {}) },
    body: JSON.stringify(order),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`crm ${res.status}: ${(await res.text().catch(() => "")).slice(0, 200)}`);
  return res.json().catch(() => ({}));
}

/** utm_* / gclid / fbclid kept from the landing URL (sent by the browser, cleaned here) */
export function cleanUtm(v: unknown): Record<string, string> {
  if (!v || typeof v !== "object") return {};
  const out: Record<string, string> = {};
  for (const [k, val] of Object.entries(v as Record<string, unknown>)) {
    if (/^(utm_[a-z]+|gclid|fbclid|ttclid)$/.test(k) && typeof val === "string") out[k] = val.slice(0, 200);
  }
  return out;
}
