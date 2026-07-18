"use client";

import { motion } from "framer-motion";
import { Zap, TrendingUp, Dumbbell, Battery, Droplets, FlaskConical, RefreshCw, Award } from "lucide-react";
import SectionWrapper, { SectionHeading } from "@/components/ui/SectionWrapper";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import { waMessages } from "@/lib/whatsapp";

const benefits = [
  {
    icon: Dumbbell,
    title: "Más fuerza explosiva",
    description:
      "Aumenta la producción de ATP en tus células musculares. Levanta más, rinde más en cada repetición.",
    color: "text-[#ff9700]",
    bg: "bg-[#ff9700]/10",
  },
  {
    icon: TrendingUp,
    title: "Mayor masa muscular",
    description:
      "Estímulo anabólico superior. Más volumen muscular visible desde las primeras semanas.",
    color: "text-blue-500",
    bg: "bg-blue-500/10",
  },
  {
    icon: RefreshCw,
    title: "Recuperación acelerada",
    description:
      "Reduce el daño muscular post-entrenamiento. Vuelves más rápido, más fuerte, sin dolor.",
    color: "text-green-500",
    bg: "bg-green-500/10",
  },
  {
    icon: Battery,
    title: "Más energía sostenida",
    description:
      "Retrasa la fatiga. Más series, más reps, más rendimiento sin caer a mitad del entrenamiento.",
    color: "text-purple-500",
    bg: "bg-purple-500/10",
  },
  {
    icon: Droplets,
    title: "Hidratación muscular",
    description:
      "Atrae agua hacia las fibras musculares. Músculos más llenos, densos y visualmente mayores.",
    color: "text-cyan-500",
    bg: "bg-cyan-500/10",
  },
  {
    icon: FlaskConical,
    title: "Respaldada por la ciencia",
    description:
      "Más de 500 estudios clínicos publicados. El suplemento deportivo más investigado del mundo.",
    color: "text-rose-500",
    bg: "bg-rose-500/10",
  },
  {
    icon: Zap,
    title: "Resultados desde semana 1",
    description:
      "Sin fases de carga. Resultados perceptibles en fuerza y rendimiento en los primeros 7 días.",
    color: "text-yellow-500",
    bg: "bg-yellow-500/10",
  },
  {
    icon: Award,
    title: "Para cualquier deporte",
    description:
      "Gym, CrossFit, running, powerlifting, natación. Cualquier atleta se beneficia de la creatina.",
    color: "text-teal-500",
    bg: "bg-teal-500/10",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function BenefitsSection() {
  return (
    <SectionWrapper id="beneficios">
      <SectionHeading
        tag="¿Por qué tomar creatina?"
        title="8 razones que transformarán tu entrenamiento"
        subtitle="La creatina monohidratada es el suplemento más estudiado de la historia. Resultados reales, respaldados por ciencia."
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
      >
        {benefits.map(({ icon: Icon, title, description, color, bg }) => (
          <motion.div
            key={title}
            variants={cardVariants}
            className="group relative bg-white border border-zinc-100 rounded-3xl p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden"
          >
            {/* Hover accent */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#ff9700]/3 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

            <div
              className={`w-12 h-12 rounded-2xl ${bg} flex items-center justify-center mb-4`}
            >
              <Icon size={22} className={color} />
            </div>
            <h3 className="font-bold text-zinc-900 text-base mb-2">{title}</h3>
            <p className="text-zinc-500 text-sm leading-relaxed">{description}</p>
          </motion.div>
        ))}
      </motion.div>

      <div className="text-center">
        <WhatsAppButton
          message={waMessages.hero}
          label="Quiero Aumentar mi Rendimiento"
          size="lg"
        />
      </div>
    </SectionWrapper>
  );
}
