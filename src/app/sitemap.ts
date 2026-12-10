import type { MetadataRoute } from "next";
import { liveRaw } from "@/lib/catalog-live";
import { LANGS, lp } from "@/lib/i18n";
import { C } from "@/content";
import { site } from "@/lib/site";

export const revalidate = 60;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const paths = ["/", "/catalog", "/catalog?c=new", "/about", ...Object.keys(C.info).map((s) => `/info/${s}`), ...(await liveRaw()).map((p) => `/product/${p.slug}`)];
  return LANGS.flatMap((lang) => paths.map((p) => ({ url: `${site.url}${lp(lang, p)}` })));
}
