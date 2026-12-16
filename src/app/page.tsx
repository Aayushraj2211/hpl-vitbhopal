import { AboutSection } from "@/components/AboutSection";
import { AnnouncementsSection } from "@/components/AnnouncementsSection";
import { Footer } from "@/components/Footer";
import { GallerySection } from "@/components/GallerySection";
import { Hero } from "@/components/Hero";
import { HousesCarousel } from "@/components/HousesCarousel";
import { LeadersSection } from "@/components/LeadersSection";
import { Navbar } from "@/components/Navbar";
import { RegistrationBanner } from "@/components/RegistrationBanner";
import { ResultsSection } from "@/components/ResultsSection";
import { SponsorsSection } from "@/components/SponsorsSection";
import { TeamSection } from "@/components/TeamSection";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white dark:bg-[#0F1014] transition-colors duration-300">
      <Navbar />
      <Hero />
      <HousesCarousel />
      <AboutSection />
      <ResultsSection />
      <AnnouncementsSection />
      <RegistrationBanner />
      <GallerySection />
      <LeadersSection />
      <TeamSection />
      <SponsorsSection />
      <Footer />
    </main>
  );
}
