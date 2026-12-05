/**
 * Store facts — from Instagram @tapuli.lux («Найбажаніші Insta-тапки 🇺🇦», 14K followers).
 * Bio: «🧸 Тапки, які не хочеться знімати · 🔥 Стиль + комфорт щодня · 🎨 Яскрава палітра кольорів».
 * Captions: «Для замовлення пишіть у Direct», «Доставка по Україні», «Розміри 36–41». Highlight «Відгуки» (Direct
 * screenshots): «Відправку плануємо протягом 3 днів», ships from Odesa, Nova Poshta, payment to a ФОП account.
 * No phone and no address published → orders go to Direct.
 */
export type Chat = "whatsapp" | "telegram" | "direct" | "viber";

export const site = {
  name: "TAPULI",
  full: "TAPULI — найбажаніші Insta-тапки",
  logoText: "TAPULI",
  logo: "" as string,
  langs: ["ua"] as const,
  country: "UA" as "KZ" | "UA",
  currency: "₴",
  phone: "" as string,
  phoneHref: "" as string,
  phone2: "" as string,
  chat: "direct" as Chat,
  whatsapp: "" as string,
  telegram: "" as string,
  instagram: "tapuli.lux",
  city: { ru: "Одеса" },
  address: { ru: "" } as { ru: string; kz?: string },
  hours: { ru: "" } as { ru: string; kz?: string },
  mapUrl: "" as string,
  measure: false,
  sizeHelp: true,
  sizeWord: { ru: "Розмір" } as { ru: string; kz?: string },
  facetWord: { ru: "Матеріал" } as { ru: string; kz?: string },
  unit: "item" as "thing" | "item",
  showSizeGuide: true,
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3088",
};

export const instagramUrl = `https://www.instagram.com/${site.instagram}/`;
export const directUrl = `https://ig.me/m/${site.instagram}`;
export const whatsappUrl = site.whatsapp ? `https://wa.me/${site.whatsapp}` : "";
export const telegramUrl = site.telegram ? `https://t.me/${site.telegram}` : "";
export const viberUrl = site.phoneHref ? `viber://chat?number=${encodeURIComponent(site.phoneHref.replace("tel:", ""))}` : "";

/** the main chat link; WhatsApp can carry a prefilled text, the others open the chat (the text is copied first) */
export const chatUrl = site.chat === "whatsapp" ? whatsappUrl : site.chat === "telegram" ? telegramUrl : site.chat === "viber" ? viberUrl : directUrl;
export const chatName = site.chat === "whatsapp" ? "WhatsApp" : site.chat === "telegram" ? "Telegram" : site.chat === "viber" ? "Viber" : "Direct";
export const chatPrefill = site.chat === "whatsapp";
export const chatLink = (text: string) => (chatPrefill ? `${whatsappUrl}?text=${encodeURIComponent(text)}` : chatUrl);
