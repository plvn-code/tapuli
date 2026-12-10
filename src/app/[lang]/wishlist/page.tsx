import type { Metadata } from "next";
import { WishlistGrid } from "./WishlistGrid";
import { products, toCard } from "@/lib/catalog";
import { liveRaw } from "@/lib/catalog-live";
import { langOf, tr } from "@/lib/i18n";
import { site } from "@/lib/site";

type Params = Promise<{ lang: string }>;

// Re-read admin overrides at most once a minute so edits appear without a rebuild.
export const revalidate = 60;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  return { title: tr(langOf((await params).lang), "Избранное", "Таңдаулылар") };
}

export default async function WishlistPage({ params }: { params: Params }) {
  const lang = langOf((await params).lang);
  const cards = products(lang, await liveRaw()).map(toCard);
  return (
    <div className="wrap page">
      <header className="page-head">
        <p className="eyebrow">{site.name}</p>
        <h1 className="h-xl">{tr(lang, "Избранное", "Таңдаулылар")}</h1>
      </header>
      <WishlistGrid cards={cards} />
    </div>
  );
}
