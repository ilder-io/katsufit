"use client";

import { motion } from "framer-motion";
import { MessageCircle, Zap, Clock } from "lucide-react";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import { waMessages } from "@/lib/whatsapp";
import { brand } from "@/data/brand";

export default function FinalCTASection() {
  return (
    <section
      id="cta-final"
      className="relative w-full py-28 px-4 md:px-8 bg-zinc-950 overflow-hidden"
      aria-label="CTA Final — Compra tu Creatina Premium"
    >
      {/* Background gradient blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[#ff9700]/8 rounded-full blur-3xl" />
        <div className="absolute -top-20 -right-20 w-72 h-72 bg-[#ff9700]/5 rounded-full blur-2xl" />
        <div className="absolute -bottom-20 -left-20 w-72 h-72 bg-[#ff9700]/5 rounded-full blur-2xl" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          {/* Urgency badge */}
          <div className="inline-flex items-center gap-2 bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-6">
            <Clock size={12} />
            Stock limitado — Despacho hoy
          </div>

          {/* Main headline */}
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight mb-6">
            Tu mejor versión empieza con{" "}
            <span className="text-[#ff9700] relative inline-block">
              un clic
              <motion.span
                className="absolute bottom-0 left-0 right-0 h-1 bg-[#ff9700]/60 rounded-full"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
              />
            </span>
          </h2>

          <p className="text-zinc-300 text-xl md:text-2xl leading-relaxed mb-4 max-w-2xl mx-auto">
            No esperes más. Cada día sin creatina es un día sin progreso real.
          </p>
          <p className="text-zinc-500 text-base mb-12 max-w-lg mx-auto">
            Más de 2,400 atletas en todo el país ya eligieron KATSU FIT.
            ¿A qué estás esperando?
          </p>

          {/* Primary CTA */}
          <motion.div
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="inline-block mb-6"
          >
            <a
              href={`https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(waMessages.finalCta)}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Comprar Creatina Premium en KATSU FIT por WhatsApp"
              className="inline-flex items-center gap-3 bg-[#ff9700] hover:bg-[#e68600] text-white font-extrabold text-xl px-12 py-6 rounded-2xl shadow-2xl shadow-orange-500/40 hover:shadow-orange-500/60 transition-all duration-200"
            >
              <MessageCircle size={28} />
              Comprar Ahora por WhatsApp
            </a>
          </motion.div>

          {/* Secondary CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-14">
            <WhatsAppButton
              message="Hola KATSU FIT! Quiero solicitar una promoción especial."
              label="Solicitar Promoción"
              variant="outline"
              size="md"
            />
            <WhatsAppButton
              message="Hola KATSU FIT! ¿Tienen envío gratis? Quiero hacer mi pedido."
              label="Obtener Envío Gratis"
              variant="outline"
              size="md"
            />
          </div>

          {/* Trust micro-copy */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-zinc-500 text-sm">
            <span className="flex items-center gap-2">
              <Zap size={14} className="text-[#ff9700]" />
              Respuesta en menos de 5 minutos
            </span>
            <span className="flex items-center gap-2">
              <MessageCircle size={14} className="text-[#ff9700]" />
              Atención personalizada — sin bots
            </span>
            <span className="flex items-center gap-2">
              <Clock size={14} className="text-[#ff9700]" />
              Despacho el mismo día
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
