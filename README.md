# KATSU FIT — Landing Page Premium

**Health & Fitness Solutions** | Suplementación Deportiva Premium

Landing page de alta conversión construida con Next.js (App Router), React, TypeScript, Tailwind CSS v4, Framer Motion y Lucide Icons. Diseñada para maximizar conversiones hacia WhatsApp Business.

---

## 🚀 Stack

- **Next.js 16** (App Router, Static Generation)
- **React 19** + **TypeScript**
- **Tailwind CSS v4** (CSS-first config)
- **Framer Motion** (animaciones y microinteracciones)
- **Lucide React** (iconografía)

---

## 📁 Estructura del proyecto

```
katsufit/
├── app/
│   ├── layout.tsx          # Metadata SEO, Schema.org, WhatsApp Float
│   ├── page.tsx            # Assembla las 10 secciones
│   └── globals.css         # Tokens de diseño y variables CSS
├── components/
│   ├── sections/           # 10 secciones de la landing
│   │   ├── HeroSection.tsx
│   │   ├── BenefitsSection.tsx
│   │   ├── ProblemSection.tsx
│   │   ├── ProductsSection.tsx
│   │   ├── ComparisonSection.tsx
│   │   ├── WhyKatsuFitSection.tsx
│   │   ├── TestimonialsSection.tsx
│   │   ├── FAQSection.tsx
│   │   ├── AffiliatesSection.tsx
│   │   └── FinalCTASection.tsx
│   └── ui/                 # Componentes reutilizables
│       ├── WhatsAppButton.tsx
│       ├── WhatsAppFloat.tsx
│       ├── SectionWrapper.tsx
│       └── Accordion.tsx
├── data/                   # Datos centralizados editables
│   ├── brand.ts            <- EDITAR: datos de marca
│   ├── products.ts         <- EDITAR: catálogo de productos
│   ├── testimonials.ts     <- EDITAR: testimonios reales
│   └── faqs.ts             <- EDITAR: preguntas frecuentes
└── lib/
    ├── whatsapp.ts         # Generador de URLs de WhatsApp
    └── seo.ts              # Metadata y Schema.org
```

---

## ⚙️ Configuración rápida

### 1. Instalar y correr

```bash
npm install
npm run dev
```

### 2. Personalizar datos de marca

Editar `data/brand.ts`:

```typescript
export const brand = {
  name: "KATSU FIT",
  whatsapp: "51956433712", // Tu número con código de país (sin '+')
  city: "Lima",            // Ciudad para SEO local
  country: "Perú",
  domain: "https://katsufit.com", // Tu dominio real
};
```

### 3. Actualizar productos

Editar `data/products.ts` con precios y presentaciones reales.

### 4. SEO Local

En `data/brand.ts`, actualiza `city`, `country`, `locale` y `domain`.

---

## 🔗 WhatsApp Business

Número configurado en `data/brand.ts` → `whatsapp`.  
Mensajes prellenados por sección en `lib/whatsapp.ts` → `waMessages`.

---

## 📊 SEO implementado

- Title y meta description orientados a conversión
- Open Graph (Facebook, WhatsApp preview)
- Twitter Cards
- Schema.org: Organization, ItemList, FAQPage
- lang="es", aria-labels, semántica HTML
- Anchor IDs: `#hero`, `#beneficios`, `#productos`, `#comparacion`, `#por-que-katsu-fit`, `#testimonios`, `#preguntas-frecuentes`, `#afiliados`, `#cta-final`

---

## ✅ QA Checklist

### Responsive
- [ ] Móvil 375px — Hero, productos, FAQ visibles y usables
- [ ] Tablet 768px — Grid 2 columnas correcto
- [ ] Desktop 1280px+ — Layout completo

### Conversión
- [ ] Botón flotante WhatsApp visible en todo momento
- [ ] CTA en cada sección funcional
- [ ] Links de WhatsApp con mensaje prellenado correcto
- [ ] Accordion de FAQ funcional

### Performance (Lighthouse)
- [ ] Performance > 90
- [ ] Accessibility > 95
- [ ] Best Practices > 95
- [ ] SEO > 95

### SEO
- [ ] Schema.org válido: https://validator.schema.org/
- [ ] Open Graph: https://developers.facebook.com/tools/debug/

---

## 🏗️ Deploy

```bash
npm run build
npm run start
```

Compatible con Vercel (deploy automático desde GitHub).

---

## 🎨 Paleta de marca

| Token | Valor | Uso |
|-------|-------|-----|
| `--brand` | `#ff9700` | Color principal, CTAs |
| `--brand-dark` | `#e68600` | Hover states |
| Zinc-950 | `#09090b` | Fondos oscuros premium |
| White | `#ffffff` | Fondos claros |
