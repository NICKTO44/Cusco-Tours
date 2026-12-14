import type { PrivateRoute, Vehicle } from "@/types";

/** Intro copy — source of truth per client brief (bilingual). */
export const MOBILITY_INTRO = {
  es: "VIAJA POR CUSCO CON COMODIDAD, SEGURIDAD Y CONFIANZA.\n\nEn Cusco Mascca Tours ofrecemos transporte privado desde y hacia el Aeropuerto de Cusco, hoteles, Valle Sagrado de los Incas y principales destinos turísticos del Perú.\n\nDisfruta de traslados privados personalizados, vehículos modernos, conductores profesionales y atención las 24 horas, los 7 días de la semana.\n\nTu viaje comienza con nosotros. Transporte privado a tu medida, desde tu llegada a Cusco hasta cada destino de tu aventura.",
  en: "TRAVEL AROUND CUSCO WITH COMFORT, SAFETY AND CONFIDENCE.\n\nAt Cusco Mascca Tours, we provide private transportation to and from Cusco Airport, hotels, the Sacred Valley of the Incas and major tourist destinations in Peru.\n\nEnjoy personalized private transfers, modern vehicles, professional drivers and 24/7 service.\n\nYour journey starts with us. Private transportation tailored to your travel needs.",
  pt: "VIAJE POR CUSCO COM CONFORTO, SEGURANÇA E CONFIANÇA.\n\nNa Cusco Mascca Tours, oferecemos transporte privado de e para o Aeroporto de Cusco, hotéis, Vale Sagrado dos Incas e os principais destinos turísticos do Peru.\n\nDesfrute de traslados privados personalizados, veículos modernos, motoristas profissionais e atendimento 24 horas por dia, 7 dias por semana.\n\nSua viagem começa conosco. Transporte privado personalizado para sua aventura.",
} as const;

export const VEHICLES: Vehicle[] = [
  {
    id: "geely-shaniao",
    passengers: 6,
    luggage: 6,
    image: "/auto1.jpg",
  },
  {
    id: "staria-sbc",
    passengers: 10,
    luggage: 10,
    image: "/auto2.jpg",
  },
  {
    id: "renault-master",
    passengers: 15,
    luggage: 10,
    image: "/auto3.jpg",
  },
  {
    id: "sprinter",
    passengers: 19,
    luggage: 15,
    image: "/auto4.webp",
  },
];

export const PRIVATE_ROUTES: PrivateRoute[] = [
  {
    id: "airport-hotel-cusco",
    pricesUsd: {
      "geely-shaniao": 10,
      "staria-sbc": 20,
      "renault-master": 40,
      sprinter: 50,
    },
  },
  {
    id: "airport-poroy",
    pricesUsd: {
      "geely-shaniao": 25,
      "staria-sbc": 40,
      "renault-master": 60,
      sprinter: 80,
    },
  },
  {
    id: "airport-ollantaytambo",
    pricesUsd: {
      "geely-shaniao": 80,
      "staria-sbc": 120,
      "renault-master": 150,
      sprinter: 180,
    },
  },
  {
    id: "city-tour-5h",
    pricesUsd: {
      "geely-shaniao": 80,
      "staria-sbc": 120,
      "renault-master": 150,
      sprinter: 180,
    },
  },
  {
    id: "city-tour-pisac-9h",
    pricesUsd: {
      "geely-shaniao": 120,
      "staria-sbc": 180,
      "renault-master": 200,
      sprinter: 250,
    },
  },
  {
    id: "laguna-humantay",
    pricesUsd: {
      "geely-shaniao": 180,
      "staria-sbc": 230,
      "renault-master": 250,
      sprinter: 280,
    },
  },
  {
    id: "puente-qeswachaka-4-lagos",
    pricesUsd: {
      "geely-shaniao": 180,
      "staria-sbc": 220,
      "renault-master": 250,
      sprinter: 280,
    },
  },
  {
    id: "maras-moray-ruta-movilidad",
    pricesUsd: {
      "geely-shaniao": 150,
      "staria-sbc": 180,
      "renault-master": 200,
      sprinter: 230,
    },
  },
];

export function getRouteById(id: string): PrivateRoute | undefined {
  return PRIVATE_ROUTES.find((r) => r.id === id);
}

export function getMobilityPrice(routeId: string, vehicleId: string): number | null {
  const route = getRouteById(routeId);
  if (!route) return null;
  const n = route.pricesUsd[vehicleId];
  return typeof n === "number" ? n : null;
}

export function getMinPriceForRoute(routeId: string): number | null {
  const route = getRouteById(routeId);
  if (!route) return null;
  const vals = Object.values(route.pricesUsd);
  if (!vals.length) return null;
  return Math.min(...vals);
}
