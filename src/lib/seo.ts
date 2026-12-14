/**
 * URLs públicas para SEO.
 *
 * Con `localePrefix: "as-needed"` el español (idioma por defecto) va SIN prefijo:
 *   es → https://cuscomasccatour.com/tours
 *   en → https://cuscomasccatour.com/en/tours
 *   pt → https://cuscomasccatour.com/pt/tours
 * Las URLs con /es redirigen (307), así que nunca deben usarse como canonical,
 * hreflang ni en el sitemap.
 */
export const SITE_URL = "https://cuscomasccatour.com";

export const SEO_LOCALES = ["es", "en", "pt"] as const;

/** URL pública de una ruta en un idioma. `path` empieza con "/" o es "" para el inicio. */
export function localeUrl(locale: string, path = ""): string {
  const cleanPath = path === "/" ? "" : path;
  const prefix = locale === "es" ? "" : `/${locale}`;
  return `${SITE_URL}${prefix}${cleanPath}` || SITE_URL;
}

/** hreflang de una ruta en los 3 idiomas + x-default (español). */
export function languageAlternates(path = "") {
  return {
    es: localeUrl("es", path),
    en: localeUrl("en", path),
    pt: localeUrl("pt", path),
    "x-default": localeUrl("es", path),
  };
}

/** Bloque `alternates` de Next.js: canonical propio + hreflang. */
export function seoAlternates(locale: string, path = "") {
  return {
    canonical: localeUrl(locale, path),
    languages: languageAlternates(path),
  };
}
