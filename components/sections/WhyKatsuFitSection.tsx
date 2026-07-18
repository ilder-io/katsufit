"use client";

import { motion } from "framer-motion";
import {
  ShieldCheck,
  Truck,
  MessageCircle,
  Award,
  Star,
  Package,
  CreditCard,
  HeadphonesIcon,
} from "lucide-react";
import SectionWrapper, { SectionHeading } from "@/components/ui/SectionWrapper";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import { waMessages } from "@/lib/whatsapp";

const reasons = [
  {
    icon: ShieldCheck,
    title: "Productos 100% originales",
    description:
      "Importamos directamente de distribuidores autorizados. Con factura y certificado de autenticidad.",
    accent: "text-green-400",
    bg: "bg-green-400/10",
  },
  {
    icon: Award,
    title: "Marcas Premium reconocidas",
    description:
      "Solo trabajamos con las marcas más respetadas del mundo: ON, Applied, Universal, Ronnie Coleman y Dragon Pharma.",
    accent: "text-[#ff9700]",
    bg: "bg-[#ff9700]/10",
  },
  {
    icon: MessageCircle,
    title: "Asesoría personalizada",
    description:
      "Nutricionistas deportivos y asesores fitness responden tus dudas en tiempo real. Sin chatbots.",
    accent: "text-blue-400",
    bg: "bg-blue-400/10",
  },
  {
    icon: Truck,
    title: "Envíos rápidos a todo el país",
    description:
      "Entrega en 24 horas en Lima. Envíos a nivel nacional con courier confiable y seguimiento en tiempo real.",
    accent: "text-purple-400",
    bg: "bg-purple-400/10",
  },
  {
    icon: Package,
    title: "Stock permanente garantizado",
    description:
      "Nunca desabastecidos. Mantenemos inventario constante de todas las marcas y presentaciones.",
    accent: "text-cyan-400",
    bg: "bg-cyan-400/10",
  },
  {
    icon: CreditCard,
    title: "Pagos seguros y flexibles",
    description:
      "BCP, Interbank, BBVA, Yape, Plin y contra entrega en Lima. Tu dinero está protegido.",
    accent: "text-teal-400",
    bg: "bg-teal-400/10",
  },
  {
    icon: Star,
    title: "+2,400 clientes satisfechos",
    description:
      "Más de dos mil atletas en todo el país confían en KATSU FIT. Lee sus resultados reales.",
    accent: "text-yellow-400",
    bg: "bg-yellow-400/10",
  },
  {
    icon: HeadphonesIcon,
    title: "Atención post-venta",
    description:
      "¿Problema con tu pedido? Lo resolvemos en menos de 2 horas. Garantía total de satisfacción.",
    accent: "text-rose-400",
    bg: "bg-rose-400/10",
  },
];

export default function WhyKatsuFitSection() {
  return (
    <SectionWrapper id="por-que-katsu-fit">
      <SectionHeading
        tag="¿Por qué KATSU FIT?"
        title="No somos una tienda más. Somos tu aliado de rendimiento."
        subtitle="Hay cientos de tiendas online. Solo una te ofrece esta combinación de calidad, confianza y servicio."
      />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.07 } } }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14"
      >
        {reasons.map(({ icon: Icon, title, description, accent, bg }) => (
          <motion.div
            key={title}
            variants={{
              hidden: { opacity: 0, y: 25 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
            }}
            className="group bg-white border border-zinc-100 rounded-3xl p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
          >
            <div
              className={`w-11 h-11 rounded-2xl ${bg} flex items-center justify-center mb-4`}
            >
              <Icon size={20} className={accent} />
            </div>
            <h3 className="font-bold text-zinc-900 text-sm mb-2 leading-tight">
              {title}
            </h3>
            <p className="text-zinc-500 text-xs leading-relaxed">{description}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* Bottom CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-gradient-to-r from-[#ff9700]/10 via-amber-500/5 to-[#ff9700]/10 border border-[#ff9700]/20 rounded-3xl p-8 text-center"
      >
        <p className="text-zinc-600 text-lg mb-6">
          Únete a los +2,400 atletas que ya confían en KATSU FIT.
        </p>
        <WhatsAppButton
          message={waMessages.whyUs}
          label="Comprar con Confianza"
          size="lg"
        />
      </motion.div>
    </SectionWrapper>
  );
}
