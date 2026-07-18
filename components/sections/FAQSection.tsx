"use client";

import { motion } from "framer-motion";
import SectionWrapper, { SectionHeading } from "@/components/ui/SectionWrapper";
import Accordion from "@/components/ui/Accordion";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import { faqs } from "@/data/faqs";
import { waMessages } from "@/lib/whatsapp";

export default function FAQSection() {
  return (
    <SectionWrapper id="preguntas-frecuentes">
      <SectionHeading
        tag="Resolvemos tus dudas"
        title="Preguntas frecuentes"
        subtitle="Todo lo que necesitas saber antes de comprar. Transparencia total."
      />

      <div className="max-w-3xl mx-auto mb-12">
        <Accordion items={faqs} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center bg-zinc-50 rounded-3xl p-8 border border-zinc-100"
      >
        <p className="text-zinc-600 mb-2 text-lg font-semibold">
          ¿Tienes otra pregunta?
        </p>
        <p className="text-zinc-500 text-sm mb-6">
          Nuestro equipo responde en minutos. Sin bots, sin esperas largas.
        </p>
        <WhatsAppButton
          message={waMessages.faq}
          label="Hablar con un Asesor Ahora"
          size="lg"
        />
      </motion.div>
    </SectionWrapper>
  );
}
