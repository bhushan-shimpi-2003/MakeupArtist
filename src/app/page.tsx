import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeaturedLooks from "@/components/FeaturedLooks";
import TheArtistry from "@/components/TheArtistry";
import AboutSection from "@/components/AboutSection";
import Testimonials from "@/components/Testimonials";
import InstagramGallery from "@/components/InstagramGallery";
import BookingCTA from "@/components/BookingCTA";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="bg-[#FAF7F2]">
        <Hero />
        <FeaturedLooks />
        <TheArtistry />
        <AboutSection />
        <Testimonials />
        <InstagramGallery />
        <BookingCTA />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
