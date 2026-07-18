"use client";

import { motion } from "framer-motion";
import { AlertCircle, ArrowRight } from "lucide-react";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import { waMessages } from "@/lib/whatsapp";

const pains = [
  {
    emoji: "😤",
    problem: "Entrenas duro pero no ves resultados",
    detail: "Horas en el gym sin el progreso que mereces.",
  },
  {
    emoji: "😩",
    problem: "Te fatiga demasiado rápido",
    detail: "Tu cuerpo cede antes que tu mente quiera parar.",
  },
  {
    emoji: "📉",
    problem: "Tu fuerza no aumenta",
    detail: "Meses levantando los mismos pesos. El estancamiento te frustra.",
  },
  {
    emoji: "⏳",
    problem: "La recuperación tarda demasiado",
    detail: "Amaneces con dolor y no puedes entrenar con la frecuencia que quieres.",
  },
  {
    emoji: "🚫",
    problem: "Sientes que tu progreso se detuvo",
    detail: "La meseta te bloquea y no encuentras cómo romperla.",
  },
  {
    emoji: "💸",
    problem: "Gastas en suplementos sin resultados",
    detail: "Productos baratos que no funcionan. Dinero tirado a la basura.",
  },
];

export default function ProblemSection() {
  return (
    <section
      id="problema"
      className="w-full py-20 px-4 md:px-8 bg-zinc-950 text-white overflow-hidden"
      aria-label="Sección Problema — El dolor del atleta"
    >
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-block bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-4">
            ¿Te identificas?
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight">
            ¿Cuántos de estos problemas{" "}
            <span className="text-red-400">te están frenando?</span>
          </h2>
          <p className="mt-4 text-zinc-400 text-lg max-w-2xl mx-auto">
            Si marcas aunque sea uno, tienes un problema de nutrición deportiva que la creatina correcta puede resolver.
          </p>
        </motion.div>

        {/* Pain grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-14"
        >
          {pains.map(({ emoji, problem, detail }) => (
            <motion.div
              key={problem}
              variants={{
                hidden: { opacity: 0, x: -20 },
                visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
              }}
              className="flex gap-4 items-start p-5 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-red-500/30 transition-colors group"
            >
              <span className="text-3xl shrink-0 group-hover:scale-110 transition-transform">
                {emoji}
              </span>
              <div>
                <p className="font-bold text-white text-sm mb-1">{problem}</p>
                <p className="text-zinc-500 text-xs">{detail}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Solution reveal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative bg-gradient-to-br from-[#ff9700]/15 to-zinc-900/50 border border-[#ff9700]/20 rounded-3xl p-8 md:p-12 text-center overflow-hidden"
        >
          <div className="absolute inset-0 bg-[#ff9700]/3 rounded-3xl" />
          <div className="relative z-10">
            <AlertCircle size={40} className="text-[#ff9700] mx-auto mb-4" />
            <h3 className="text-2xl md:text-3xl font-extrabold text-white mb-4">
              La solución existe. Se llama{" "}
              <span className="text-[#ff9700]">Creatina Monohidratada Premium</span>.
            </h3>
            <p className="text-zinc-300 text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
              No más estancamientos. No más fatiga prematura. No más pérdida de tiempo.
              Con las marcas correctas, los resultados son inevitables desde la primera semana.
            </p>
            <WhatsAppButton
              message={waMessages.problem}
              label="Quiero la Solución Ahora"
              size="lg"
              icon={false}
              className="gap-3"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
