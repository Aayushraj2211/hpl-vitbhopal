import { AboutSection } from "@/components/AboutSection";
import { AnnouncementsSection } from "@/components/AnnouncementsSection";
import { Footer } from "@/components/Footer";
import { GallerySection } from "@/components/GallerySection";
import { Hero } from "@/components/Hero";
import { HousesCarousel } from "@/components/HousesCarousel";
import { Navbar } from "@/components/Navbar";
import { RegistrationBanner } from "@/components/RegistrationBanner";
import { ResultsSection } from "@/components/ResultsSection";
import { TeamSection } from "@/components/TeamSection";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <HousesCarousel />
      <AboutSection />
      <ResultsSection />
      <AnnouncementsSection />
      <RegistrationBanner />
      <GallerySection />
      <TeamSection />
      <Footer />
    </main>
  );
}
