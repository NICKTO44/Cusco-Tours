import type { MetadataRoute } from "next";
import { getTours } from "@/lib/queries";
import { SEO_LOCALES, languageAlternates, localeUrl } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const locales = SEO_LOCALES;
  const now = new Date();

  // Páginas estáticas
  const staticRoutes = [
    { path: "",                    priority: 1.0, changeFreq: "weekly"  as const },
    { path: "/tours",              priority: 0.9, changeFreq: "weekly"  as const },
    { path: "/movilidad-privada",  priority: 0.9, changeFreq: "monthly" as const },
    { path: "/galeria",            priority: 0.6, changeFreq: "monthly" as const },
    { path: "/preguntas-frecuentes", priority: 0.7, changeFreq: "monthly" as const },
    { path: "/machu-picchu-tips",  priority: 0.6, changeFreq: "monthly" as const },
    { path: "/contacto",           priority: 0.8, changeFreq: "monthly" as const },
    { path: "/reservas",           priority: 0.9, changeFreq: "monthly" as const },
  ];

  const staticEntries = locales.flatMap((locale) =>
    staticRoutes.map(({ path, priority, changeFreq }) => ({
      url: localeUrl(locale, path),
      lastModified: now,
      changeFrequency: changeFreq,
      priority,
      alternates: {
        languages: languageAlternates(path),
      },
    }))
  );

  // Páginas dinámicas de tours desde Sanity
  let tourEntries: MetadataRoute.Sitemap = [];
  try {
    const tours = await getTours();
    if (tours?.length) {
      tourEntries = locales.flatMap((locale) =>
        tours.map((tour: any) => ({
          url: localeUrl(locale, `/tours/${tour.slug}`),
          lastModified: now,
          changeFrequency: "weekly" as const,
          priority: 0.85,
          alternates: {
            languages: languageAlternates(`/tours/${tour.slug}`),
          },
        }))
      );
    }
  } catch (e) {
    console.error("Sitemap: error fetching tours from Sanity", e);
  }

  return [...staticEntries, ...tourEntries];
}