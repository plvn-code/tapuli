import { C } from "@/content";
import type { T2 } from "./i18n";

/** Delivery options and contact channels are brand-specific → src/content.ts */
export const DELIVERY = C.delivery;
export const CONTACT = C.contacts;

/** size options besides the real ones */
export const HELP_SIZE = "help";
export const MEASURE_SIZE = "measure";
export const SIZE_LABEL: Record<string, T2> = {
  [HELP_SIZE]: { ru: "Подберите мне", kz: "Таңдап беріңіз" },
  [MEASURE_SIZE]: { ru: "По моим меркам", kz: "Өз өлшемім бойынша" },
  Стандарт: { ru: "Стандарт", kz: "Стандарт" },
};

/** TAPULI payment options on /checkout (2026-12-09, client: «Оплата епл пей та гугл пей та поруч накладений платіж»).
 *  card → acquiring page (src/lib/acquiring.ts), cod → pay at Nova Poshta on delivery. */
export const PAYMENTS: { id: "card" | "cod"; label: T2; note: T2 }[] = [
  { id: "card", label: { ru: "Apple Pay / Google Pay" }, note: { ru: "Онлайн-оплата карткою — швидко й безпечно" } },
  { id: "cod", label: { ru: "Накладений платіж" }, note: { ru: "Оплата при отриманні у Новій пошті (+ комісія перевізника)" } },
];
