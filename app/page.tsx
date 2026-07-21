import { Hero } from "@/components/sections/Hero";
import { ClientsSection } from "@/components/sections/ClientsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { HealthcareSection } from "@/components/sections/HealthcareSection";
import { StatsSection } from "@/components/sections/StatsSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { CTASection } from "@/components/sections/CTASection";

export default function Home() {
  return (
    <>
      <Hero />
      <ClientsSection />
      <ServicesSection />
      <HealthcareSection />
      <StatsSection />
      <TestimonialsSection />
      <CTASection />
    </>
  );
}
