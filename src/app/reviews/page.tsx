import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import { testimonials, siteConfig, portfolioItems } from "@/lib/data";

export const metadata: Metadata = {
  title: "Reviews | Ayesha Juthani Luxury Makeup Artist",
  description:
    "Kind words from Ayesha Juthani's bridal and makeup clients.",
};

export default function ReviewsPage() {
  // Show 4 portfolio items for visual proof
  const proofImages = portfolioItems.slice(0, 4);

  return (
    <>
      <Navbar />
      <main>

        {/* Page Hero */}
        <section className="pt-40 pb-16 bg-[#FAF7F2] text-center">
          <ScrollReveal>
            <span className="section-label inline-block mb-4">From My Clients</span>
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
              Kind Words
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={150}>
            <div className="w-12 h-px bg-[#C9A96E] mx-auto mt-6" />
          </ScrollReveal>
        </section>

        {/* ─── Testimonials ─── */}
        <section className="py-20 bg-[#FAF7F2]">
          <div className="max-w-[1440px] mx-auto px-8 lg:px-16">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
              {testimonials.map((t, idx) => (
                <ScrollReveal key={t.id} delay={idx * 120} direction="up">
                  <div className="flex flex-col gap-6 h-full">
                    <div
                      className="text-[#C9A96E]"
                      style={{
                        fontFamily: "var(--font-cormorant)",
                        fontSize: "5rem",
                        lineHeight: 1,
                        fontStyle: "italic",
                        opacity: 0.4,
                        marginBottom: "-1rem",
                      }}
                      aria-hidden="true"
                    >
                      &ldquo;
                    </div>
                    <blockquote>
                      <p
                        className="text-[#1A1008] italic"
                        style={{
                          fontFamily: "var(--font-cormorant)",
                          fontSize: "1.2rem",
                          lineHeight: 1.8,
                          fontWeight: 400,
                        }}
                      >
                        {t.isPlaceholder ? (
                          <span className="text-[#3D2B1A]/50">{t.quote}</span>
                        ) : (
                          t.quote
                        )}
                      </p>
                    </blockquote>
                    <div className="w-8 h-px bg-[#C9A96E]" />
                    <div>
                      <p
                        className="text-[#1A1008]"
                        style={{
                          fontFamily: "var(--font-montserrat)",
                          fontSize: "0.7rem",
                          fontWeight: 500,
                          letterSpacing: "0.1em",
                        }}
                      >
                        {t.name}
                      </p>
                      <p
                        className="text-[#C9A96E] mt-1"
                        style={{
                          fontFamily: "var(--font-montserrat)",
                          fontSize: "0.58rem",
                          letterSpacing: "0.2em",
                          textTransform: "uppercase",
                        }}
                      >
                        {t.type}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* ─── Instagram Proof ─── */}
        <section className="py-20 bg-[#F0EBE1]">
          <div className="max-w-[1440px] mx-auto px-8 lg:px-16">
            <div className="text-center mb-12">
              <ScrollReveal>
                <span className="section-label inline-block mb-4">Social Proof</span>
              </ScrollReveal>
              <ScrollReveal delay={100}>
                <h2
                  className="text-[#1A1008]"
                  style={{
                    fontFamily: "var(--font-cormorant)",
                    fontSize: "clamp(2rem, 4vw, 3.5rem)",
                    fontWeight: 300,
                  }}
                >
                  See the Work on Instagram
                </h2>
              </ScrollReveal>
              <ScrollReveal delay={150}>
                <a
                  href={siteConfig.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-4 text-[#C9A96E] hover:text-[#1A1008] transition-colors no-underline"
                  style={{
                    fontFamily: "var(--font-montserrat)",
                    fontSize: "0.65rem",
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                  }}
                >
                  {siteConfig.instagramHandle} →
                </a>
              </ScrollReveal>
            </div>

            {/* 4-image grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {proofImages.map((item, idx) => (
                <ScrollReveal key={item.id} delay={idx * 80}>
                  <a
                    href={siteConfig.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block relative overflow-hidden group"
                    style={{ aspectRatio: "1/1" }}
                  >
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 640px) 50vw, 25vw"
                      loading="lazy"
                    />
                  </a>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* ─── Trust CTA ─── */}
        <section className="py-20 bg-[#FAF7F2] text-center px-8">
          <ScrollReveal>
            <h2
              className="text-[#1A1008] mb-6"
              style={{
                fontFamily: "var(--font-cormorant)",
                fontSize: "clamp(2rem, 4vw, 3.5rem)",
                fontWeight: 300,
              }}
            >
              Your Story Deserves to be Beautiful
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/contact" className="btn-primary">Book Your Date</Link>
              <Link href="/portfolio" className="btn-outline">View Portfolio</Link>
            </div>
          </ScrollReveal>
        </section>

      </main>
      <Footer />
    </>
  );
}
