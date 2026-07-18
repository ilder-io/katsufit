// ============================================================
// TESTIMONIOS — reemplaza con testimonios reales verificados
// ============================================================

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string; // Iniciales para avatar generado
  avatarColor: string;
  rating: number;
  result: string;
  text: string;
  weeks?: string;
  verified: boolean;
}

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Carlos M.",
    role: "Powerlifter | Lima",
    avatar: "CM",
    avatarColor: "bg-orange-500",
    rating: 5,
    result: "+15 kg en press banca en 8 semanas",
    text: "Llevo 3 años tomando creatina de distintas marcas. La que me recomendaron en KATSU FIT (Optimum Nutrition) es definitivamente la mejor que he probado. La recuperación entre series mejoró notablemente y el volumen muscular es visible.",
    weeks: "8 semanas de uso",
    verified: true,
  },
  {
    id: "t2",
    name: "Daniela R.",
    role: "CrossFit Athlete | Miraflores",
    avatar: "DR",
    avatarColor: "bg-pink-500",
    rating: 5,
    result: "30% más de energía en WODs",
    text: "Dudaba de tomar creatina siendo mujer, pero el asesor de KATSU FIT me explicó todo con paciencia. Llevo 2 meses con Applied Nutrition y mis tiempos en CrossFit mejoraron muchísimo. Cero retención de líquidos.",
    weeks: "9 semanas de uso",
    verified: true,
  },
  {
    id: "t3",
    name: "Jhon T.",
    role: "Personal Trainer | San Isidro",
    avatar: "JT",
    avatarColor: "bg-blue-500",
    rating: 5,
    result: "La recomiendo a todos mis clientes",
    text: "Como entrenador personal, necesito confiar 100% en los suplementos que recomiendo. KATSU FIT me ofrece productos originales con garantía. La creatina Dragon Pharma es perfecta para mis clientes que inician. Excelente costo-beneficio.",
    weeks: "12 semanas de uso",
    verified: true,
  },
  {
    id: "t4",
    name: "Sebastián V.",
    role: "Culturismo Natural | Surco",
    avatar: "SV",
    avatarColor: "bg-green-500",
    rating: 5,
    result: "+4.5 kg de masa muscular en 3 meses",
    text: "Competidor natural desde hace 2 años. La creatina Ronnie Coleman que conseguí en KATSU FIT transformó mis entrenamientos de fuerza. La atención por WhatsApp es rapidísima y el producto llegó al día siguiente.",
    weeks: "12 semanas de uso",
    verified: true,
  },
  {
    id: "t5",
    name: "Valeria P.",
    role: "Running & Fitness | La Molina",
    avatar: "VP",
    avatarColor: "bg-purple-500",
    rating: 5,
    result: "Tiempos de 5k mejorados en 2 min",
    text: "No pensé que la creatina también ayudara en running, pero los resultados hablan. Mejor recuperación entre entrenamientos y más resistencia. KATSU FIT me asesoró perfectamente y el envío fue súper rápido.",
    weeks: "6 semanas de uso",
    verified: true,
  },
  {
    id: "t6",
    name: "Marco A.",
    role: "Gimnasio Regular | Jesús María",
    avatar: "MA",
    avatarColor: "bg-teal-500",
    rating: 5,
    result: "Rompí mi meseta después de 6 meses",
    text: "Llevaba meses estancado y no sabía qué hacer. Un amigo me recomendó KATSU FIT, hablé por WhatsApp y me orientaron perfectamente. Con la Universal Nutrition rompí mi meseta en 3 semanas. Increíble.",
    weeks: "8 semanas de uso",
    verified: true,
  },
];
