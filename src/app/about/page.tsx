import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "About Ayesha Juthani | Luxury Bridal Makeup Artist",
  description:
    "Learn about Ayesha Juthani's journey, passion, and philosophy as a luxury bridal makeup artist. Discover her story and approach to beauty.",
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="bg-[#FAF7F2]">

        {/* ─── Hero ─── */}
        <section className="relative h-[65vh] min-h-[480px] flex items-end overflow-hidden">
          <div className="absolute inset-0 z-0">
            <Image
              src="/images/hero-bride.jpg"
              alt="Ayesha Juthani - Luxury Makeup Artist"
              fill
              className="object-cover object-top"
              priority
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A1008]/85 via-[#1A1008]/40 to-transparent" />
          </div>
          <div className="relative z-10 max-w-[1440px] mx-auto w-full px-6 sm:px-10 lg:px-14 pb-14">
            <p
              className="text-[#9E7B3B] mb-2 uppercase tracking-[0.25em] text-xs font-semibold"
              style={{ fontFamily: "var(--font-montserrat)" }}
            >
              THE ARTIST
            </p>
            <h1
              className="text-[#FAF7F2]"
              style={{
                fontFamily: "var(--font-cormorant)",
                fontSize: "clamp(3rem, 6.5vw, 5.5rem)",
                fontWeight: 400,
                lineHeight: 1.05,
              }}
            >
              About Ayesha
            </h1>
          </div>
        </section>

        {/* ─── Story & Portrait ─── */}
        <section className="py-20 lg:py-28">
          <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

              {/* Portrait */}
              <div className="lg:col-span-5 relative">
                <div className="relative h-[440px] sm:h-[500px] rounded overflow-hidden shadow-2xl">
                  <Image
                    src="/images/ayesha-portrait.jpg"
                    alt="Ayesha Juthani"
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                </div>
              </div>

              {/* Story */}
              <div className="lg:col-span-7 flex flex-col justify-center">
                <span
                  className="text-[#9E7B3B] uppercase mb-3 font-semibold text-xs tracking-[0.25em]"
                  style={{ fontFamily: "var(--font-montserrat)" }}
                >
                  HER STORY
                </span>

                <h2
                  className="text-[#1A1008] mb-6"
                  style={{
                    fontFamily: "var(--font-cormorant)",
                    fontSize: "clamp(2.4rem, 4vw, 3.8rem)",
                    fontWeight: 400,
                    lineHeight: 1.15,
                  }}
                >
                  More Than Makeup,
                  <br />
                  It&apos;s <span style={{ color: "#9E7B3B" }}>My Passion.</span>
                </h2>

                <div className="w-12 h-px bg-[#9E7B3B] mb-8" />

                <p className="text-[#1A1008]/85 mb-5 text-sm sm:text-[15px] leading-relaxed" style={{ fontFamily: "var(--font-montserrat)" }}>
                  Makeup, for me, has always been more than technique — it is connection. Every bride I sit with carries a unique story, a vision of herself on the most significant day of her life, and my role is simply to translate that vision into something real, comfortable, and timelessly beautiful.
                </p>

                <p className="text-[#1A1008]/85 mb-8 text-sm sm:text-[15px] leading-relaxed" style={{ fontFamily: "var(--font-montserrat)" }}>
                  I believe that great makeup should feel effortless on the person wearing it. It should highlight your natural radiance without ever looking masked. With meticulous skin preparation, premium products, and a calm, reassuring presence, I ensure you feel like royalty throughout your wedding celebrations.
                </p>

                <div>
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center transition-all duration-300 no-underline text-[#FAF7F2] hover:bg-[#85652D]"
                    style={{
                      backgroundColor: "#9E7B3B",
                      padding: "0.85rem 2.2rem",
                      fontFamily: "var(--font-montserrat)",
                      fontSize: "0.65rem",
                      fontWeight: 600,
                      letterSpacing: "0.2em",
                      textTransform: "uppercase",
                      borderRadius: "2px",
                    }}
                  >
                    BOOK YOUR DATE
                  </Link>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ─── The Philosophy ─── */}
        <section className="py-20 bg-[#F0EBE1] border-t border-b border-[#E8E2D6]">
          <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
            
            <div className="text-center mb-16">
              <span className="text-[#9E7B3B] uppercase tracking-[0.25em] text-xs font-semibold block mb-2">MY PHILOSOPHY</span>
              <h2
                className="text-[#1A1008]"
                style={{
                  fontFamily: "var(--font-cormorant)",
                  fontSize: "clamp(2rem, 3.5vw, 3rem)",
                  fontWeight: 400,
                  letterSpacing: "0.08em",
                }}
              >
                The Approach
              </h2>
              <div className="w-12 h-px bg-[#9E7B3B] mx-auto mt-4" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#E8E2D6]">
              {[
                {
                  num: "01",
                  title: "Listen First",
                  body: "Every consultation begins with listening. I want to understand your personality, your outfit, your references, and most importantly — how you want to feel.",
                },
                {
                  num: "02",
                  title: "Skin Perfection",
                  body: "Great makeup begins with great skin prep. I treat every canvas individually, using high-quality luxury products tailored specifically to your skin tone and lighting.",
                },
                {
                  num: "03",
                  title: "Your Vision",
                  body: "My goal is never to impose a rigid template on you — it is to elevate your natural beauty so you look and feel completely yourself.",
                },
              ].map((item, idx) => (
                <div key={idx} className="p-8 flex flex-col gap-4">
                  <span className="text-[#9E7B3B] font-semibold text-xs tracking-widest">{item.num}</span>
                  <h3
                    className="text-[#1A1008] text-2xl"
                    style={{ fontFamily: "var(--font-cormorant)" }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-[#1A1008]/80 text-xs sm:text-sm leading-relaxed" style={{ fontFamily: "var(--font-montserrat)" }}>
                    {item.body}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
