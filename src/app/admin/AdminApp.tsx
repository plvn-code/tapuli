"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

type ColorOverride = { id: string; name: string };
type Override = {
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
};
type BaseColor = { id: string; name: string; hex: string; photo: string | null };
type Base = { name: string; lead: string; price: number | null; old: number | null; isNew: boolean; sizes: string[]; details: string[]; colors: BaseColor[] };
type Row = { slug: string; cat: string; photo: string | null; base: Base; override: Override };
type DraftColor = { id: string; name: string; hex: string; photo: string | null };
type Draft = {
  name: string;
  lead: string;
  price: string;
  old: string;
  isNew: boolean;
  hidden: boolean;
  weight: number;
  sizes: string[];
  details: string[];
  colors: DraftColor[];
};

const img = (id: string) => `/images/p/${id}.webp`;
const eq = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);
const numOrNull = (s: string): number | null => (s.trim() === "" ? null : Math.max(0, Math.round(Number(s) || 0)));

function draftFrom(base: Base, o: Override): Draft {
  const price = o.price !== undefined ? o.price : base.price;
  const old = o.old !== undefined ? o.old : base.old;
  return {
    name: o.name ?? base.name,
    lead: o.lead ?? base.lead,
    price: price == null ? "" : String(price),
    old: old == null ? "" : String(old),
    isNew: o.isNew ?? base.isNew,
    hidden: o.hidden ?? false,
    weight: o.weight ?? 0,
    sizes: o.sizes ?? base.sizes,
    details: o.details ?? base.details,
    colors: base.colors.map((c, i) => ({ id: c.id, name: o.colors?.[i]?.name ?? c.name, hex: c.hex, photo: c.photo })),
  };
}

/** Sparse override = only the fields that differ from the base (mirrors the server's sanitize). */
function sparse(base: Base, d: Draft): Override {
  const e: Override = {};
  const price = numOrNull(d.price);
  if (price !== base.price) e.price = price;
  const old = numOrNull(d.old);
  if (old !== base.old) e.old = old;
  if (d.isNew !== base.isNew) e.isNew = d.isNew;
  if (d.hidden) e.hidden = true;
  if (d.weight !== 0) e.weight = d.weight;
  const name = d.name.trim();
  if (name && name !== base.name) e.name = name;
  const lead = d.lead.trim();
  if (lead && lead !== base.lead) e.lead = lead;
  const sizes = d.sizes.map((s) => s.trim()).filter(Boolean);
  if (!eq(sizes, base.sizes)) e.sizes = sizes;
  const details = d.details.map((s) => s.trim()).filter(Boolean);
  if (details.length && !eq(details, base.details)) e.details = details;
  const colors = d.colors.map((c) => ({ id: c.id, name: c.name.trim() || "—" }));
  const baseColors = base.colors.map((c) => ({ id: c.id, name: c.name }));
  if (!eq(colors, baseColors)) e.colors = colors;
  return e;
}

const stable = (o: Record<string, Override>) =>
  JSON.stringify(
    Object.keys(o)
      .sort()
      .map((k) => [k, o[k]]),
  );

export function AdminApp({ rows, cats, readOnly, usingDefault }: { rows: Row[]; cats: { id: string; name: string }[]; readOnly: boolean; usingDefault: boolean }) {
  const catName = useMemo(() => Object.fromEntries(cats.map((c) => [c.id, c.name])), [cats]);
  const bases = useMemo(() => Object.fromEntries(rows.map((r) => [r.slug, r.base])), [rows]);

  const [draft, setDraft] = useState<Record<string, Draft>>(() => Object.fromEntries(rows.map((r) => [r.slug, draftFrom(r.base, r.override)])));
  const savedRef = useRef<string>(stable(Object.fromEntries(rows.map((r) => [r.slug, r.override]).filter(([, o]) => Object.keys(o as Override).length))));

  const [q, setQ] = useState("");
  const [cat, setCat] = useState("");
  const [view, setView] = useState<"all" | "edited" | "hidden">("all");
  const [active, setActive] = useState<string | null>(null);
  const [menu, setMenu] = useState(false);
  const [toast, setToast] = useState<{ msg: string; kind: "ok" | "err" } | null>(null);
  const [busy, setBusy] = useState(false);
  const [dark, setDark] = useState(false);
  const importRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const t = localStorage.getItem("tp_admin_theme");
    setDark(t ? t === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches);
  }, []);
  useEffect(() => {
    document.documentElement.style.colorScheme = dark ? "dark" : "light";
  }, [dark]);
  const toggleTheme = () => setDark((v) => (localStorage.setItem("tp_admin_theme", v ? "light" : "dark"), !v));

  const overridesAll = useMemo(() => {
    const out: Record<string, Override> = {};
    for (const r of rows) {
      const e = sparse(r.base, draft[r.slug]);
      if (Object.keys(e).length) out[r.slug] = e;
    }
    return out;
  }, [rows, draft]);

  const dirty = stable(overridesAll) !== savedRef.current;
  const editedSet = useMemo(() => new Set(Object.keys(overridesAll)), [overridesAll]);

  const stats = useMemo(() => {
    let hidden = 0,
      isNew = 0;
    for (const r of rows) {
      const d = draft[r.slug];
      if (d.hidden) hidden++;
      if (d.isNew) isNew++;
    }
    return { total: rows.length, visible: rows.length - hidden, hidden, isNew, edited: editedSet.size };
  }, [rows, draft, editedSet]);

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    const list = rows.filter((r) => {
      const d = draft[r.slug];
      if (cat && r.cat !== cat) return false;
      if (view === "edited" && !editedSet.has(r.slug)) return false;
      if (view === "hidden" && !d.hidden) return false;
      if (s && !`${d.name} ${r.slug} ${catName[r.cat] ?? ""}`.toLowerCase().includes(s)) return false;
      return true;
    });
    return list.sort((a, b) => (draft[b.slug].weight ?? 0) - (draft[a.slug].weight ?? 0) || Number(draft[b.slug].isNew) - Number(draft[a.slug].isNew));
  }, [rows, draft, q, cat, view, editedSet, catName]);

  const set = useCallback((slug: string, patch: Partial<Draft>) => setDraft((d) => ({ ...d, [slug]: { ...d[slug], ...patch } })), []);
  const revert = useCallback((slug: string) => setDraft((d) => ({ ...d, [slug]: draftFrom(bases[slug], {}) })), [bases]);

  const flash = (msg: string, kind: "ok" | "err" = "ok") => {
    setToast({ msg, kind });
    setTimeout(() => setToast(null), 2600);
  };

  const maxWeight = useMemo(() => rows.reduce((m, r) => Math.max(m, draft[r.slug].weight ?? 0), 0), [rows, draft]);
  const pinTop = (slug: string) => set(slug, { weight: maxWeight + 1 });

  const save = useCallback(async () => {
    if (busy) return;
    setBusy(true);
    try {
      const res = await fetch("/api/admin/overrides", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ overrides: overridesAll }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; readOnly?: boolean; error?: string };
      if (data.ok) {
        savedRef.current = stable(overridesAll);
        flash(`Збережено · ${Object.keys(overridesAll).length} правок`);
      } else {
        flash(data.error || "Помилка збереження", "err");
      }
    } catch {
      flash("Немає зʼєднання", "err");
    } finally {
      setBusy(false);
    }
  }, [busy, overridesAll]);

  useEffect(() => {
    const h = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
        if (dirty && !readOnly) save();
      }
      if (e.key === "Escape") {
        setActive(null);
        setMenu(false);
      }
    };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, [dirty, readOnly, save]);

  useEffect(() => {
    const h = (e: BeforeUnloadEvent) => {
      if (dirty) {
        e.preventDefault();
        e.returnValue = "";
      }
    };
    window.addEventListener("beforeunload", h);
    return () => window.removeEventListener("beforeunload", h);
  }, [dirty]);

  useEffect(() => {
    const open = active || menu;
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [active, menu]);

  async function logout() {
    if (dirty && !confirm("Є незбережені правки. Вийти без збереження?")) return;
    await fetch("/api/admin/logout", { method: "POST" });
    window.location.reload();
  }

  function download() {
    const blob = new Blob([JSON.stringify(overridesAll, null, 2) + "\n"], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "overrides.json";
    a.click();
    URL.revokeObjectURL(a.href);
  }

  function importFile(file: File) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as Record<string, Override>;
        setDraft((d) => {
          const next = { ...d };
          for (const [slug, o] of Object.entries(parsed)) {
            if (next[slug] && o && typeof o === "object") next[slug] = draftFrom(bases[slug], o);
          }
          return next;
        });
        flash("Імпортовано — не забудьте зберегти");
      } catch {
        flash("Невірний файл", "err");
      }
    };
    reader.readAsText(file);
  }

  const activeRow = active ? rows.find((r) => r.slug === active) ?? null : null;

  const VIEWS = [
    { v: "all", label: "Усі", n: stats.total },
    { v: "edited", label: "Змінені", n: stats.edited },
    { v: "hidden", label: "Приховані", n: stats.hidden },
  ] as const;

  return (
    <div className={`tpadmin ${dark ? "dark" : ""}`}>
      <header className="a-top">
        <div className="a-top-l">
          <span className="a-mark">TAPULI</span>
          <span className="a-sub">{stats.total} моделей · {stats.visible} на сайті</span>
        </div>
        <div className="a-top-r">
          {dirty ? <span className="a-dirty">● {stats.edited}</span> : <span className="a-clean">✓</span>}
          <button className="a-ico-btn" onClick={toggleTheme} aria-label="Тема">
            {dark ? "☀" : "☾"}
          </button>
          <button className="a-ico-btn" onClick={() => setMenu(true)} aria-label="Меню">
            ⋯
          </button>
        </div>
      </header>

      {readOnly && (
        <div className="a-banner">
          Цей хостинг лише для читання — правки не зберігаються. Відкрийте адмінку на бойовому сервері (VPS), або{" "}
          <button className="a-link" onClick={download}>завантажте overrides.json</button>.
        </div>
      )}
      {usingDefault && !readOnly && (
        <div className="a-banner a-banner-soft">
          Пароль за замовчуванням. Задайте <code>ADMIN_USER</code> і <code>ADMIN_PASSWORD</code> у налаштуваннях сервера.
        </div>
      )}

      <div className="a-controls">
        <div className="a-search-wrap">
          <input className="a-search" placeholder="Пошук за назвою або артикулом…" value={q} onChange={(e) => setQ(e.target.value)} inputMode="search" />
          {q && (
            <button className="a-search-x" onClick={() => setQ("")} aria-label="Очистити">
              ✕
            </button>
          )}
        </div>
        <div className="a-chips">
          {VIEWS.map((x) => (
            <button key={x.v} className={`a-chip-f ${view === x.v ? "on" : ""}`} onClick={() => setView(x.v)}>
              {x.label}
              <span className="a-chip-n">{x.n}</span>
            </button>
          ))}
        </div>
        {cats.length > 1 && (
          <select className="a-catsel" value={cat} onChange={(e) => setCat(e.target.value)}>
            <option value="">Всі категорії</option>
            {cats.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        )}
      </div>

      <div className="a-list">
        {filtered.map((r) => {
          const d = draft[r.slug];
          const edited = editedSet.has(r.slug);
          return (
            <article key={r.slug} className={`a-card ${edited ? "is-edited" : ""} ${d.hidden ? "is-hidden" : ""}`}>
              <button className="a-card-hit" onClick={() => setActive(r.slug)} aria-label={`Редагувати ${d.name}`}>
                <span className="a-thumb">
                  {r.photo ? (
                    // eslint-disable-next-line @next/next/no-img-element -- admin thumbnail
                    <img src={img(r.photo)} alt="" loading="lazy" />
                  ) : (
                    <span className="a-noimg">—</span>
                  )}
                  {d.hidden && <span className="a-thumb-badge">сховано</span>}
                </span>
                <span className="a-card-main">
                  <span className="a-card-name">{d.name}</span>
                  <span className="a-card-meta">{catName[r.cat] ?? r.cat}</span>
                  <span className="a-card-price">
                    {d.price.trim() ? (
                      <>
                        {d.price} ₴{d.old.trim() && <span className="a-was">{d.old} ₴</span>}
                      </>
                    ) : (
                      <span className="a-noprice">Ціна не вказана</span>
                    )}
                    {d.isNew && <span className="a-tag-new">NEW</span>}
                  </span>
                </span>
                <span className="a-card-go">›</span>
              </button>
              <div className="a-card-quick">
                <button className={`a-qtoggle ${!d.hidden ? "on" : ""}`} onClick={() => set(r.slug, { hidden: !d.hidden })}>
                  {d.hidden ? "Показати" : "На сайті"}
                </button>
                <button className={`a-qtoggle ${d.isNew ? "on" : ""}`} onClick={() => set(r.slug, { isNew: !d.isNew })}>
                  {d.isNew ? "✓ Новинка" : "Новинка"}
                </button>
                <button className="a-qedit" onClick={() => setActive(r.slug)}>
                  Редагувати
                </button>
              </div>
            </article>
          );
        })}
        {filtered.length === 0 && <div className="a-empty">Нічого не знайдено</div>}
      </div>

      <div className="a-spacer" />

      <div className={`a-savebar ${dirty ? "show" : ""}`}>
        <span className="a-savebar-txt">{dirty ? `${stats.edited} незбережених правок` : "Усе збережено"}</span>
        <button className="a-save" onClick={save} disabled={!dirty || busy || readOnly}>
          {busy ? "Зберігаю…" : readOnly ? "Лише читання" : "Зберегти"}
        </button>
      </div>

      {activeRow && (
        <Editor
          row={activeRow}
          draft={draft[activeRow.slug]}
          edited={editedSet.has(activeRow.slug)}
          set={set}
          revert={revert}
          pinTop={pinTop}
          onClose={() => setActive(null)}
          catName={catName[activeRow.cat] ?? activeRow.cat}
        />
      )}

      {menu && (
        <div className="a-sheet-bg" onClick={() => setMenu(false)}>
          <div className="a-sheet" onClick={(e) => e.stopPropagation()}>
            <div className="a-sheet-grip" />
            <h3 className="a-sheet-title">Меню</h3>
            <button className="a-sheet-item" onClick={() => (download(), setMenu(false))}>
              ↓ Експорт overrides.json
            </button>
            <button className="a-sheet-item" onClick={() => importRef.current?.click()}>
              ↑ Імпорт overrides.json
            </button>
            <input ref={importRef} type="file" accept="application/json" hidden onChange={(e) => e.target.files?.[0] && (importFile(e.target.files[0]), setMenu(false))} />
            <button className="a-sheet-item" onClick={() => (toggleTheme(), setMenu(false))}>
              {dark ? "☀ Світла тема" : "☾ Темна тема"}
            </button>
            <a className="a-sheet-item" href="/" target="_blank" rel="noreferrer">
              ↗ Відкрити сайт
            </a>
            <button className="a-sheet-item danger" onClick={logout}>
              Вийти
            </button>
            <button className="a-sheet-close" onClick={() => setMenu(false)}>
              Закрити
            </button>
          </div>
        </div>
      )}

      {toast && <div className={`a-toast ${toast.kind}`}>{toast.msg}</div>}
    </div>
  );
}

function Editor({
  row,
  draft,
  edited,
  set,
  revert,
  pinTop,
  onClose,
  catName,
}: {
  row: Row;
  draft: Draft;
  edited: boolean;
  set: (slug: string, patch: Partial<Draft>) => void;
  revert: (slug: string) => void;
  pinTop: (slug: string) => void;
  onClose: () => void;
  catName: string;
}) {
  const slug = row.slug;
  const setLines = (key: "sizes" | "details", text: string) => set(slug, { [key]: text.split("\n") } as Partial<Draft>);
  const setColor = (i: number, patch: Partial<DraftColor>) => set(slug, { colors: draft.colors.map((c, j) => (j === i ? { ...c, ...patch } : c)) });

  return (
    <div className="a-sheet-bg" onClick={onClose}>
      <aside className="a-editor" onClick={(e) => e.stopPropagation()}>
        <header className="a-editor-top">
          <button className="a-editor-back" onClick={onClose} aria-label="Назад">
            ‹ Назад
          </button>
          <span className="a-editor-cat">{catName}</span>
          {edited ? (
            <button className="a-editor-reset" onClick={() => revert(slug)}>
              Скинути
            </button>
          ) : (
            <span className="a-editor-reset-ph" />
          )}
        </header>

        <div className="a-editor-body">
          {row.base.colors.some((c) => c.photo) && (
            <div className="a-gallery">
              {row.base.colors.map((c, i) =>
                c.photo ? (
                  // eslint-disable-next-line @next/next/no-img-element -- admin preview
                  <img key={i} src={img(c.photo)} alt={c.name} loading="lazy" />
                ) : null,
              )}
            </div>
          )}

          <label className="a-lbl">Назва</label>
          <input className="a-field" value={draft.name} onChange={(e) => set(slug, { name: e.target.value })} />

          <label className="a-lbl">Короткий опис</label>
          <textarea className="a-area" rows={4} value={draft.lead} onChange={(e) => set(slug, { lead: e.target.value })} />

          <div className="a-grid2">
            <div>
              <label className="a-lbl">Ціна, ₴</label>
              <input className="a-field" value={draft.price} placeholder="—" inputMode="numeric" onChange={(e) => set(slug, { price: e.target.value })} />
            </div>
            <div>
              <label className="a-lbl">Стара ціна, ₴</label>
              <input className="a-field" value={draft.old} placeholder="—" inputMode="numeric" onChange={(e) => set(slug, { old: e.target.value })} />
            </div>
          </div>

          <div className="a-switches">
            <button className={`a-switch ${draft.isNew ? "on" : ""}`} onClick={() => set(slug, { isNew: !draft.isNew })}>
              <span className="a-switch-dot" />
              Новинка
            </button>
            <button className={`a-switch ${!draft.hidden ? "on" : ""}`} onClick={() => set(slug, { hidden: !draft.hidden })}>
              <span className="a-switch-dot" />
              {draft.hidden ? "Прихована" : "На сайті"}
            </button>
          </div>

          <label className="a-lbl">Порядок у каталозі</label>
          <div className="a-weight-row">
            <input className="a-field" type="number" value={draft.weight} onChange={(e) => set(slug, { weight: Math.round(Number(e.target.value) || 0) })} />
            <button className="a-btn" onClick={() => pinTop(slug)}>
              Підняти в топ
            </button>
          </div>

          <label className="a-lbl">Розміри <span className="a-hint">(кожен з нового рядка)</span></label>
          <textarea className="a-area" rows={2} value={draft.sizes.join("\n")} onChange={(e) => setLines("sizes", e.target.value)} />

          <label className="a-lbl">Характеристики <span className="a-hint">(кожна з нового рядка)</span></label>
          <textarea className="a-area" rows={5} value={draft.details.join("\n")} onChange={(e) => setLines("details", e.target.value)} />

          {draft.colors.length > 0 && (
            <>
              <label className="a-lbl">Кольори <span className="a-hint">(назва для сайту)</span></label>
              <div className="a-colors">
                {draft.colors.map((c, i) => (
                  <div className="a-color" key={c.id}>
                    <span className="a-swatch" style={{ background: /^#[0-9a-f]{6}$/i.test(c.hex) ? c.hex : "#ccc" }} />
                    <input className="a-field" value={c.name} onChange={(e) => setColor(i, { name: e.target.value })} />
                  </div>
                ))}
              </div>
            </>
          )}

          <a className="a-open-site" href={`/product/${slug}`} target="_blank" rel="noreferrer">
            Відкрити на сайті ↗
          </a>
        </div>

        <footer className="a-editor-foot">
          <button className="a-done" onClick={onClose}>
            Готово
          </button>
        </footer>
      </aside>
    </div>
  );
}
