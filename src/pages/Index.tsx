import Layout from "@/components/Layout";
import HeroSection from "@/components/home/HeroSection";
import CourseCategoriesSection from "@/components/home/CourseCategoriesSection";
import PlatformBenefitsSection from "@/components/home/PlatformBenefitsSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import CTASection from "@/components/home/CTASection";
import StatsSection from "@/components/home/StatsSection";
import PartnersSection from "@/components/home/PartnersSection";

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <CourseCategoriesSection />
      <PlatformBenefitsSection />
      <TestimonialsSection />
      <CTASection />
      <StatsSection />
      <PartnersSection />
    </Layout>
  );
};

export default Index;
