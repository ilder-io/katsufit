// ============================================================
// PRODUCTOS — reemplaza con datos reales de tu catálogo
// ============================================================

export interface Product {
  id: string;
  name: string;
  brand: string;
  tier: string;
  tierLabel: string;
  presentation: string;
  servings: string;
  price: number;
  priceOriginal?: number;
  currency: string;
  benefits: string[];
  badge?: string;
  popular?: boolean;
  gradient: string;
  accentColor: string;
  whatsappMessage: string;
}

export const products: Product[] = [
  {
    id: "on-creatina-elite",
    name: "Creatina Monohidratada",
    brand: "Optimum Nutrition",
    tier: "elite",
    tierLabel: "🥇 Gama Elite",
    presentation: "Micronizada 300g",
    servings: "60 servicios",
    price: 89,
    priceOriginal: 119,
    currency: "S/",
    benefits: [
      "Micronizada para máxima absorción",
      "Pureza clínica 99.9%",
      "Sin azúcar ni calorías",
      "Certificada Informed Sport",
    ],
    badge: "Más vendido",
    popular: true,
    gradient: "from-yellow-900/80 to-zinc-950",
    accentColor: "#ff9700",
    whatsappMessage: "Hola! Quiero comprar la Creatina Optimum Nutrition (Gama Elite). ¿Tienen stock disponible?",
  },
  {
    id: "applied-creatina-premium",
    name: "Creatina Monohidratada",
    brand: "Applied Nutrition",
    tier: "premium",
    tierLabel: "🥈 Gama Premium",
    presentation: "250g",
    servings: "50 servicios",
    price: 69,
    priceOriginal: 89,
    currency: "S/",
    benefits: [
      "Fórmula premium europea",
      "Alta solubilidad en agua",
      "Sin aditivos artificiales",
      "Ideal para carga y mantenimiento",
    ],
    badge: "Oferta",
    gradient: "from-slate-800/80 to-zinc-950",
    accentColor: "#94a3b8",
    whatsappMessage: "Hola! Me interesa la Creatina Applied Nutrition (Gama Premium). ¿Cuál es el precio actual?",
  },
  {
    id: "universal-creatina-pro",
    name: "Creatina Monohidratada",
    brand: "Universal Nutrition",
    tier: "profesional",
    tierLabel: "🥉 Gama Profesional",
    presentation: "400g",
    servings: "80 servicios",
    price: 79,
    currency: "S/",
    benefits: [
      "Marca clásica de más de 40 años",
      "Mayor rendimiento ATP",
      "Voluminización muscular",
      "Confianza de atletas profesionales",
    ],
    gradient: "from-amber-900/80 to-zinc-950",
    accentColor: "#d97706",
    whatsappMessage: "Hola! Quiero info sobre la Creatina Universal Nutrition (Gama Profesional).",
  },
  {
    id: "ronnie-creatina-fuerza",
    name: "Creatina Monohidratada",
    brand: "Ronnie Coleman",
    tier: "fuerza",
    tierLabel: "🏋️ Gama Fuerza",
    presentation: "500g",
    servings: "100 servicios",
    price: 99,
    priceOriginal: 129,
    currency: "S/",
    benefits: [
      "Desarrollada por el legendario Ronnie Coleman",
      "Fórmula de fuerza máxima",
      "Para powerlifting y culturismo",
      "Regeneración muscular acelerada",
    ],
    badge: "Power",
    gradient: "from-red-900/80 to-zinc-950",
    accentColor: "#dc2626",
    whatsappMessage: "Hola! Me interesa la Creatina Ronnie Coleman (Gama Fuerza). ¿Tienen disponible?",
  },
  {
    id: "dragon-creatina-smart",
    name: "Creatina Monohidratada",
    brand: "Dragon Pharma",
    tier: "smart",
    tierLabel: "💰 Gama Smart",
    presentation: "300g",
    servings: "60 servicios",
    price: 55,
    currency: "S/",
    benefits: [
      "Mejor relación calidad-precio",
      "Laboratorio certificado",
      "Ideal para iniciantes y avanzados",
      "Alta pureza garantizada",
    ],
    badge: "Mejor precio",
    gradient: "from-purple-900/80 to-zinc-950",
    accentColor: "#9333ea",
    whatsappMessage: "Hola! Quiero la Creatina Dragon Pharma (Gama Smart). ¿Cuánto cuesta el envío?",
  },
];
