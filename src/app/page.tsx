import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeaturedLooks from "@/components/FeaturedLooks";
import TheArtistry from "@/components/TheArtistry";
import AboutSection from "@/components/AboutSection";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import Testimonials from "@/components/Testimonials";
import InstagramGallery from "@/components/InstagramGallery";
import BookingCTA from "@/components/BookingCTA";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <FeaturedLooks />
        <TheArtistry />
        <AboutSection />
        <BeforeAfterSlider />
        <Testimonials />
        <InstagramGallery />
        <BookingCTA />
      </main>
      <Footer />
    </>
  );
}
