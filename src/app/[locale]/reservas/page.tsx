export const revalidate = 60

import { Suspense } from "react";
import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { ReservationForm } from "@/components/reservations/ReservationForm";
import { FadeIn } from "@/components/ui/FadeIn";
import { getTours, getMobilityRoutes } from "@/lib/queries";
import { TOURS } from "@/data/tours";
import { PRIVATE_ROUTES } from "@/data/mobility";
import type { Metadata } from "next";
import { pickLocale } from "@/lib/pickLocale";
import { localeUrl, seoAlternates } from "@/lib/seo";


type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const isEs = locale === "es";
  return {
    title: { absolute: pickLocale(locale, { es: "Reservas Online | Cusco Mascca Tours", en: "Book Online | Cusco Mascca Tours", pt: "Reservas Online | Cusco Mascca Tours" }) },
    description: pickLocale(locale, {
      es: "Reserva tu tour o movilidad privada en Cusco. Paga con PayPal o confirma por WhatsApp. Proceso rápido, seguro y sin cargos ocultos.",
      en: "Book your Cusco tour or private transfer online. Pay with PayPal or confirm via WhatsApp. Fast, secure, no hidden fees.",
      pt: "Reserve seu tour ou transporte privado em Cusco. Pague com PayPal ou confirme pelo WhatsApp. Rápido, seguro e sem taxas ocultas.",
    }),
    alternates: seoAlternates(locale, "/reservas"),
  };
}
export default async function ReservationsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("reservations");

  let tours = await getTours();
  if (!tours || tours.length === 0) tours = TOURS;

  let sanityRoutes = await getMobilityRoutes();

  return (
    <div className="bg-earth-100/40 py-14 md:py-20">
      <div className="mx-auto max-w-6xl px-4">
        <FadeIn>
          <h1 className="font-display text-4xl font-bold text-jungle-800 md:text-5xl">
            {t("title")}
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-earth-700">{t("subtitle")}</p>
        </FadeIn>
        <FadeIn delay={0.06} className="mt-12 rounded-2xl border border-earth-200 bg-white p-6 shadow-lg md:p-10">
          <Suspense fallback={<div className="text-earth-500 text-sm">Cargando...</div>}>
            <ReservationForm
              sanityTours={tours}
              sanityRoutes={sanityRoutes?.length > 0 ? sanityRoutes : null}
              locale={locale}
            />
          </Suspense>
        </FadeIn>
      </div>
    </div>
  );
}