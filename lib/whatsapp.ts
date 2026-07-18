// ============================================================
// WHATSAPP UTILITIES
// ============================================================

import { brand } from "@/data/brand";

/**
 * Genera un enlace de WhatsApp con mensaje prellenado.
 * @param message - Texto del mensaje (opcional, usa mensaje por defecto)
 * @param phone   - Número de teléfono en formato internacional sin '+' (opcional)
 */
export function getWhatsAppUrl(message?: string, phone?: string): string {
  const number = phone ?? brand.whatsapp;
  const defaultMessage =
    "Hola KATSU FIT! Me interesa comprar Creatina Premium. ¿Pueden asesorarme?";
  const text = encodeURIComponent(message ?? defaultMessage);
  return `https://wa.me/${number}?text=${text}`;
}

/**
 * Mensajes prellenados por contexto de CTA
 */
export const waMessages = {
  hero: "Hola KATSU FIT! Quiero comprar mi Creatina Premium. ¿Qué marcas tienen disponibles?",
  products: "Hola! Vi sus productos en la web y quiero hacer un pedido. ¿Pueden asesorarme?",
  comparison:
    "Hola KATSU FIT! Quiero empezar a tomar creatina y necesito orientación. ¿Cuál me recomiendan?",
  whyUs:
    "Hola! Me gustaría comprar en KATSU FIT. ¿Cuáles son sus formas de pago y tiempos de entrega?",
  testimonials:
    "Hola KATSU FIT! Vi los resultados de sus clientes y quiero obtener los mismos. ¿Cómo empiezo?",
  faq: "Hola! Tengo algunas dudas sobre la creatina. ¿Pueden ayudarme a elegir la correcta?",
  affiliates:
    "Hola KATSU FIT! Me interesa unirme al programa de afiliados/referidos. ¿Cómo funciona?",
  finalCta:
    "Hola KATSU FIT! Quiero aumentar mi rendimiento y estoy listo para comprar. ¿Me pueden asesorar?",
  problem:
    "Hola! Llevo tiempo sin ver resultados en el gym. Quiero probar la creatina. ¿Cuál me recomiendan?",
  float: "Hola KATSU FIT! Quiero información sobre sus productos de creatina.",
};
