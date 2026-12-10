import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { isAuthed } from "@/lib/admin-auth";
import { readOverridesFresh, writeOverrides, canWrite, backend, OVERRIDES_TAG } from "@/lib/overrides-store";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!(await isAuthed())) return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });
  return NextResponse.json({ ok: true, overrides: await readOverridesFresh(), canWrite: canWrite(), backend: backend() });
}

export async function POST(req: Request) {
  if (!(await isAuthed())) return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });

  let body: { overrides?: unknown };
  try {
    body = (await req.json()) as { overrides?: unknown };
  } catch {
    return NextResponse.json({ ok: false, error: "bad json" }, { status: 400 });
  }

  if (!canWrite()) {
    return NextResponse.json({ ok: false, readOnly: true, error: "Збереження недоступне (хостинг лише для читання)" }, { status: 409 });
  }

  try {
    const saved = await writeOverrides(body.overrides);
    revalidateTag(OVERRIDES_TAG);
    return NextResponse.json({ ok: true, overrides: saved, count: Object.keys(saved).length });
  } catch (e) {
    return NextResponse.json({ ok: false, error: e instanceof Error ? e.message : "write failed" }, { status: 500 });
  }
}
