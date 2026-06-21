import { NavBar } from "../components/NavBar.tsx";
import { HeroSection } from "../components/HeroSection.tsx";
import { FeaturedKittens } from "../components/FeaturedKittens.tsx";
import { ServicesSection } from "../components/ServicesSection.tsx";
import { ReviewsSection } from "../components/ReviewsSection.tsx";
import { CTABanner } from "../components/CTABanner.tsx";
import { Footer } from "../components/Footer.tsx";

export function Home() {
  return (
    <div className="min-h-screen bg-background font-body">
      <header>
        <NavBar />
      </header>
      <main>
        <HeroSection />
        <FeaturedKittens />
        <ServicesSection />
        <ReviewsSection />
        <CTABanner />
      </main>
      <Footer />
    </div>
  );
}
