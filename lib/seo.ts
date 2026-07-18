// ============================================================
// SEO UTILITIES — metadata y structured data
// ============================================================

import type { Metadata } from "next";
import { brand } from "@/data/brand";

/**
 * Metadata base para la landing page
 */
export function buildMetadata(): Metadata {
  const title = `KATSU FIT | Creatina Monohidratada Premium en ${brand.city} — ${brand.slogan}`;
  const description =
    `Compra Creatina Monohidratada Premium en ${brand.city}. Marcas Optimum Nutrition, Applied Nutrition, Universal Nutrition, Ronnie Coleman y Dragon Pharma. ` +
    `Envíos rápidos, productos 100% originales y asesoría personalizada por WhatsApp. ¡Aumenta tu rendimiento hoy!`;

  return {
    title,
    description,
    keywords: [
      "creatina monohidratada",
      "creatina premium",
      `creatina ${brand.city.toLowerCase()}`,
      "suplementos deportivos",
      "suplementos fitness",
      "optimum nutrition peru",
      "applied nutrition peru",
      "universal nutrition",
      "ronnie coleman creatina",
      "dragon pharma creatina",
      "katsu fit",
      "proteina y creatina",
      "suplementos gym",
      "rendimiento deportivo",
      "masa muscular",
    ],
    authors: [{ name: brand.name, url: brand.domain }],
    creator: brand.name,
    publisher: brand.name,
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true },
    },
    openGraph: {
      type: "website",
      locale: brand.locale,
      url: brand.domain,
      siteName: brand.name,
      title,
      description,
      images: [
        {
          url: `${brand.domain}/og-image.jpg`,
          width: 1200,
          height: 630,
          alt: `${brand.name} — Creatina Monohidratada Premium`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${brand.domain}/og-image.jpg`],
      creator: "@katsufit",
    },
    alternates: {
      canonical: brand.domain,
    },
  };
}

/**
 * Schema.org — Organization
 */
export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: brand.name,
    description: `${brand.slogan} — Creatina Monohidratada Premium en ${brand.city}`,
    url: brand.domain,
    logo: `${brand.domain}/logo.png`,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: `+${brand.whatsapp}`,
      contactType: "sales",
      availableLanguage: "Spanish",
    },
    sameAs: [brand.instagram, brand.facebook, brand.tiktok],
    address: {
      "@type": "PostalAddress",
      addressLocality: brand.city,
      addressCountry: brand.country,
    },
  };
}

/**
 * Schema.org — ItemList de Productos
 */
export function productListSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Creatina Monohidratada Premium — KATSU FIT",
    description: `Las mejores marcas de Creatina Monohidratada disponibles en ${brand.city}`,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        item: {
          "@type": "Product",
          name: "Creatina Monohidratada Optimum Nutrition",
          brand: { "@type": "Brand", name: "Optimum Nutrition" },
          offers: {
            "@type": "Offer",
            availability: "https://schema.org/InStock",
            priceCurrency: "PEN",
            seller: { "@type": "Organization", name: brand.name },
          },
        },
      },
      {
        "@type": "ListItem",
        position: 2,
        item: {
          "@type": "Product",
          name: "Creatina Monohidratada Applied Nutrition",
          brand: { "@type": "Brand", name: "Applied Nutrition" },
          offers: {
            "@type": "Offer",
            availability: "https://schema.org/InStock",
            priceCurrency: "PEN",
            seller: { "@type": "Organization", name: brand.name },
          },
        },
      },
    ],
  };
}

/**
 * Schema.org — FAQPage
 */
export function faqSchema(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
}
