import HeroSection from "@/components/HeroSection";
import ProjectsSection from "@/components/ProjectsSection";
import AboutSection from "@/components/AboutSection";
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
      style={{ background: "#121212", color: "#F4F4F4" }}
    >
      <ScrollProgress />
      <Navbar />
      <HeroSection />
      <ProjectsSection />
      <AboutSection />
      <ServicesSection />
      <ContactSection />
      <Footer />
      <LilDuckiez />
    </div>
  );
}
