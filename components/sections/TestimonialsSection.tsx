"use client";

import { motion } from "framer-motion";
import { Star, CheckCircle } from "lucide-react";
import SectionWrapper, { SectionHeading } from "@/components/ui/SectionWrapper";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import { testimonials } from "@/data/testimonials";
import { waMessages } from "@/lib/whatsapp";

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`Calificación: ${rating} de 5 estrellas`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={14}
          className={i < rating ? "text-[#ff9700] fill-[#ff9700]" : "text-zinc-300"}
        />
      ))}
    </div>
  );
}

export default function TestimonialsSection() {
  return (
    <section
      id="testimonios"
      className="w-full py-20 px-4 md:px-8 bg-zinc-950"
      aria-label="Testimonios de clientes KATSU FIT"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          tag="Resultados reales"
          title="Lo que dicen nuestros atletas"
          subtitle="Más de 2,400 personas ya transformaron su rendimiento con KATSU FIT. Estas son sus historias."
          light
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
        >
          {testimonials.map((t) => (
            <motion.article
              key={t.id}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
              }}
              className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 hover:border-[#ff9700]/30 hover:shadow-xl hover:shadow-[#ff9700]/5 transition-all duration-300 flex flex-col"
            >
              {/* Header */}
              <div className="flex items-start gap-4 mb-4">
                {/* Avatar */}
                <div
                  className={`w-12 h-12 rounded-full ${t.avatarColor} flex items-center justify-center text-white font-bold text-sm shrink-0`}
                  aria-hidden="true"
                >
                  {t.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-bold text-white text-sm truncate">{t.name}</p>
                    {t.verified && (
                      <CheckCircle size={14} className="text-[#ff9700] shrink-0" aria-label="Compra verificada" />
                    )}
                  </div>
                  <p className="text-zinc-500 text-xs truncate">{t.role}</p>
                  <StarRating rating={t.rating} />
                </div>
              </div>

              {/* Result highlight */}
              <div className="bg-[#ff9700]/10 border border-[#ff9700]/20 rounded-xl px-4 py-2 mb-4">
                <p className="text-[#ff9700] font-bold text-xs">{t.result}</p>
              </div>

              {/* Text */}
              <p className="text-zinc-300 text-sm leading-relaxed flex-1">
                &ldquo;{t.text}&rdquo;
              </p>

              {/* Footer */}
              {t.weeks && (
                <p className="text-zinc-600 text-xs mt-4 pt-4 border-t border-zinc-800">
                  ⏱ {t.weeks}
                </p>
              )}
            </motion.article>
          ))}
        </motion.div>

        {/* Social proof bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row items-center justify-center gap-8 py-8 border-t border-zinc-800 mb-10"
        >
          {[
            { value: "2,400+", label: "Clientes satisfechos" },
            { value: "4.9/5", label: "Calificación promedio" },
            { value: "98%", label: "Recompra" },
          ].map(({ value, label }) => (
            <div key={label} className="text-center">
              <p className="text-3xl font-extrabold text-[#ff9700]">{value}</p>
              <p className="text-zinc-500 text-sm">{label}</p>
            </div>
          ))}
        </motion.div>

        <div className="text-center">
          <WhatsAppButton
            message={waMessages.testimonials}
            label="Quiero Resultados Como Estos"
            size="lg"
          />
        </div>
      </div>
    </section>
  );
}
