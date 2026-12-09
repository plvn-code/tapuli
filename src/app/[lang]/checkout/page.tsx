import type { Metadata } from "next";
import { Suspense } from "react";
import { CheckoutForm } from "./CheckoutForm";
import { langOf, tr } from "@/lib/i18n";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return { title: tr(langOf(lang), "Оформление заказа", "Тапсырыс беру"), robots: { index: false } };
}

export default function Page() {
  return (
    <Suspense>
      <CheckoutForm />
    </Suspense>
  );
}
