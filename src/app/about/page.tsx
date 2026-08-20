import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "About Ayesha Juthani | Luxury Bridal Makeup Artist",
  description:
    "Learn about Ayesha Juthani's journey, passion, and philosophy as a luxury bridal makeup artist. Discover her story and approach to beauty.",
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main>

        {/* ─── Hero ─── */}
        <section className="relative h-[70vh] min-h-[500px] flex items-end overflow-hidden">
          <div className="absolute inset-0 z-0">
            <Image
              src="https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=1920&h=1080&fit=crop&q=80"
              alt="Ayesha Juthani — Makeup Artist [PLACEHOLDER]"
              fill
              className="object-cover object-top"
              priority
              sizes="100vw"
            />
            <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(26,16,8,0.75) 30%, transparent 80%)" }} />
          </div>
          <div className="relative z-10 max-w-[1440px] mx-auto w-full px-8 lg:px-16 pb-16">
            <p
              className="text-[#C9A96E] mb-3"
              style={{
                fontFamily: "var(--font-montserrat)",
                fontSize: "0.6rem",
                letterSpacing: "0.3em",
                textTransform: "uppercase",
              }}
            >
              The Artist
            </p>
            <h1
              className="text-[#FAF7F2]"
              style={{
                fontFamily: "var(--font-cormorant)",
                fontSize: "clamp(3rem, 7vw, 6rem)",
                fontWeight: 300,
                lineHeight: 1.05,
              }}
            >
              About Ayesha
            </h1>
          </div>
        </section>

        {/* ─── Story ─── */}
        <section className="py-24 lg:py-32 bg-[#FAF7F2]">
          <div className="max-w-[1440px] mx-auto px-8 lg:px-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

              {/* Image */}
              <ScrollReveal direction="left">
                <div className="relative" style={{ aspectRatio: "3/4" }}>
                  <div className="absolute -top-4 -left-4 w-full h-full border border-[#C9A96E]/20" />
                  <div className="relative z-10 overflow-hidden w-full h-full">
                    <Image
                      src="https://images.unsplash.com/photo-1614086138734-f76a50acf7a0?w=700&h=900&fit=crop&q=80"
                      alt="Ayesha Juthani — Portrait [PLACEHOLDER: replace with Ayesha's actual portrait]"
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </div>
                </div>
              </ScrollReveal>

              {/* Text */}
              <div>
                <ScrollReveal>
                  <span className="section-label block mb-4">Her Story</span>
                </ScrollReveal>
                <ScrollReveal delay={100}>
                  <h2
                    className="text-[#1A1008] mb-8"
                    style={{
                      fontFamily: "var(--font-cormorant)",
                      fontSize: "clamp(2rem, 4vw, 3.5rem)",
                      fontWeight: 300,
                      lineHeight: 1.1,
                    }}
                  >
                    More Than Makeup,
                    <br />
                    <em style={{ color: "#C9A96E" }}>It&apos;s My Passion.</em>
                  </h2>
                </ScrollReveal>
                <ScrollReveal delay={150}>
                  <div className="w-8 h-px bg-[#C9A96E] mb-8" />
                </ScrollReveal>
                <ScrollReveal delay={200}>
                  {/* [PLACEHOLDER] Replace with Ayesha's actual biography */}
                  <p className="text-[#3D2B1A] mb-5" style={{ fontFamily: "var(--font-montserrat)", fontSize: "0.85rem", lineHeight: 2 }}>
                    Makeup, for me, has always been more than technique — it is connection. Every bride I sit with carries a unique story, a vision of herself on the most significant day of her life, and my role is simply to translate that vision into something real and beautiful.
                  </p>
                  <p className="text-[#3D2B1A] mb-5" style={{ fontFamily: "var(--font-montserrat)", fontSize: "0.85rem", lineHeight: 2 }}>
                    {/* [PLACEHOLDER] Replace with real content */}
                    I believe that great makeup should feel effortless on the person wearing it. It should complement, not mask. It should photograph beautifully without ever looking &quot;done.&quot; That balance — between artistry and authenticity — is what drives everything I do.
                  </p>
                  <p className="text-[#3D2B1A] mb-10" style={{ fontFamily: "var(--font-montserrat)", fontSize: "0.85rem", lineHeight: 2 }}>
                    {/* [PLACEHOLDER] Replace with real content */}
                    Whether you are walking into a grand wedding hall or an intimate ceremony, you deserve to look and feel like the most radiant version of yourself. That promise is at the heart of every look I create.
                  </p>
                </ScrollReveal>
                <ScrollReveal delay={300}>
                  <Link href="/contact" className="btn-outline">
                    Book Your Date
                  </Link>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </section>

        {/* ─── Philosophy ─── */}
        <section className="py-24 lg:py-32 bg-[#F0EBE1]">
          <div className="max-w-[1440px] mx-auto px-8 lg:px-16">
            <div className="text-center mb-20">
              <ScrollReveal>
                <span className="section-label inline-block mb-4">My Philosophy</span>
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
                  The Approach
                </h2>
              </ScrollReveal>
              <ScrollReveal delay={150}>
                <div className="w-12 h-px bg-[#C9A96E] mx-auto mt-6" />
              </ScrollReveal>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border-t border-[#E5DDD1]">
              {[
                {
                  num: "01",
                  title: "Listen First",
                  body: "Every consultation begins with listening. I want to understand your personality, your outfit, your references, and most importantly — how you want to feel.",
                },
                {
                  num: "02",
                  title: "Skin Perfection",
                  body: "Great makeup begins with great skin prep. I treat every canvas individually, using high-quality products chosen specifically for your skin type and tone.",
                },
                {
                  num: "03",
                  title: "Your Vision",
                  body: "My goal is never to impose my aesthetic on you — it is to elevate yours. Every look I create is guided by who you are, not a template.",
                },
              ].map((item, idx) => (
                <ScrollReveal key={item.num} delay={idx * 120}>
                  <div className="p-10 border-b md:border-b-0 md:border-r border-[#E5DDD1] flex flex-col gap-5">
                    <span
                      className="text-[#C9A96E]"
                      style={{
                        fontFamily: "var(--font-montserrat)",
                        fontSize: "0.55rem",
                        letterSpacing: "0.3em",
                      }}
                    >
                      {item.num}
                    </span>
                    <h3
                      className="text-[#1A1008]"
                      style={{
                        fontFamily: "var(--font-cormorant)",
                        fontSize: "1.8rem",
                        fontWeight: 400,
                      }}
                    >
                      {item.title}
                    </h3>
                    <div className="w-6 h-px bg-[#C9A96E]" />
                    <p
                      className="text-[#3D2B1A]"
                      style={{
                        fontFamily: "var(--font-montserrat)",
                        fontSize: "0.8rem",
                        lineHeight: 1.9,
                      }}
                    >
                      {item.body}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        {/* ─── Final CTA ─── */}
        <section className="py-24 lg:py-32 bg-[#FAF7F2] text-center">
          <ScrollReveal>
            <span className="section-label inline-block mb-4">Begin Your Journey</span>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <h2
              className="text-[#1A1008] mb-8"
              style={{
                fontFamily: "var(--font-cormorant)",
                fontSize: "clamp(2.2rem, 5vw, 4rem)",
                fontWeight: 300,
              }}
            >
              Let&apos;s Create Your Look
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={200}>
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
