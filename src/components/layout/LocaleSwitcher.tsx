"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/routing";
import type { Locale } from "@/types";

const locales: Locale[] = ["es", "en", "pt"];

const LABELS: Record<Locale, string> = {
  es: "Español",
  en: "English",
  pt: "Português",
};

/** Banderas pequeñas en SVG (los emojis de bandera no se ven en Windows). */
function Flag({ locale }: { locale: Locale }) {
  const common = {
    width: 22,
    height: 15,
    viewBox: "0 0 30 20",
    "aria-hidden": true,
    className: "block rounded-[3px] shadow-sm ring-1 ring-black/10",
  } as const;

  if (locale === "es") {
    // Perú
    return (
      <svg {...common}>
        <rect width="10" height="20" fill="#D91023" />
        <rect x="10" width="10" height="20" fill="#FFFFFF" />
        <rect x="20" width="10" height="20" fill="#D91023" />
      </svg>
    );
  }

  if (locale === "en") {
    // Estados Unidos (simplificada)
    return (
      <svg {...common}>
        <rect width="30" height="20" fill="#FFFFFF" />
        {[0, 2, 4, 6, 8, 10, 12].map((i) => (
          <rect key={i} y={i * (20 / 13)} width="30" height={20 / 13} fill="#B22234" />
        ))}
        <rect width="13" height={(20 / 13) * 7} fill="#3C3B6E" />
      </svg>
    );
  }

  // Brasil
  return (
    <svg {...common}>
      <rect width="30" height="20" fill="#009C3B" />
      <polygon points="15,2.5 27,10 15,17.5 3,10" fill="#FFDF00" />
      <circle cx="15" cy="10" r="4.2" fill="#002776" />
    </svg>
  );
}

type Props = {
  /** Light styling for use on dark / transparent navbar over hero */
  overDark?: boolean;
};

export function LocaleSwitcher({ overDark = false }: Props) {
  const locale = useLocale() as Locale;
  const router = useRouter();
  const pathname = usePathname();

  return (
    <div
      className={`flex rounded-full border p-0.5 text-xs font-semibold backdrop-blur ${
        overDark
          ? "border-white/30 bg-black/25 text-white shadow-none"
          : "border-earth-200 bg-white/80 shadow-sm"
      }`}
    >
      {locales.map((loc) => (
        <button
          key={loc}
          type="button"
          onClick={() => router.replace(pathname, { locale: loc })}
          className={`rounded-full px-1.5 py-1 transition ${
            locale === loc
              ? overDark
                ? "bg-white text-earth-900"
                : "bg-jungle-600 text-white"
              : overDark
                ? "text-white/85 hover:text-white"
                : "text-earth-600 hover:text-earth-900"
          }`}
          aria-pressed={locale === loc}
          aria-label={LABELS[loc]}
          title={LABELS[loc]}
        >
          <Flag locale={loc} />
        </button>
      ))}
    </div>
  );
}
