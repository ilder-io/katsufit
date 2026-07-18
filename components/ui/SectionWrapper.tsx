"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface SectionWrapperProps {
  id?: string;
  children: ReactNode;
  className?: string;
  dark?: boolean;
}

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function SectionWrapper({
  id,
  children,
  className = "",
  dark = false,
}: SectionWrapperProps) {
  return (
    <motion.section
      id={id}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={fadeUp}
      className={[
        "w-full py-20 px-4 md:px-8",
        dark ? "bg-zinc-950 text-white" : "bg-white text-zinc-900",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="max-w-6xl mx-auto">{children}</div>
    </motion.section>
  );
}

interface SectionHeadingProps {
  tag?: string;
  title: string;
  subtitle?: string;
  center?: boolean;
  light?: boolean;
}

export function SectionHeading({
  tag,
  title,
  subtitle,
  center = true,
  light = false,
}: SectionHeadingProps) {
  return (
    <div className={`mb-12 ${center ? "text-center" : ""}`}>
      {tag && (
        <span className="inline-block bg-[#ff9700]/10 text-[#ff9700] text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full mb-4 border border-[#ff9700]/20">
          {tag}
        </span>
      )}
      <h2
        className={`text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight ${
          light ? "text-white" : "text-zinc-900"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-lg md:text-xl max-w-2xl leading-relaxed ${
            center ? "mx-auto" : ""
          } ${light ? "text-zinc-300" : "text-zinc-500"}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
