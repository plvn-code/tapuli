"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { img } from "@/lib/catalog";
import { money, things } from "@/lib/format";
import { useLang } from "@/lib/lang";
import { DELIVERY, PAYMENTS } from "@/lib/order";
import { chatLink, chatName, chatPrefill, chatUrl, site } from "@/lib/site";
import { C } from "@/content";
import { ChatIcon } from "@/components/Contact";
import { useStore, type PlacedOrder } from "@/lib/store";
import { lineText } from "@/components/BagDrawer";
import { IconCheck, IconCopy, IconPhone } from "@/components/Icons";

export function CheckoutForm() {
  const { bag, count, total, unpriced, ready, contact, saveContact, clearBag, setLastOrder } = useStore();
  const { lang, t, lp, pick } = useLang();
  const [f, setF] = useState({ name: "", phone: C.checkout.phonePrefix, messenger: "", city: "", address: "", comment: "", website: "" });
  const [delivery, setDelivery] = useState(DELIVERY[0].id);
  const [pay, setPay] = useState<(typeof PAYMENTS)[number]["id"]>("card");
  const paid = useSearchParams().get("paid");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<(PlacedOrder & { text?: string }) | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (contact) setF((v) => ({ ...v, ...contact }));
  }, [contact]);

  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setF((v) => ({ ...v, [k]: e.target.value }));
  const d = DELIVERY.find((x) => x.id === delivery)!;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSending(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lang,
          customer: { name: f.name, phone: f.phone, messenger: f.messenger, city: d.pickup ? pick(site.city) : f.city, address: d.pickup ? "" : f.address, comment: f.comment },
          delivery,
          contact: "phone",
          payment: pay,
          utm: (() => {
            try {
              return JSON.parse(localStorage.getItem("tapuli_utm") || "{}");
            } catch {
              return {};
            }
          })(),
          website: f.website,
          lines: bag.map((l) => ({ slug: l.slug, part: l.part, size: l.size, color: l.color, qty: l.qty })),
        }),
      });
      const data = (await res.json().catch(() => null)) as { ok?: boolean; id?: string; count?: number; error?: string; direct?: boolean; text?: string; payUrl?: string | null } | null;
      if (!res.ok || !data?.ok || !data.id) throw new Error(data?.error || t("Не удалось отправить заказ. Попробуйте ещё раз.", "Тапсырыс жіберілмеді. Қайталап көріңіз."));
      const order = { id: data.id, date: new Date().toISOString(), count: data.count ?? count };
      saveContact({ name: f.name, phone: f.phone, messenger: f.messenger, city: f.city, address: f.address });
      setLastOrder(order);
      clearBag();
      if (data.payUrl) {
        window.location.href = data.payUrl; // Apple Pay / Google Pay page of the acquiring
        return;
      }
      setDone({ ...order, text: data.direct ? data.text : undefined });
      window.scrollTo({ top: 0 });
    } catch (err) {
      setError(err instanceof Error ? err.message : t("Ошибка сети", "Желі қатесі"));
    } finally {
      setSending(false);
    }
  };

  const copy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  if (paid && !done) {
    return (
      <div className="thanks wrap">
        <span className="thanks-ico">
          <IconCheck />
        </span>
        <p className="eyebrow">Замовлення {paid.slice(0, 20)}</p>
        <h1 className="h-xl">Дякуємо за замовлення!</h1>
        <p className="thanks-text">Щойно оплата підтвердиться, ми надішлемо ТТН Нової пошти у Viber або Telegram. Відправка — протягом 3 днів.</p>
        <div className="thanks-ctas">
          <Link href={lp("/catalog")} className="btn btn-dark">
            Продовжити покупки
          </Link>
          <a href={chatUrl} target="_blank" rel="noopener noreferrer" className="btn btn-line">
            <ChatIcon /> {chatName}
          </a>
        </div>
      </div>
    );
  }

  if (done) {
    return (
      <div className="thanks wrap">
        <span className="thanks-ico">
          <IconCheck />
        </span>
        <p className="eyebrow">
          {t("Заказ", "Тапсырыс")} {done.id}
        </p>
        <h1 className="h-xl">{done.text ? t("Почти готово", "Дайын дерлік") : t("Спасибо!", "Рақмет!")}</h1>
        {done.text ? (
          <>
            <p className="thanks-text">
              {pick(C.checkout.direct)}
            </p>
            <pre className="thanks-order">{done.text}</pre>
            <div className="thanks-ctas">
              <a href={chatLink(done.text)} target="_blank" rel="noopener noreferrer" className="btn btn-dark" onClick={() => !chatPrefill && copy(done.text!)}>
                <ChatIcon /> {t(`Отправить в ${chatName}`, `${chatName}-қа жіберу`, `Надіслати в ${chatName}`)}
              </a>
              <button className="btn btn-line" onClick={() => copy(done.text!)}>
                {copied ? <IconCheck /> : <IconCopy />} {copied ? t("Скопировано", "Көшірілді") : t("Скопировать", "Көшіру")}
              </button>
            </div>
          </>
        ) : (
          <>
            <p className="thanks-text">
              {pay === "card"
                ? "Ми отримали замовлення і надішлемо вам посилання на оплату Apple Pay / Google Pay у Viber або Telegram."
                : t("Мы получили ваш заказ и скоро напишем — подтвердим наличие и размер.", "Тапсырысыңызды алдық, жақында жазамыз — бар-жоғы мен өлшемді растаймыз.")}
            </p>
            <div className="thanks-ctas">
              <Link href={lp("/catalog")} className="btn btn-dark">
                {t("Продолжить покупки", "Сатып алуды жалғастыру")}
              </Link>
              <a href={chatUrl} target="_blank" rel="noopener noreferrer" className="btn btn-line">
                <ChatIcon /> {chatName}
              </a>
            </div>
          </>
        )}
        <ul className="thanks-steps">
          {C.checkout.steps.map((x) => (
            <li key={x.ru}>{pick(x)}</li>
          ))}
        </ul>
      </div>
    );
  }

  if (ready && bag.length === 0) {
    return (
      <div className="empty wrap">
        <p className="h-s">{t("Корзина пуста", "Себет бос")}</p>
        <p className="muted">{t("Добавьте вещи, чтобы оформить заказ.", "Тапсырыс беру үшін заттарды қосыңыз.")}</p>
        <Link href={lp("/catalog")} className="btn btn-dark">
          {t("В каталог", "Каталогқа")}
        </Link>
      </div>
    );
  }

  return (
    <form className="co wrap" onSubmit={submit}>
      <div className="co-main">
        <header className="co-head">
          <p className="eyebrow">{site.name}</p>
          <h1 className="h-xl">Оформлення замовлення</h1>
        </header>

        <fieldset className="co-block">
          <legend>
            <i className="co-n">1</i> Контактні дані
          </legend>
          <label className="field">
            <span>Імʼя та прізвище одержувача *</span>
            <input required minLength={2} autoComplete="name" value={f.name} onChange={set("name")} placeholder="Олена Коваленко" />
          </label>
          <label className="field">
            <span>Номер телефону *</span>
            <input required type="tel" inputMode="tel" autoComplete="tel" pattern="[\d\s\+\(\)\-]{9,20}" value={f.phone} onChange={set("phone")} />
            <small className="muted small">Для відправки ТТН та деталей замовлення у Viber або Telegram</small>
          </label>
        </fieldset>

        <fieldset className="co-block">
          <legend>
            <i className="co-n">2</i> Доставка Новою Поштою
          </legend>
          <div className="seg seg-2" role="radiogroup" aria-label="Спосіб доставки">
            {DELIVERY.map((x) => (
              <button type="button" key={x.id} role="radio" aria-checked={delivery === x.id} className={delivery === x.id ? "is-on" : ""} onClick={() => setDelivery(x.id)}>
                {pick(x.label)}
              </button>
            ))}
          </div>
          <label className="field">
            <span>Місто / населений пункт *</span>
            <input required minLength={2} autoComplete="address-level2" value={f.city} onChange={set("city")} placeholder={pick(C.checkout.cityPh)} />
          </label>
          <label className="field">
            <span>{pick(d.hint)} *</span>
            <input required value={f.address} onChange={set("address")} placeholder={pick(d.place)} inputMode="numeric" />
          </label>
          <p className="muted small">{pick(C.checkout.shipNote)}</p>
        </fieldset>

        <fieldset className="co-block">
          <legend>
            <i className="co-n">3</i> Спосіб оплати
          </legend>
          <div className="pay" role="radiogroup" aria-label="Спосіб оплати">
            {PAYMENTS.map((x) => (
              <button type="button" key={x.id} role="radio" aria-checked={pay === x.id} className={`pay-opt${pay === x.id ? " is-on" : ""}`} onClick={() => setPay(x.id)}>
                {x.id === "card" ? (
                  <span className="pay-marks" aria-hidden>
                    <span className="pay-mark">
                      <svg viewBox="0 0 24 24" width="13" height="13">
                        <path
                          fill="currentColor"
                          d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"
                        />
                      </svg>
                      Pay
                    </span>
                    <span className="pay-mark">
                      <b>G</b> Pay
                    </span>
                  </span>
                ) : (
                  <span className="pay-marks" aria-hidden>
                    <span className="pay-mark is-np">Нова пошта</span>
                  </span>
                )}
                <span className="pay-name">{pick(x.label)}</span>
                <span className="pay-note">{pick(x.note)}</span>
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="co-block">
          <legend>Коментар</legend>
          <label className="field">
            <span>{pick(C.checkout.commentHint)}</span>
            <textarea rows={3} value={f.comment} onChange={set("comment")} placeholder={pick(C.checkout.commentPh)} maxLength={600} />
          </label>
          <label className="hp" aria-hidden>
            Website
            <input tabIndex={-1} autoComplete="off" value={f.website} onChange={set("website")} />
          </label>
        </fieldset>
      </div>

      <aside className="co-side">
        <div className="co-sum">
          <p className="eyebrow">
            {t("Ваш заказ", "Сіздің тапсырысыңыз")} · {things(count, lang)}
          </p>
          <ul className="co-lines">
            {bag.map((l) => {
              const x = lineText(l, lang);
              return (
                <li key={l.key}>
                  <div className="co-img">
                    <Image src={img(l.photo)} alt="" fill sizes="64px" />
                    {l.qty > 1 && <i>{l.qty}</i>}
                  </div>
                  <div>
                    <p className="co-name">{x.part ? `${x.part} · ${x.name}` : x.name}</p>
                    <p className="muted small">{[x.color, x.size].filter(Boolean).join(" · ")}</p>
                  </div>
                  <span>{l.price === null ? "—" : money(l.price * l.qty)}</span>
                </li>
              );
            })}
          </ul>
          <div className="sum-row">
            <span>Доставка</span>
            <span>Нова пошта · {pick(d.label).toLowerCase()}</span>
          </div>
          <div className="sum-row">
            <span>Оплата</span>
            <span>{pick(PAYMENTS.find((x) => x.id === pay)!.label)}</span>
          </div>
          <div className="sum-row is-total">
            <span>{t("Итого", "Барлығы")}</span>
            <strong>
              {total > 0 ? money(total) : ""}
              {unpriced && (total > 0 ? ` + ${t("уточним", "нақтылаймыз")}` : t("уточним", "нақтылаймыз"))}
            </strong>
          </div>
          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}
          <button className="btn btn-dark btn-block" disabled={sending || !ready}>
            {sending ? t("Отправляем…", "Жіберілуде…") : pay === "card" ? "Оплатити · Apple Pay / Google Pay" : "Підтвердити замовлення"}
          </button>
          <p className="muted small">{pay === "card" ? pick(C.checkout.payNote) : "Оглядаєте тапулі у відділенні або поштоматі й оплачуєте при отриманні (+ вартість доставки та комісія Нової пошти за післяплату)."}</p>
          {site.phone && (
            <a href={site.phoneHref} className="co-call">
              <IconPhone /> {site.phone}
            </a>
          )}
        </div>
      </aside>
    </form>
  );
}
