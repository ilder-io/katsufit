"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/whatsapp";

interface WhatsAppButtonProps {
  message?: string;
  label?: string;
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  fullWidth?: boolean;
  icon?: boolean;
}

const variants = {
  primary:
    "bg-[#ff9700] hover:bg-[#e68600] text-white shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50",
  outline:
    "border-2 border-[#ff9700] text-[#ff9700] hover:bg-[#ff9700] hover:text-white",
  ghost: "text-[#ff9700] hover:bg-[#ff9700]/10",
};

const sizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-lg",
  xl: "px-10 py-5 text-xl font-bold",
};

export default function WhatsAppButton({
  message,
  label = "Comprar Ahora",
  variant = "primary",
  size = "md",
  className = "",
  fullWidth = false,
  icon = true,
}: WhatsAppButtonProps) {
  return (
    <motion.a
      href={getWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} — Contactar por WhatsApp`}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      className={[
        "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 cursor-pointer",
        variants[variant],
        sizes[size],
        fullWidth ? "w-full" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {icon && <MessageCircle className="shrink-0" size={size === "xl" ? 24 : size === "lg" ? 22 : 18} />}
      {label}
    </motion.a>
  );
}
