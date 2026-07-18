"use client";

import { motion } from "framer-motion";
import { Users, TrendingUp, DollarSign, ArrowRight, CheckCircle, Megaphone } from "lucide-react";
import SectionWrapper, { SectionHeading } from "@/components/ui/SectionWrapper";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import { waMessages } from "@/lib/whatsapp";

const profiles = [
  { emoji: "🏋️", label: "Entrenadores Personales" },
  { emoji: "🎯", label: "Coaches Fitness" },
  { emoji: "📲", label: "Influencers de Fitness" },
  { emoji: "🏢", label: "Gimnasios & Boxes" },
  { emoji: "💪", label: "Atletas con Comunidad" },
  { emoji: "🔁", label: "Distribuidores" },
];

const steps = [
  {
    number: "01",
    title: "Regístrate gratis",
    description: "Escríbenos por WhatsApp y recibe tu código de referido personalizado.",
  },
  {
    number: "02",
    title: "Comparte tu enlace",
    description: "Recomienda KATSU FIT a tu comunidad con tu código o enlace exclusivo.",
  },
  {
    number: "03",
    title: "Gana comisiones",
    description: "Recibe comisiones por cada venta concretada gracias a tu referido.",
  },
  {
    number: "04",
    title: "Cobra sin límite",
    description: "Sin tope de ganancias. Mientras más compartes, más ganas. Simple.",
  },
];

const benefits = [
  "Comisiones competitivas por venta",
  "Material de marketing gratuito",
  "Acceso anticipado a nuevos productos",
  "Soporte dedicado para afiliados",
  "Muestras gratuitas para influencers",
  "Dashboard de seguimiento de comisiones",
];

export default function AffiliatesSection() {
  return (
    <section
      id="afiliados"
      className="w-full py-20 px-4 md:px-8 bg-zinc-950 text-white"
      aria-label="Programa de Afiliados y Referidos KATSU FIT"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          tag="Programa de Afiliados"
          title="Gana dinero recomendando la mejor creatina"
          subtitle="¿Tienes una comunidad fitness? Conviértela en ingresos reales. Programa diseñado para crecer juntos."
          light
        />

        {/* Perfiles */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.07 } } }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-16"
        >
          {profiles.map(({ emoji, label }) => (
            <motion.div
              key={label}
              variants={{
                hidden: { opacity: 0, scale: 0.9 },
                visible: { opacity: 1, scale: 1, transition: { duration: 0.4 } },
              }}
              className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 text-center hover:border-[#ff9700]/40 transition-colors"
            >
              <div className="text-3xl mb-2">{emoji}</div>
              <p className="text-zinc-300 text-xs font-medium leading-snug">{label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* How it works */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-white text-center mb-10">
            ¿Cómo funciona?
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative"
              >
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-full w-full -translate-y-1/2 z-0">
                    <ArrowRight size={20} className="text-zinc-700 mx-auto" />
                  </div>
                )}
                <div className="relative z-10 bg-zinc-900 border border-zinc-800 rounded-3xl p-6 hover:border-[#ff9700]/30 transition-colors">
                  <span className="text-5xl font-extrabold text-[#ff9700]/20">
                    {step.number}
                  </span>
                  <h4 className="font-bold text-white text-base mt-1 mb-2">
                    {step.title}
                  </h4>
                  <p className="text-zinc-500 text-sm">{step.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Benefits */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-[#ff9700]/10 to-zinc-900/50 border border-[#ff9700]/20 rounded-3xl p-8 md:p-12"
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-[#ff9700] flex items-center justify-center">
                  <Megaphone size={18} className="text-white" />
                </div>
                <h3 className="text-xl font-bold text-white">Beneficios del programa</h3>
              </div>
              <ul className="space-y-3">
                {benefits.map((b) => (
                  <li key={b} className="flex items-center gap-3 text-zinc-300 text-sm">
                    <CheckCircle size={16} className="text-[#ff9700] shrink-0" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
            <div className="text-center md:text-right">
              <div className="flex justify-center md:justify-end gap-8 mb-8">
                <div>
                  <div className="flex items-center gap-2 justify-center md:justify-end mb-1">
                    <DollarSign size={20} className="text-[#ff9700]" />
                    <span className="text-3xl font-extrabold text-white">Comisiones</span>
                  </div>
                  <p className="text-zinc-400 text-sm">Sin tope de ganancias</p>
                </div>
              </div>
              <div className="flex items-center gap-2 justify-center md:justify-end mb-6">
                <Users size={16} className="text-zinc-400" />
                <span className="text-zinc-400 text-sm">+120 afiliados activos</span>
                <TrendingUp size={16} className="text-green-400" />
              </div>
              <WhatsAppButton
                message={waMessages.affiliates}
                label="Quiero ser Afiliado"
                size="lg"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
