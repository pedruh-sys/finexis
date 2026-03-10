import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import GradientBar from "@/components/GradientBar";
import EcosystemSection from "@/components/EcosystemSection";
import BeforeAfterSection from "@/components/BeforeAfterSection";
import DigitalBusinessSection from "@/components/DigitalBusinessSection";
import PaymentSection from "@/components/PaymentSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <GradientBar />
      <EcosystemSection />
      <BeforeAfterSection />
      <DigitalBusinessSection />
      <PaymentSection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;
