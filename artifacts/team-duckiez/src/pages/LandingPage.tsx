import HeroSection from "@/components/HeroSection";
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
      style={{ background: "#0A0A0A", color: "#FDFDFD" }}
    >
      <ScrollProgress />
      <Navbar />
      <HeroSection />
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
