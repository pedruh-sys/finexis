import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import GradientBar from "@/components/GradientBar";
import SectionDivider from "@/components/SectionDivider";
import EcosystemSection from "@/components/EcosystemSection";
import BeforeAfterSection from "@/components/BeforeAfterSection";
import DigitalBusinessSection from "@/components/DigitalBusinessSection";
import PaymentSection from "@/components/PaymentSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import { useTracking } from "@/hooks/useTracking";

const Index = () => {
  useTracking();

  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <GradientBar />
      <EcosystemSection />
      <SectionDivider />
      <BeforeAfterSection />
      <SectionDivider />
      <DigitalBusinessSection />
      <SectionDivider />
      <PaymentSection />
      <SectionDivider />
      <ContactSection />
      <SectionDivider />
      <Footer />
    </div>
  );
};

export default Index;
