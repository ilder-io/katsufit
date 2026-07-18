"use client";

import { motion } from "framer-motion";
import { ShoppingCart, Star, MessageCircle } from "lucide-react";
import SectionWrapper, { SectionHeading } from "@/components/ui/SectionWrapper";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import { products } from "@/data/products";
import { getWhatsAppUrl } from "@/lib/whatsapp";

export default function ProductsSection() {
  return (
    <SectionWrapper id="productos">
      <SectionHeading
        tag="Nuestro catálogo"
        title="Las mejores marcas del mundo, aquí"
        subtitle="Seleccionamos las 5 marcas más respetadas del mercado global. Creatina de verdad, para atletas de verdad."
      />

      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-60px" }}
        variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12"
      >
        {products.map((product) => (
          <motion.div
            key={product.id}
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
            }}
            className="group relative bg-zinc-950 rounded-3xl overflow-hidden border border-zinc-800 hover:border-[#ff9700]/40 transition-all duration-300 hover:shadow-2xl hover:shadow-[#ff9700]/10 hover:-translate-y-1 flex flex-col"
          >
            {/* Badge */}
            {product.badge && (
              <div className="absolute top-4 left-4 z-10">
                <span
                  className="px-3 py-1 rounded-full text-xs font-bold text-white"
                  style={{ backgroundColor: product.accentColor }}
                >
                  {product.badge}
                </span>
              </div>
            )}
            {product.popular && (
              <div className="absolute top-4 right-4 z-10">
                <span className="flex items-center gap-1 bg-[#ff9700] px-3 py-1 rounded-full text-xs font-bold text-white">
                  <Star size={10} fill="white" /> Popular
                </span>
              </div>
            )}

            {/* Product visual */}
            <div
              className={`relative h-52 bg-gradient-to-br ${product.gradient} flex items-center justify-center p-8`}
            >
              <div className="text-center">
                <div
                  className="w-24 h-32 rounded-2xl border-2 flex flex-col items-center justify-center mx-auto shadow-xl"
                  style={{ borderColor: product.accentColor + "60", backgroundColor: product.accentColor + "20" }}
                >
                  <span className="text-4xl">🥤</span>
                  <span
                    className="text-xs font-bold mt-2 text-center leading-tight px-2"
                    style={{ color: product.accentColor }}
                  >
                    {product.presentation}
                  </span>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 flex flex-col flex-1">
              <div className="mb-1">
                <span
                  className="text-xs font-bold uppercase tracking-wider"
                  style={{ color: product.accentColor }}
                >
                  {product.tierLabel}
                </span>
              </div>
              <h3 className="text-white font-extrabold text-lg leading-tight mb-0.5">
                {product.name}
              </h3>
              <p className="text-zinc-400 text-sm mb-1">{product.brand}</p>
              <p className="text-zinc-500 text-xs mb-4">{product.servings}</p>

              {/* Benefits */}
              <ul className="space-y-1.5 mb-5 flex-1">
                {product.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-xs text-zinc-300">
                    <span className="text-[#ff9700] mt-0.5 shrink-0">✓</span>
                    {b}
                  </li>
                ))}
              </ul>

              {/* Price */}
              <div className="flex items-end gap-2 mb-5">
                <span className="text-3xl font-extrabold text-white">
                  {product.currency} {product.price}
                </span>
                {product.priceOriginal && (
                  <span className="text-zinc-500 line-through text-sm mb-1">
                    {product.currency} {product.priceOriginal}
                  </span>
                )}
              </div>

              {/* CTAs */}
              <div className="space-y-2">
                <a
                  href={getWhatsAppUrl(product.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Comprar ${product.name} ${product.brand} por WhatsApp`}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-white transition-all duration-200 hover:brightness-110 active:scale-95 text-sm"
                  style={{ backgroundColor: product.accentColor }}
                >
                  <ShoppingCart size={16} />
                  Comprar Ahora
                </a>
                <a
                  href={getWhatsAppUrl(product.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Consultar por ${product.name} vía WhatsApp`}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-zinc-300 border border-zinc-700 hover:border-zinc-500 hover:text-white transition-all duration-200 text-sm"
                >
                  <MessageCircle size={16} />
                  Consultar por WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <div className="text-center">
        <p className="text-zinc-500 text-sm mb-4">
          ¿No sabes cuál elegir? Nuestros asesores te guían sin compromiso.
        </p>
        <WhatsAppButton
          message="Hola KATSU FIT! Necesito ayuda para elegir la creatina correcta según mis objetivos."
          label="Asesoría Gratuita Ahora"
          size="lg"
        />
      </div>
    </SectionWrapper>
  );
}
