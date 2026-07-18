import HeroSection from "@/components/sections/HeroSection";
import BenefitsSection from "@/components/sections/BenefitsSection";
import ProblemSection from "@/components/sections/ProblemSection";
import ProductsSection from "@/components/sections/ProductsSection";
import ComparisonSection from "@/components/sections/ComparisonSection";
import WhyKatsuFitSection from "@/components/sections/WhyKatsuFitSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import FAQSection from "@/components/sections/FAQSection";
import AffiliatesSection from "@/components/sections/AffiliatesSection";
import FinalCTASection from "@/components/sections/FinalCTASection";

export default function Home() {
  return (
    <main>
      {/* 1. Hero */}
      <HeroSection />

      {/* 2. Beneficios */}
      <BenefitsSection />

      {/* 3. Problema */}
      <ProblemSection />

      {/* 4. Productos */}
      <ProductsSection />

      {/* 5. Comparación */}
      <ComparisonSection />

      {/* 6. Por qué KATSU FIT */}
      <WhyKatsuFitSection />

      {/* 7. Testimonios */}
      <TestimonialsSection />

      {/* 8. FAQ */}
      <FAQSection />

      {/* 9. Referidos / Afiliados */}
      <AffiliatesSection />

      {/* 10. CTA Final */}
      <FinalCTASection />
    </main>
  );
}
