import type { Metadata } from "next";

import { AboutSection } from "@/components/home/about-section";
import { CareIndicationsSection } from "@/components/home/care-indications-section";
import { ComplementaryServicesSection } from "@/components/home/complementary-services-section";
import { ContactCtaSection } from "@/components/home/contact-cta-section";
import { CoverageSection } from "@/components/home/coverage-section";
import { EmotionalTrustSection } from "@/components/home/emotional-trust-section";
import { HeroSection } from "@/components/home/hero-section";
import { MainServicesSection } from "@/components/home/main-services-section";
import { ReviewsSection } from "@/components/home/reviews-section";
import { TeamSection } from "@/components/home/team-section";
import { TrustNumbersSection } from "@/components/home/trust-numbers-section";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Atendimento domiciliar e home care em São Paulo",
  description:
    "A VidaLar Saúde oferece atendimento domiciliar, home care, cuidador e suporte em saúde domiciliar em São Paulo, com equipe multidisciplinar, atendimento personalizado e central 24 horas.",
  path: "/",
  keywords: [
    "home care em São Paulo",
    "atendimento domiciliar em São Paulo",
    "cuidador domiciliar",
    "saúde domiciliar",
  ],
});

export default function Home() {
  return (
    <>
      <HeroSection />
      <TrustNumbersSection />
      <ReviewsSection />
      <MainServicesSection />
      <ComplementaryServicesSection />
      <EmotionalTrustSection />
      <CareIndicationsSection />
      <TeamSection />
      <AboutSection />
      <CoverageSection />
      <ContactCtaSection />
    </>
  );
}
