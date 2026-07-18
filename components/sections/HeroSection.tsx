"use client";

import { motion } from "framer-motion";
import { Shield, Zap, TrendingUp, Star, Truck, Users } from "lucide-react";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import { waMessages } from "@/lib/whatsapp";
import { brand } from "@/data/brand";

const stats = [
  { value: "+2,400", label: "Clientes satisfechos" },
  { value: "5", label: "Marcas Premium" },
  { value: "24h", label: "Entrega en Lima" },
  { value: "100%", label: "Productos originales" },
];

const trustBadges = [
  { icon: Shield, text: "Originales garantizados" },
  { icon: Zap, text: "Envío express 24h" },
  { icon: TrendingUp, text: "Resultados comprobados" },
  { icon: Star, text: "+500 reseñas ⭐⭐⭐⭐⭐" },
  { icon: Truck, text: "Envíos nacionales" },
  { icon: Users, text: "Asesoría personalizada" },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden bg-zinc-950"
      aria-label="Hero — KATSU FIT Creatina Premium"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950" />
      {/* Accent glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-[#ff9700]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-0 right-0 w-72 h-72 bg-[#ff9700]/5 rounded-full blur-2xl pointer-events-none" />

      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 md:px-8 py-24 md:py-32">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid lg:grid-cols-2 gap-12 items-center"
        >
          {/* Left column — copy */}
          <div>
            {/* Brand badge */}
            <motion.div variants={itemVariants} className="mb-6">
              <span className="inline-flex items-center gap-2 bg-[#ff9700]/15 border border-[#ff9700]/30 text-[#ff9700] text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full">
                <Zap size={12} />
                {brand.slogan}
              </span>
            </motion.div>

            {/* Main headline */}
            <motion.h1
              variants={itemVariants}
              className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight tracking-tight mb-6"
            >
              Rompe tus{" "}
              <span className="text-[#ff9700] relative">
                límites
                <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#ff9700]/40 rounded-full" />
              </span>{" "}
              con la mejor{" "}
              <span className="text-[#ff9700]">Creatina Premium</span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              variants={itemVariants}
              className="text-zinc-300 text-lg md:text-xl leading-relaxed mb-8 max-w-lg"
            >
              Más fuerza. Más masa muscular. Recuperación acelerada.
              Las marcas más poderosas del mundo, ahora al alcance de tu mano.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 mb-10"
            >
              <WhatsAppButton
                message={waMessages.hero}
                label="Quiero mi Creatina"
                size="lg"
              />
              <WhatsAppButton
                message={waMessages.hero}
                label="Hablar con un Asesor"
                variant="outline"
                size="lg"
              />
            </motion.div>

            {/* Trust badges */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-2 sm:grid-cols-3 gap-3"
            >
              {trustBadges.map(({ icon: Icon, text }) => (
                <div
                  key={text}
                  className="flex items-center gap-2 text-xs text-zinc-400"
                >
                  <Icon size={14} className="text-[#ff9700] shrink-0" />
                  <span>{text}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right column — visual */}
          <motion.div
            variants={itemVariants}
            className="relative hidden lg:flex items-center justify-center"
          >
            {/* Central product visual (placeholder premium) */}
            <div className="relative w-80 h-80">
              {/* Glow rings */}
              <div className="absolute inset-0 rounded-full bg-[#ff9700]/10 animate-pulse" />
              <div className="absolute inset-4 rounded-full bg-[#ff9700]/8 animate-pulse [animation-delay:0.3s]" />
              <div className="absolute inset-8 rounded-full bg-[#ff9700]/6 animate-pulse [animation-delay:0.6s]" />

              {/* Center card */}
              <div className="absolute inset-12 rounded-3xl bg-gradient-to-br from-[#ff9700]/20 to-zinc-900 border border-[#ff9700]/30 backdrop-blur-sm flex flex-col items-center justify-center p-6 shadow-2xl">
                <div className="text-5xl mb-3">💪</div>
                <p className="text-white font-bold text-center text-sm leading-snug">
                  Creatina
                  <br />
                  <span className="text-[#ff9700]">Monohidratada</span>
                  <br />
                  Premium
                </p>
              </div>

              {/* Floating brand pills */}
              {["Optimum Nutrition", "Applied Nutrition", "Ronnie Coleman"].map(
                (b, i) => (
                  <motion.div
                    key={b}
                    animate={{ y: [0, -6, 0] }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      delay: i * 0.8,
                    }}
                    style={{
                      position: "absolute",
                      ...(i === 0
                        ? { top: "5%", right: "-10%" }
                        : i === 1
                        ? { bottom: "15%", right: "-15%" }
                        : { top: "40%", left: "-20%" }),
                    }}
                    className="bg-zinc-900/90 border border-[#ff9700]/20 backdrop-blur-sm px-3 py-1.5 rounded-full text-xs text-zinc-300 whitespace-nowrap shadow-lg"
                  >
                    ✓ {b}
                  </motion.div>
                )
              )}
            </div>
          </motion.div>
        </motion.div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {stats.map(({ value, label }) => (
            <div
              key={label}
              className="bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-center backdrop-blur-sm"
            >
              <p className="text-2xl font-extrabold text-[#ff9700]">{value}</p>
              <p className="text-xs text-zinc-400 mt-1">{label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
