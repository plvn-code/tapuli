import Image from "next/image";
import Link from "next/link";
import { C, HOME } from "@/content";
import { Hero } from "@/components/Hero";
import { Rail } from "@/components/Rail";
import { ChatIcon } from "@/components/Contact";
import { IconInstagram } from "@/components/Icons";
import { edImg, getRaw, img, inCat, newIn, toCard } from "@/lib/catalog";
import { liveRaw } from "@/lib/catalog-live";
import { langOf, lp, pick, tr } from "@/lib/i18n";
import { chatName, chatUrl, instagramUrl, site } from "@/lib/site";

// Re-read admin overrides at most once a minute so edits appear without a rebuild.
export const revalidate = 60;

/** Home in the domino.ua layout: boxed hero, line tiles + colour tiles, rails with serif heads, promo trio, gift banner, reviews, Instagram. */
export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const lang = langOf((await params).lang);
  const t = (ru: string, kz?: string, ua?: string) => tr(lang, ru, kz, ua);
  const P = (x: Parameters<typeof pick>[1]) => pick(lang, x);
  const L = (p: string) => lp(lang, p);
  const H = C.home;
  const raw = await liveRaw();
  const fresh = newIn(lang, raw).map(toCard);
  const rail2 = H.rail2 ? inCat(H.rail2.cat, lang, raw).map(toCard) : [];

  return (
    <>
      <Hero />

      <section className="dm-tiles wrap" aria-label={P(H.cats.title)}>
        <div className="dm-big">
          {HOME.bigTiles.map((b) => (
            <Link key={b.href} href={L(b.href)} className="dm-tile is-big" data-reveal>
              <Image src={edImg(b.img)} alt="" fill sizes="(max-width: 760px) 50vw, 50vw" className="zoom-img" style={{ objectPosition: b.pos }} />
              <span className="dm-tile-name">{P(b.label)}</span>
            </Link>
          ))}
        </div>
        <h2 className="dm-h dm-h-tiles" data-reveal>
          {P(HOME.paletteTitle)}
        </h2>
        <div className="dm-small">
          {HOME.palette.map((x, i) => {
            const p = getRaw(x.slug, raw);
            return p ? (
              <Link key={x.slug} href={L(`/product/${x.slug}`)} className="dm-tile" data-reveal style={{ "--d": `${(i % 6) * 60}ms` } as React.CSSProperties}>
                <Image src={img(p.photos[0])} alt="" fill sizes="(max-width: 760px) 50vw, 16vw" className="zoom-img" />
                <span className="dm-tile-name">{P(x.label)}</span>
              </Link>
            ) : null;
          })}
        </div>
      </section>

      {H.rail2 && rail2.length > 0 && (
        <section className="sec" aria-labelledby="rail2-h">
          <header className="dm-head wrap" data-reveal>
            <h2 id="rail2-h" className="dm-h">
              {P(H.rail2.label)}
            </h2>
            <Link href={L(`/catalog?c=${H.rail2.cat}`)} className="lux-link">
              {t("Смотреть все", undefined, "Дивитися всі")}
            </Link>
          </header>
          <Rail cards={rail2} label={P(H.rail2.label)} />
        </section>
      )}

      <section className="dm-trio wrap" aria-label={t("Хиты", undefined, "Хіти")}>
        {HOME.trio.map((x, i) => (
          <Link key={x.slug} href={L(`/product/${x.slug}`)} className="dm-trio-item" data-reveal style={{ "--d": `${i * 90}ms` } as React.CSSProperties}>
            <span className="dm-trio-media">
              <Image src={img(x.img)} alt={P(x.title)} fill sizes="(max-width: 760px) 100vw, 33vw" className="zoom-img" />
            </span>
            <span className="dm-trio-title">{P(x.title)}</span>
            <span className="dm-trio-sub">{P(x.sub)}</span>
          </Link>
        ))}
      </section>

      <section className="sec dm-custom" aria-labelledby="gift-h">
        <header className="dm-head wrap" data-reveal>
          <h2 id="gift-h" className="dm-h">
            {P(HOME.gift.title)}
          </h2>
          <p className="dm-sub">{P(HOME.gift.sub)}</p>
        </header>
        <div className="wrap">
          <div className="dm-banner">
            <div className="dm-banner-media" aria-hidden>
              {HOME.gift.imgs.map((id) => (
                <span key={id}>
                  <Image src={edImg(id)} alt="" fill sizes="(max-width: 760px) 50vw, 25vw" className="zoom-img" />
                </span>
              ))}
            </div>
            <div className="dm-banner-copy" data-reveal>
              <p className="dm-banner-h">{P(HOME.gift.h)}</p>
              <p className="dm-banner-p">{P(HOME.gift.p)}</p>
              <Link href={L(HOME.gift.href)} className="btn btn-white">
                {P(HOME.gift.cta)}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="sec sec-top0" aria-labelledby="new-h">
        <header className="dm-head wrap" data-reveal>
          <h2 id="new-h" className="dm-h">
            {P(H.fresh.title)}
          </h2>
          <Link href={L("/catalog?c=new")} className="lux-link">
            {P(H.fresh.link)}
          </Link>
        </header>
        <Rail cards={fresh} label={P(H.fresh.title)} />
      </section>

      <section className="sec dm-reviews" aria-labelledby="rev-h">
        <header className="dm-head wrap" data-reveal>
          <h2 id="rev-h" className="dm-h">
            {P(HOME.reviewsTitle)}
          </h2>
          <p className="dm-sub">{P(HOME.reviewsSub)}</p>
        </header>
        <div className="dm-quotes" tabIndex={0} aria-label={P(HOME.reviewsTitle)}>
          {HOME.reviews.map((r, i) => (
            <figure key={i} className="dm-quote" data-reveal style={{ "--d": `${(i % 3) * 80}ms` } as React.CSSProperties}>
              <blockquote>{P(r)}</blockquote>
              <figcaption>{t("Покупательница", undefined, "Покупниця")} · Direct</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="wrap" aria-labelledby="factory-h">
        <div className="dm-factory">
          <Image src={edImg(HOME.factory.img)} alt="" fill sizes="100vw" className="zoom-img" />
          <div className="dm-factory-copy" data-reveal>
            <h2 id="factory-h" className="dm-factory-h">
              {P(HOME.factory.h)}
            </h2>
            <p className="dm-factory-sub">{P(HOME.factory.sub)}</p>
            {HOME.factory.lines.map((l) => (
              <p key={l.ru} className="dm-factory-line">
                {P(l)}
              </p>
            ))}
            <div className="dm-factory-ctas">
              <Link href={L(HOME.factory.cta1.href)} className="btn btn-ghost">
                {P(HOME.factory.cta1.label)}
              </Link>
              <a href={chatUrl} target="_blank" rel="noopener noreferrer" className="btn btn-white">
                <ChatIcon /> {t(`Написать в ${chatName}`, undefined, `Написати в ${chatName}`)}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="sec" aria-labelledby="ig-h">
        <header className="dm-head wrap" data-reveal>
          <h2 id="ig-h" className="dm-h dm-h-ig">
            <span>{t("Подписывайтесь на", undefined, "Підписуйтесь на")}</span>
            <a href={instagramUrl} target="_blank" rel="noopener noreferrer">
              <IconInstagram /> {site.instagram}
            </a>
          </h2>
        </header>
        <div className="dm-insta wrap">
          {HOME.insta.map((id, i) => (
            <a key={id} href={instagramUrl} target="_blank" rel="noopener noreferrer" className="dm-insta-item" data-reveal style={{ "--d": `${i * 60}ms` } as React.CSSProperties} aria-label={`Instagram @${site.instagram}`}>
              <Image src={img(id)} alt="" fill sizes="(max-width: 760px) 50vw, 16vw" className="zoom-img" />
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
