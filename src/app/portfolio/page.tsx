import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PortfolioGrid from "@/components/PortfolioGrid";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "Portfolio | Ayesha Juthani Luxury Makeup Artist",
  description:
    "Browse Ayesha Juthani's portfolio of luxury bridal, engagement, reception, party, and editorial makeup looks.",
};

export default function PortfolioPage() {
  return (
    <>
      <Navbar />
      <main>

        {/* Page Hero */}
        <section className="pt-40 pb-16 bg-[#FAF7F2] text-center">
          <ScrollReveal>
            <span className="section-label inline-block mb-4">The Work</span>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <h1
              className="text-[#1A1008]"
              style={{
                fontFamily: "var(--font-cormorant)",
                fontSize: "clamp(3rem, 7vw, 6rem)",
                fontWeight: 300,
                lineHeight: 1.05,
              }}
            >
              Portfolio
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={150}>
            <div className="w-12 h-px bg-[#C9A96E] mx-auto mt-6" />
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <p
              className="text-[#3D2B1A] mt-6 max-w-xl mx-auto"
              style={{
                fontFamily: "var(--font-montserrat)",
                fontSize: "0.82rem",
                lineHeight: 1.9,
              }}
            >
              A curated selection of looks — each one a story of beauty, emotion, and artistry.
            </p>
          </ScrollReveal>
        </section>

        {/* Portfolio Grid */}
        <section className="py-12 pb-24 bg-[#FAF7F2]">
          <div className="max-w-[1440px] mx-auto px-8 lg:px-16">
            <PortfolioGrid />
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
