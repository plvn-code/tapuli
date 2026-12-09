import { NextResponse } from "next/server";
import { invoiceStatus } from "@/lib/acquiring";
import { money } from "@/lib/format";
import { notifyManagers } from "@/lib/telegram";

/**
 * Acquiring webhook (monobank calls it on every invoice status change). The body only gives us the invoiceId —
 * the real status is fetched from the provider with our token, so a forged call cannot mark an order as paid.
 * Paid orders are announced in the managers' Telegram chat.
 */
const announced = new Set<string>();

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as { invoiceId?: string } | null;
  const invoiceId = String(body?.invoiceId ?? "").slice(0, 64);
  if (!invoiceId) return NextResponse.json({ ok: false }, { status: 400 });
  try {
    const s = await invoiceStatus(invoiceId);
    if (s.paid && !announced.has(invoiceId)) {
      announced.add(invoiceId);
      await notifyManagers(`✅ <b>Оплачено онлайн</b> — замовлення ${s.reference || invoiceId}\nСума: ${money(s.amount)}\nInvoice: ${invoiceId}`, { parse_mode: "HTML" });
    }
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("[pay] webhook", e);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
