"use client";

import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X } from "lucide-react";
import { useState } from "react";
import { getWhatsAppUrl, waMessages } from "@/lib/whatsapp";
import { brand } from "@/data/brand";

export default function WhatsAppFloat() {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="bg-white rounded-2xl shadow-2xl p-4 w-72 border border-zinc-100"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-full bg-[#ff9700] flex items-center justify-center shrink-0">
                <MessageCircle size={20} className="text-white" />
              </div>
              <div>
                <p className="font-bold text-zinc-900 text-sm">{brand.name}</p>
                <p className="text-xs text-green-600 flex items-center gap-1">
                  <span className="inline-block w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  En línea ahora
                </p>
              </div>
            </div>
            <p className="text-sm text-zinc-600 mb-4 leading-relaxed">
              ¡Hola! 👋 ¿Buscas creatina premium? Nuestro equipo está listo para asesorarte de forma personalizada.
            </p>
            <a
              href={getWhatsAppUrl(waMessages.float)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Iniciar chat en WhatsApp con KATSU FIT"
              className="block w-full bg-[#25D366] hover:bg-[#1ebe59] text-white text-center font-semibold py-3 rounded-xl transition-colors text-sm"
            >
              Iniciar chat →
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={() => setExpanded(!expanded)}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        aria-label={expanded ? "Cerrar chat de WhatsApp" : "Abrir chat de WhatsApp"}
        className="w-16 h-16 rounded-full bg-[#25D366] shadow-lg shadow-green-500/40 flex items-center justify-center text-white relative"
      >
        <AnimatePresence mode="wait">
          {expanded ? (
            <motion.span
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <X size={28} />
            </motion.span>
          ) : (
            <motion.span
              key="open"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <MessageCircle size={28} />
            </motion.span>
          )}
        </AnimatePresence>
        {!expanded && (
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white animate-bounce" />
        )}
      </motion.button>
    </div>
  );
}
