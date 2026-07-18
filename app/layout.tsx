import type { Metadata } from "next";
import "./globals.css";
import { buildMetadata, organizationSchema, productListSchema, faqSchema } from "@/lib/seo";
import { faqs } from "@/data/faqs";
import WhatsAppFloat from "@/components/ui/WhatsAppFloat";

export const metadata: Metadata = buildMetadata();

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const schemas = [
    organizationSchema(),
    productListSchema(),
    faqSchema(faqs.map((f) => ({ question: f.question, answer: f.answer }))),
  ];

  return (
    <html lang="es">
      <head>
        {schemas.map((schema, i) => (
          <script
            key={i}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          />
        ))}
      </head>
      <body className="bg-white text-zinc-900 antialiased overflow-x-hidden">
        {children}
        <WhatsAppFloat />
      </body>
    </html>
  );
}
