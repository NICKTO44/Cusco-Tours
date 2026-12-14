export const revalidate = 60

import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { getTours } from "@/lib/queries";
import { TOURS } from "@/data/tours";
import { TourCard } from "@/components/tours/TourCard";
import { FadeIn } from "@/components/ui/FadeIn";
import type { Metadata } from "next";
import { pickLocale } from "@/lib/pickLocale";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const base = "https://cuscomasccatour.com";
  const isEs = locale === "es";

  const title = pickLocale(locale, {
    es: "Tours en Cusco, Perú | Machu Picchu, Montaña de Colores, Valle Sagrado",
    en: "Tours in Cusco, Peru | Machu Picchu, Rainbow Mountain, Sacred Valley",
    pt: "Tours em Cusco, Peru | Machu Picchu, Montanha Colorida, Vale Sagrado",
  });

  const description = pickLocale(locale, {
    es: "Descubre los mejores tours en Cusco: Machu Picchu, Montaña de Colores, Glaciar Quelccaya, Valle Sagrado y City Tour. Guías bilingües, transporte incluido. Desde $25 USD.",
    en: "Discover the best tours in Cusco: Machu Picchu, Rainbow Mountain, Quelccaya Glacier, Sacred Valley and City Tour. Bilingual guides, transport included. From $25 USD.",
    pt: "Descubra os melhores tours em Cusco: Machu Picchu, Montanha Colorida, Geleira Quelccaya, Vale Sagrado e City Tour. Guias bilíngues, transporte incluído. A partir de $25 USD.",
  });

  const keywords = isEs
    ? [
        "tours en Cusco",
        "tours Cusco Perú",
        "tour Machu Picchu desde Cusco",
        "Montaña de Colores tour",
        "Glaciar Quelccaya tour",
        "Valle Sagrado tour",
        "City Tour Cusco",
        "tours baratos Cusco",
        "agencia tours Cusco",
        "tours con guía bilingüe Cusco",
      ]
    : [
        "tours in Cusco Peru",
        "Cusco tour packages",
        "Machu Picchu day tour from Cusco",
        "Rainbow Mountain tour Cusco",
        "Quelccaya Glacier tour",
        "Sacred Valley tour Cusco",
        "Cusco city tour",
        "budget tours Cusco",
        "bilingual guide tours Cusco",
        "best tours Cusco Peru",
      ];

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: `${base}/${locale}/tours`,
      languages: {
        es: `${base}/es/tours`,
        en: `${base}/en/tours`,
        pt: `${base}/pt/tours`,
        "x-default": `${base}/es/tours`,
      },
    },
    openGraph: {
      type: "website",
      locale: pickLocale(locale, { es: "es_PE", en: "en_US", pt: "pt_BR" }),
      alternateLocale: ["es_PE", "en_US", "pt_BR"].filter((l) => l !== pickLocale(locale, { es: "es_PE", en: "en_US", pt: "pt_BR" })),
      url: `${base}/${locale}/tours`,
      siteName: "Mascca Tours Cusco",
      title,
      description,
      images: [
        {
          url: `${base}/og-image.jpg`,
          width: 1200,
          height: 630,
          alt: pickLocale(locale, {
            es: "Tours en Cusco Perú — Mascca Tours",
            en: "Tours in Cusco Peru — Mascca Tours",
            pt: "Tours em Cusco, Peru — Mascca Tours",
          }),
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${base}/og-image.jpg`],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large" },
    },
  };
}

export default async function ToursPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("tours");
  const base = "https://cuscomasccatour.com";

  let tours = await getTours();
  if (!tours || tours.length === 0) tours = TOURS;

  // Breadcrumb Schema.org — ayuda a Google a mostrar la ruta en resultados
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: pickLocale(locale, { es: "Inicio", en: "Home", pt: "Início" }),
        item: `${base}/${locale}`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: pickLocale(locale, { es: "Tours en Cusco", en: "Tours in Cusco", pt: "Tours em Cusco" }),
        item: `${base}/${locale}/tours`,
      },
    ],
  };

  // ItemList Schema.org — lista de tours para Google
  const toursListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: pickLocale(locale, { es: "Tours en Cusco, Perú", en: "Tours in Cusco, Peru", pt: "Tours em Cusco, Peru" }),
    description: pickLocale(locale, {
      es: "Lista de tours disponibles en Cusco con Mascca Tours",
      en: "List of available tours in Cusco with Mascca Tours",
      pt: "Lista de tours disponíveis em Cusco com a Mascca Tours",
    }),
    numberOfItems: tours.length,
    itemListElement: tours.map((tour: any, i: number) => ({
      "@type": "ListItem",
      position: i + 1,
      name: tour.name,
      url: `${base}/${locale}/tours/${tour.slug}`,
    })),
  };

  const [heroMain, heroSub] = t("heroTitle").split("|").map((part: string) => part.trim());

  return (
    <div className="bg-earth-50 py-10 md:py-14">
      {/* Schema.org */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(toursListSchema) }}
      />

      <div className="mx-auto max-w-6xl px-4">
        <FadeIn>
          {/* Encabezado centrado: "TÍTULO | SUBTÍTULO" + palabras clave (pedido del cliente) */}
          <div className="mx-auto max-w-5xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-jungle-600/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-jungle-600">
              <span className="h-1.5 w-1.5 rounded-full bg-gold-500" aria-hidden="true" />
              {t("pageTitle")}
            </span>

            <h1 className="mt-4 font-display font-bold leading-[1.08] text-jungle-700">
              <span className="block text-4xl sm:text-5xl lg:text-[3.6rem]">{heroMain}</span>
              {heroSub && (
                <span className="mt-3 block font-sans text-sm font-semibold uppercase tracking-[0.2em] text-gold-600 sm:text-base">
                  {heroSub}
                </span>
              )}
            </h1>

            <p className="mx-auto mt-6 max-w-4xl text-lg leading-relaxed text-earth-700">
              {t("heroKeywords")}
            </p>
          </div>
        </FadeIn>

        <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {tours.map((tour: any) => (
            <FadeIn key={tour.slug}>
              <TourCard tour={tour} />
            </FadeIn>
          ))}
        </div>
      </div>
    </div>
  );
}