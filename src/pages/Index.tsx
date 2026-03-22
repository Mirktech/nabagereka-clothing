import SiteHeader from "@/components/SiteHeader";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import CollectionsSection from "@/components/CollectionsSection";
import BespokeSection from "@/components/BespokeSection";
import SustainabilitySection from "@/components/SustainabilitySection";
import LookbookSection from "@/components/LookbookSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import SiteFooter from "@/components/SiteFooter";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main>
        <HeroSection />
        <AboutSection />
        <CollectionsSection />
        <BespokeSection />
        <SustainabilitySection />
        <LookbookSection />
        <TestimonialsSection />
      </main>
      <SiteFooter />
    </div>
  );
};

export default Index;
