export const revalidate = 60

import { setRequestLocale } from "next-intl/server";
import { getLocale, getTranslations } from "next-intl/server";
import { pickLocale } from "@/lib/pickLocale";
import { localeUrl, seoAlternates } from "@/lib/seo";
import {
  MOBILITY_INTRO,
  PRIVATE_ROUTES,
  VEHICLES,
  getMinPriceForRoute,
} from "@/data/mobility";
import { getMobilityRoutes } from "@/lib/queries";
import { BookingButtons } from "@/components/booking/BookingButtons";
import { FadeIn } from "@/components/ui/FadeIn";
import type { Metadata } from "next";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const isEs = locale === "es";
  return {
    title: { absolute: pickLocale(locale, {
      es: "Taxi VIP y Movilidad Privada en Cusco | Mascca Tours",
      en: "VIP Taxi & Private Transfer Cusco | Mascca Tours",
      pt: "Táxi VIP e Transporte Privado em Cusco | Mascca Tours",
    }) },
    description: pickLocale(locale, {
      es: "Servicio de taxi VIP y movilidad privada en Cusco: aeropuerto, Valle Sagrado, Ollantaytambo y más. Flota propia, 24/7, sin cargos ocultos.",
      en: "VIP taxi and private transfers in Cusco: airport, Sacred Valley, Ollantaytambo and more. Own fleet, 24/7, no hidden fees.",
      pt: "Táxi VIP e traslados privados em Cusco: aeroporto, Vale Sagrado, Ollantaytambo e mais. Frota própria, 24/7, sem taxas ocultas.",
    }),
    alternates: seoAlternates(locale, "/movilidad-privada"),
  };
}
export default async function MobilityPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("mobility");
  const activeLocale = await getLocale();
  const intro = pickLocale(activeLocale, MOBILITY_INTRO);
  // "TÍTULO PRINCIPAL | SUBTÍTULO" → dos líneas con distinto peso visual
  const [titleMain, titleSub] = t("pageTitle").split("|").map((part) => part.trim());
  // Párrafos del cliente: 1) frase destacada, 2) entrada, 3+) detalle y cierre
  const [tagline, lead, ...details] = intro.split("\n\n");

  const sanityRoutes = await getMobilityRoutes();
  const useSanity = sanityRoutes && sanityRoutes.length > 0;

  return (
    <div className="bg-earth-50 py-10 md:py-14">
      <div className="mx-auto max-w-6xl px-4">
        <FadeIn>
          <section>
            {/* Encabezado centrado */}
            <div className="mx-auto max-w-5xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full bg-jungle-600/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-jungle-600">
                <span className="h-1.5 w-1.5 rounded-full bg-gold-500" aria-hidden="true" />
                {t("badge")}
              </span>

              <h1 className="mt-4 font-display font-bold leading-[1.08] text-jungle-700">
                <span className="block text-4xl sm:text-5xl lg:text-[3.6rem]">{titleMain}</span>
                {titleSub && (
                  <span className="mt-3 block font-sans text-sm font-semibold uppercase tracking-[0.2em] text-gold-600 sm:text-base">
                    {titleSub}
                  </span>
                )}
              </h1>

              {tagline && (
                <p className="mt-6 flex items-center justify-center gap-3 text-sm font-semibold uppercase tracking-wider text-jungle-600 sm:text-base">
                  <span className="hidden h-px w-10 bg-gold-500 sm:block" aria-hidden="true" />
                  <span>{tagline}</span>
                  <span className="hidden h-px w-10 bg-gold-500 sm:block" aria-hidden="true" />
                </p>
              )}

              {lead && (
                <p className="mx-auto mt-4 max-w-4xl text-lg leading-relaxed text-earth-700">{lead}</p>
              )}

              <BookingButtons serviceLabel={t("title")} className="mt-6 sm:justify-center" />
            </div>

            {/* Flota completa (sin recortar) + resto de la descripción */}
            <div className="mt-10 overflow-hidden rounded-3xl border border-earth-200 bg-white shadow-xl shadow-earth-900/5">
              <div className="px-4 pt-8 sm:px-10 sm:pt-10">
                <img
                  src="/cars.jpg"
                  alt={`${t("badge")} — Cusco Mascca Tours`}
                  width={1550}
                  height={328}
                  className="h-auto w-full [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]"
                />
              </div>
              {details.length > 0 && (
                <div className="mt-6 grid gap-6 border-t border-earth-100 p-6 sm:p-10 md:grid-cols-2 md:items-center md:gap-10">
                  {details.map((paragraph, i) => (
                    <p
                      key={i}
                      className={
                        i === details.length - 1 && details.length > 1
                          ? "border-l-4 border-gold-500 pl-5 font-display text-xl italic leading-snug text-jungle-700"
                          : "text-lg leading-relaxed text-earth-700"
                      }
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              )}
            </div>
          </section>
        </FadeIn>

        {/* Título de la flota */}
        <h2 className="mt-16 font-display text-2xl font-bold text-jungle-700 md:text-3xl">
          {t("badge")}
        </h2>

     {/* FLOTA DE VEHÍCULOS */}
<div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
  {[
    { src: "/auto1.jpg", label: "Geely", pax: "6 pax" },
    { src: "/auto2.jpg", label: "Staria", pax: "10 pax" },
    { src: "/auto3.jpg", label: "Renault", pax: "15 pax" },
    { src: "/auto4.webp", label: "Sprinter", pax: "20 pax" },
  ].map((v) => (
    <div key={v.label} className="flex flex-col items-center rounded-2xl border border-earth-200 bg-white p-4 shadow-sm">
      <img
        src={v.src}
        alt={v.label}
        className="h-28 w-full object-contain"
      />
      <p className="mt-3 font-display font-semibold text-earth-900">{v.label}</p>
      <p className="text-xs text-earth-500">{v.pax}</p>
    </div>
  ))}
</div>

        {/* Título de rutas */}
        <h2 className="mt-16 font-display text-2xl font-bold text-jungle-700 md:text-3xl">
          {t("routesTitle")}
        </h2>

        <div className="mt-6 space-y-6">
          {useSanity
            ? sanityRoutes.map((route: any, i: number) => {
                const prices = [
                  route.priceGeely,
                  route.priceStaria,
                  route.priceRenault,
                  route.priceSprinter,
                ].filter(Boolean);
                const min = prices.length > 0 ? Math.min(...prices) : null;
                const name = pickLocale(activeLocale, {
                  es: route.nameEs,
                  en: route.nameEn || null,
                  pt: route.namePt || null,
                });
                const desc = pickLocale(activeLocale, {
                  es: route.descEs,
                  en: route.descEn || null,
                  pt: route.descPt || null,
                });

                return (
                  <FadeIn key={route.routeId} delay={i * 0.05}>
                    <div className="rounded-2xl border border-earth-200 bg-white p-6 shadow-md">
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <h2 className="font-display text-xl font-semibold text-earth-900">
                            {name}
                          </h2>
                          {desc && (
                            <p className="mt-2 text-earth-600">{desc}</p>
                          )}
                        </div>
                        <p className="shrink-0 text-lg font-bold text-gold-600">
                          {min != null ? t("fromUsd", { amount: min }) : "—"}
                        </p>
                      </div>
                      <div className="mt-6 overflow-x-auto rounded-xl border border-earth-100 bg-earth-50/80">
                        <table className="w-full min-w-[520px] text-sm">
                          <thead>
                            <tr className="border-b border-earth-200 text-left text-earth-600">
                              <th className="px-3 py-2 font-semibold">{t("vehicleColumn")}</th>
                              <th className="px-3 py-2 font-semibold">Geely (6 pax)</th>
                              <th className="px-3 py-2 font-semibold">Staria (10 pax)</th>
                              <th className="px-3 py-2 font-semibold">Renault (15 pax)</th>
                              <th className="px-3 py-2 font-semibold">Sprinter (19 pax)</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td className="px-3 py-2 text-earth-500">{t("priceUsd")}</td>
                              <td className="px-3 py-2 font-semibold text-earth-900">${route.priceGeely ?? "—"}</td>
                              <td className="px-3 py-2 font-semibold text-earth-900">${route.priceStaria ?? "—"}</td>
                              <td className="px-3 py-2 font-semibold text-earth-900">${route.priceRenault ?? "—"}</td>
                              <td className="px-3 py-2 font-semibold text-earth-900">${route.priceSprinter ?? "—"}</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                      <div className="mt-6 border-t border-earth-100 pt-6">
                        <BookingButtons serviceLabel={name} />
                      </div>
                    </div>
                  </FadeIn>
                );
              })
            : PRIVATE_ROUTES.map((route, i) => {
                const min = getMinPriceForRoute(route.id);
                return (
                  <FadeIn key={route.id} delay={i * 0.05}>
                    <div className="rounded-2xl border border-earth-200 bg-white p-6 shadow-md">
                      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <h2 className="font-display text-xl font-semibold text-earth-900">
                            {t(`routes.${route.id}.name`)}
                          </h2>
                          <p className="mt-2 text-earth-600">
                            {t(`routes.${route.id}.desc`)}
                          </p>
                        </div>
                        <p className="shrink-0 text-lg font-bold text-gold-600">
                          {min != null ? t("fromUsd", { amount: min }) : "—"}
                        </p>
                      </div>
                      <div className="mt-6 overflow-x-auto rounded-xl border border-earth-100 bg-earth-50/80">
                        <table className="w-full min-w-[520px] text-sm">
                          <thead>
                            <tr className="border-b border-earth-200 text-left text-earth-600">
                              <th className="px-3 py-2 font-semibold">{t("vehicleColumn")}</th>
                              {VEHICLES.map((v) => (
                                <th key={v.id} className="px-3 py-2 font-semibold">
                                  {t(`vehicles.${v.id}.short`)}
                                </th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <td className="px-3 py-2 text-earth-500">{t("priceUsd")}</td>
                              {VEHICLES.map((v) => (
                                <td key={v.id} className="px-3 py-2 font-semibold text-earth-900">
                                  ${route.pricesUsd[v.id] ?? "—"}
                                </td>
                              ))}
                            </tr>
                          </tbody>
                        </table>
                      </div>
                      <div className="mt-6 border-t border-earth-100 pt-6">
                        <BookingButtons serviceLabel={t(`routes.${route.id}.name`)} />
                      </div>
                    </div>
                  </FadeIn>
                );
              })}
        </div>
      </div>
    </div>
  );
}