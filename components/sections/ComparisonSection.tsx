"use client";

import { motion } from "framer-motion";
import { CheckCircle, XCircle } from "lucide-react";
import SectionWrapper, { SectionHeading } from "@/components/ui/SectionWrapper";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import { waMessages } from "@/lib/whatsapp";

interface ComparisonRow {
  aspect: string;
  withCreatine: string;
  withoutCreatine: string;
  positive?: boolean;
}

const rows: ComparisonRow[] = [
  {
    aspect: "Fuerza en entrenamientos",
    withCreatine: "+15–25% de fuerza en 4–6 semanas",
    withoutCreatine: "Estancamiento o progreso lento",
  },
  {
    aspect: "Masa muscular",
    withCreatine: "Mayor síntesis proteica y voluminización",
    withoutCreatine: "Ganancias limitadas y más lentas",
  },
  {
    aspect: "Recuperación post-entreno",
    withCreatine: "Recuperación 30–40% más rápida",
    withoutCreatine: "Mayor dolor muscular, más días de descanso",
  },
  {
    aspect: "Energía y rendimiento",
    withCreatine: "ATP recargado — aguantas más series",
    withoutCreatine: "Fatiga prematura, baja el rendimiento",
  },
  {
    aspect: "Estancamiento (meseta)",
    withCreatine: "Rompes mesetas de forma natural",
    withoutCreatine: "Meses sin avanzar, frustración",
  },
  {
    aspect: "Hidratación muscular",
    withCreatine: "Músculos más llenos y densos visualmente",
    withoutCreatine: "Músculos menos volumizados",
  },
  {
    aspect: "Rendimiento cognitivo",
    withCreatine: "Mejora el enfoque y energía mental",
    withoutCreatine: "Sin beneficio cognitivo",
  },
  {
    aspect: "Respaldo científico",
    withCreatine: "+500 estudios — el más investigado",
    withoutCreatine: "Sin evidencia a tu favor",
  },
];

export default function ComparisonSection() {
  return (
    <section
      id="comparacion"
      className="w-full py-20 px-4 md:px-8 bg-zinc-950 text-white"
      aria-label="Comparación: Con Creatina vs Sin Creatina"
    >
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          tag="La diferencia es real"
          title="Con Creatina vs Sin Creatina"
          subtitle="Los datos hablan solos. ¿Cuál de estos dos resultados quieres para ti?"
          light
        />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl overflow-hidden border border-zinc-800 mb-12"
        >
          {/* Table header */}
          <div className="grid grid-cols-[1fr_1.5fr_1.5fr] bg-zinc-900 border-b border-zinc-800">
            <div className="px-4 py-4 text-zinc-400 text-xs font-semibold uppercase tracking-wider">
              Aspecto
            </div>
            <div className="px-4 py-4 flex items-center gap-2 border-l border-zinc-800">
              <CheckCircle size={16} className="text-[#ff9700]" />
              <span className="text-[#ff9700] font-bold text-sm">Con Creatina Premium</span>
            </div>
            <div className="px-4 py-4 flex items-center gap-2 border-l border-zinc-800">
              <XCircle size={16} className="text-red-400" />
              <span className="text-red-400 font-bold text-sm">Sin Creatina</span>
            </div>
          </div>

          {/* Rows */}
          {rows.map((row, i) => (
            <motion.div
              key={row.aspect}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="grid grid-cols-[1fr_1.5fr_1.5fr] border-b border-zinc-800 last:border-0 hover:bg-zinc-900/50 transition-colors"
            >
              <div className="px-4 py-4 text-zinc-300 text-sm font-medium">
                {row.aspect}
              </div>
              <div className="px-4 py-4 border-l border-zinc-800">
                <span className="text-sm text-white flex items-start gap-2">
                  <CheckCircle
                    size={14}
                    className="text-green-400 mt-0.5 shrink-0"
                  />
                  {row.withCreatine}
                </span>
              </div>
              <div className="px-4 py-4 border-l border-zinc-800">
                <span className="text-sm text-zinc-500 flex items-start gap-2">
                  <XCircle
                    size={14}
                    className="text-red-400 mt-0.5 shrink-0"
                  />
                  {row.withoutCreatine}
                </span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <div className="text-center">
          <p className="text-zinc-400 mb-6 text-lg">
            La decisión es simple. Elige el grupo correcto.
          </p>
          <WhatsAppButton
            message={waMessages.comparison}
            label="Quiero Empezar con Creatina"
            size="xl"
          />
        </div>
      </div>
    </section>
  );
}
