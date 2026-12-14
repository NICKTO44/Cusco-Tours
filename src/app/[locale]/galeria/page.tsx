export const revalidate = 60

import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";
import { GALLERY_IMAGES } from "@/data/gallery";
import { getGallery } from "@/lib/queries";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { pickLocale } from "@/lib/pickLocale";
import { localeUrl, seoAlternates } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const isEs = locale === "es";
  return {
    title: { absolute: pickLocale(locale, {
      es: "Galería de Fotos — Cusco, Machu Picchu | Mascca Tours",
      en: "Photo Gallery — Cusco, Machu Picchu | Mascca Tours",
      pt: "Galeria de Fotos — Cusco, Machu Picchu | Mascca Tours",
    }) },
    description: pickLocale(locale, {
      es: "Fotos reales de nuestros tours: Machu Picchu, Montaña de Colores, Valle Sagrado y Cusco. Descubre lo que te espera.",
      en: "Real photos from our tours: Machu Picchu, Rainbow Mountain, Sacred Valley and Cusco. See what awaits you.",
      pt: "Fotos reais dos nossos tours: Machu Picchu, Montanha Colorida, Vale Sagrado e Cusco. Descubra o que espera por você.",
    }),
    alternates: seoAlternates(locale, "/galeria"),
  };
}

export default async function GalleryPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const sanityImages = await getGallery();
  const useSanity = sanityImages && sanityImages.length > 0;

  const images = useSanity
    ? sanityImages.map((img: any) => ({
        src: img.image,
        title: img.title,
        category: img.category,
      }))
    : GALLERY_IMAGES.map((img) => ({ src: img.src }));

  return (
    <div className="min-h-screen bg-earth-50">
      <div className="mx-auto max-w-6xl px-4 pt-4 pb-12">
        <GalleryGrid images={images} />
      </div>
    </div>
  );
}