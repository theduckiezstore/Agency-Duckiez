import HeroSection from "@/components/HeroSection";
import MarqueeSection from "@/components/MarqueeSection";
import BusinessImpact from "@/components/BusinessImpact";
import ProjectsSection from "@/components/ProjectsSection";
import AboutSection from "@/components/AboutSection";
import CardStack from "@/components/CardStack";
import ServicesSection from "@/components/ServicesSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import ScrollProgress from "@/components/ScrollProgress";
import LilDuckiez from "@/components/LilDuckiez";

export default function LandingPage() {
  return (
    <div
      className="relative min-h-screen"
      style={{ background: "#F7F9FC", color: "#111827" }}
    >
      <ScrollProgress />
      <Navbar />
      <HeroSection />
      <MarqueeSection />
      <BusinessImpact />
      <ProjectsSection />
      <AboutSection />
      <CardStack />
      <ServicesSection />
      <ContactSection />
      <Footer />
      <LilDuckiez />
    </div>
  );
}
