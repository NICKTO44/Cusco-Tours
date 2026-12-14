/**
 * Elige el texto según el idioma activo.
 * Si falta el portugués usa el inglés; si falta el inglés usa el español.
 */
export function pickLocale<T>(
  locale: string,
  values: { es: T; en?: T | null; pt?: T | null }
): T {
  if (locale === "pt") return (values.pt ?? values.en ?? values.es) as T;
  if (locale === "en") return (values.en ?? values.es) as T;
  return values.es;
}
