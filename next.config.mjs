import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

// Slugs antiguos de tours (Google aún los tiene guardados y daban 404) → slug actual
const OLD_TOUR_SLUGS = {
  "glaciar-de-quelccaya": "glaciar-de-quelccaya-tour-de-aventura-al-glaciar-tropical-mas-grande-del-mundo",
  "choquequirao-4-dias-3-noches": "choquequirao-trek-4-dias-3-noches-caminata-desde-cusco-cusco-mascca-tours",
  "city-tour-pisac": "city-tour-pisac-1-dia-cusco-mascca-tours",
  "queswachaca-puente-inca": "tour-puente-inca-q-eswachaka-full-day-desde-cusco-cusco-mascca-tours",
  "machupicchu-1-day": "machupicchu-1-day-tour-completo-desde-cusco",
  "lago-titicaca-puno-3-dias-2-noche": "lago-titicaca-puno-3-dias-2-noches-desde-cusco-en-transporte-privado-cusco-mascca-tours",
};

const nextConfig = {
  async redirects() {
    return Object.entries(OLD_TOUR_SLUGS).flatMap(([oldSlug, newSlug]) => [
      { source: `/tours/${oldSlug}`, destination: `/tours/${newSlug}`, permanent: true },
      { source: `/es/tours/${oldSlug}`, destination: `/tours/${newSlug}`, permanent: true },
      { source: `/:locale(en|pt)/tours/${oldSlug}`, destination: `/:locale/tours/${newSlug}`, permanent: true },
    ]);
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
        pathname: "/**",
      },
    ],
  },
};

export default withNextIntl(nextConfig);
