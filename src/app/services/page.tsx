import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import { services } from "@/lib/data";

export const metadata: Metadata = {
  title: "Services | Ayesha Juthani Luxury Makeup Artist",
  description:
    "Discover Ayesha Juthani's luxury makeup services — bridal, engagement, reception, party, and pre-wedding editorial looks.",
};

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main>

        {/* ─── Page Hero ─── */}
        <section
          className="pt-40 pb-20 bg-[#FAF7F2] text-center"
        >
          <ScrollReveal>
            <span className="section-label inline-block mb-4">What I Offer</span>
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
              Services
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
              Each service is designed around you — your vision, your style,
              your story.
            </p>
          </ScrollReveal>
        </section>

        {/* ─── Services ─── */}
        {services.map((service, idx) => (
          <section
            key={service.id}
            className={`py-20 lg:py-28 ${idx % 2 === 0 ? "bg-[#FAF7F2]" : "bg-[#F0EBE1]"}`}
          >
            <div className="max-w-[1440px] mx-auto px-8 lg:px-16">
              <div
                className={`grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center ${
                  idx % 2 !== 0 ? "lg:flex lg:flex-row-reverse" : ""
                }`}
              >
                {/* Image */}
                <ScrollReveal direction={idx % 2 === 0 ? "left" : "right"}>
                  <div
                    className="relative img-hover-zoom overflow-hidden"
                    style={{ aspectRatio: "4/5" }}
                  >
                    <Image
                      src={service.image}
                      alt={`${service.title} makeup by Ayesha Juthani [PLACEHOLDER]`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      loading={idx === 0 ? "eager" : "lazy"}
                    />
                  </div>
                </ScrollReveal>

                {/* Text */}
                <div className={idx % 2 !== 0 ? "lg:pr-16" : ""}>
                  <ScrollReveal delay={100}>
                    <span
                      className="text-[#C9A96E] block mb-3"
                      style={{
                        fontFamily: "var(--font-montserrat)",
                        fontSize: "0.55rem",
                        letterSpacing: "0.3em",
                        textTransform: "uppercase",
                      }}
                    >
                      {service.number}
                    </span>
                  </ScrollReveal>
                  <ScrollReveal delay={150}>
                    <h2
                      className="text-[#1A1008] mb-6"
                      style={{
                        fontFamily: "var(--font-cormorant)",
                        fontSize: "clamp(2.2rem, 4vw, 3.8rem)",
                        fontWeight: 300,
                        lineHeight: 1.1,
                      }}
                    >
                      {service.title}
                    </h2>
                  </ScrollReveal>
                  <ScrollReveal delay={200}>
                    <div className="w-8 h-px bg-[#C9A96E] mb-8" />
                  </ScrollReveal>
                  <ScrollReveal delay={250}>
                    <p
                      className="text-[#3D2B1A] mb-10"
                      style={{
                        fontFamily: "var(--font-montserrat)",
                        fontSize: "0.85rem",
                        lineHeight: 2,
                      }}
                    >
                      {service.description}
                    </p>
                  </ScrollReveal>
                  <ScrollReveal delay={300}>
                    <Link href="/contact" className="btn-outline">
                      Enquire for Your Date
                    </Link>
                  </ScrollReveal>
                </div>
              </div>
            </div>
          </section>
        ))}

        {/* ─── Final CTA ─── */}
        <section className="py-20 bg-[#1A1008] text-center px-8">
          <ScrollReveal>
            <h2
              className="text-[#FAF7F2] mb-6"
              style={{
                fontFamily: "var(--font-cormorant)",
                fontSize: "clamp(2rem, 4vw, 3.5rem)",
                fontWeight: 300,
              }}
            >
              Ready to Begin?
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <p
              className="text-[#FAF7F2]/60 mb-10 max-w-md mx-auto"
              style={{ fontFamily: "var(--font-montserrat)", fontSize: "0.82rem", lineHeight: 1.9 }}
            >
              Every great look begins with a conversation. Reach out and let&apos;s start planning your perfect bridal beauty moment.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <Link href="/contact" className="btn-outline-ivory">
              Enquire for Your Date
            </Link>
          </ScrollReveal>
        </section>

      </main>
      <Footer />
    </>
  );
}
