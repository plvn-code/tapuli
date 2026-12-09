/**
 * Online payment (Apple Pay / Google Pay / card) — server only.
 *
 * The client connects their own acquiring. Default provider: monobank acquiring («Плата by mono») — its hosted
 * payment page shows Apple Pay and Google Pay out of the box. Set MONO_TOKEN (X-Token from web.monobank.ua) and the
 * «Apple Pay / Google Pay» option on /checkout creates an invoice and redirects the customer to the payment page.
 * Without the token the order is still placed and the manager sends a payment link (nothing breaks).
 *
 * Another provider (WayForPay, LiqPay, Fondy…): keep the two exported functions and their return shapes and replace
 * the bodies — /api/orders and /api/pay/webhook do not need to change.
 */

const API = "https://api.monobank.ua/api/merchant";

export const acquiringOn = () => Boolean(process.env.MONO_TOKEN);

export interface InvoiceLine {
  name: string;
  qty: number;
  /** price of one item, UAH */
  price: number;
  code: string;
}

/** Creates a payment for the order. Amounts in UAH. Returns the hosted payment page to redirect to. */
export async function createInvoice(o: { id: string; amount: number; lines: InvoiceLine[]; destination: string; redirectUrl: string; webHookUrl: string }) {
  const token = process.env.MONO_TOKEN;
  if (!token) throw new Error("acquiring is not configured");
  const kop = (uah: number) => Math.round(uah * 100);
  const res = await fetch(`${API}/invoice/create`, {
    method: "POST",
    headers: { "X-Token": token, "Content-Type": "application/json" },
    body: JSON.stringify({
      amount: kop(o.amount),
      ccy: 980,
      merchantPaymInfo: {
        reference: o.id,
        destination: o.destination.slice(0, 280),
        basketOrder: o.lines.map((l) => ({ name: l.name.slice(0, 128), qty: l.qty, sum: kop(l.price), code: l.code })),
      },
      redirectUrl: o.redirectUrl,
      webHookUrl: o.webHookUrl,
      validity: 24 * 3600,
      paymentType: "debit",
    }),
  });
  const data = (await res.json().catch(() => null)) as { invoiceId?: string; pageUrl?: string; errText?: string } | null;
  if (!res.ok || !data?.pageUrl || !data.invoiceId) throw new Error(`acquiring: ${data?.errText ?? res.status}`);
  return { invoiceId: data.invoiceId, payUrl: data.pageUrl };
}

/** Status straight from the provider (the webhook body is never trusted on its own). */
export async function invoiceStatus(invoiceId: string) {
  const token = process.env.MONO_TOKEN;
  if (!token) throw new Error("acquiring is not configured");
  const res = await fetch(`${API}/invoice/status?invoiceId=${encodeURIComponent(invoiceId)}`, { headers: { "X-Token": token }, cache: "no-store" });
  const data = (await res.json().catch(() => null)) as { status?: string; amount?: number; reference?: string } | null;
  if (!res.ok || !data?.status) throw new Error(`acquiring status: ${res.status}`);
  return { paid: data.status === "success", status: data.status, amount: (data.amount ?? 0) / 100, reference: data.reference ?? "" };
}
