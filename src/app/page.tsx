import AmbientBackground from "@/components/AmbientBackground";
import StarCanvas from "@/components/StarCanvas";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import CoreArchitecture from "@/components/CoreArchitecture";
import ModulesTabs from "@/components/ModulesTabs";
import HowItWorks from "@/components/HowItWorks";
import Partners from "@/components/Partners";
import AISection from "@/components/AISection";
import ContactSection from "@/components/ContactSection";
import RequestBar from "@/components/RequestBar";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <AmbientBackground />
      <StarCanvas />
      <Header />
      <Hero />
      <CoreArchitecture />
      <ModulesTabs />
      <HowItWorks />
      <Partners />
      <AISection />
      <ContactSection />
      <RequestBar />
      <Footer />
    </main>
  );
}
