"use client";

import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "./ScrollReveal";
import { featuredLooks } from "@/lib/data";

export default function FeaturedLooks() {
  return (
    <section className="py-24 lg:py-32 bg-[#FAF7F2]">
      <div className="max-w-[1440px] mx-auto px-8 lg:px-16">

        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-8">
          <div>
            <ScrollReveal>
              <span className="section-label block mb-4">Featured Looks</span>
            </ScrollReveal>
            <ScrollReveal delay={100}>
              <h2
                className="text-[#1A1008]"
                style={{
                  fontFamily: "var(--font-cormorant)",
                  fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
                  fontWeight: 300,
                  lineHeight: 1.1,
                }}
              >
                Crafting Looks
                <br />
                <em style={{ color: "#C9A96E" }}>as Unique as You.</em>
              </h2>
            </ScrollReveal>
          </div>
          <ScrollReveal delay={200} direction="left">
            <div className="max-w-xs">
              <p
                className="text-[#3D2B1A] mb-6"
                style={{
                  fontFamily: "var(--font-montserrat)",
                  fontSize: "0.82rem",
                  lineHeight: 1.8,
                }}
              >
                Every look is a blend of elegance,
                <br />
                creativity and your personality.
              </p>
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2 text-[#C9A96E] hover:text-[#1A1008] transition-colors duration-300"
                style={{
                  fontFamily: "var(--font-montserrat)",
                  fontSize: "0.65rem",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  fontWeight: 500,
                  textDecoration: "none",
                }}
              >
                Explore Portfolio
                <span className="text-base leading-none">→</span>
              </Link>
            </div>
          </ScrollReveal>
        </div>

        {/* Asymmetric Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6 items-end">
          {featuredLooks.map((look, idx) => (
            <ScrollReveal
              key={look.id}
              delay={idx * 120}
              direction="up"
            >
              <div
                className="group relative img-hover-zoom overflow-hidden cursor-pointer"
                style={{
                  // Staggered heights for editorial asymmetric effect
                  height: idx === 0 ? "clamp(480px, 55vw, 650px)" : idx === 1 ? "clamp(400px, 45vw, 540px)" : "clamp(520px, 60vw, 720px)",
                  marginTop: idx === 1 ? "3rem" : "0",
                }}
              >
                <Image
                  src={look.image}
                  alt={look.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 33vw"
                  loading="lazy"
                />

                {/* Dark overlay on hover */}
                <div
                  className="absolute inset-0 bg-[#1A1008] transition-opacity duration-500"
                  style={{ opacity: 0 }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLDivElement).style.opacity = "0.25";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLDivElement).style.opacity = "0";
                  }}
                />

                {/* Label */}
                <div className="absolute bottom-6 left-6 z-10">
                  <span
                    className="block text-[#C9A96E]"
                    style={{
                      fontFamily: "var(--font-montserrat)",
                      fontSize: "0.55rem",
                      letterSpacing: "0.25em",
                    }}
                  >
                    {look.number}
                  </span>
                  <span
                    className="block text-[#FAF7F2]"
                    style={{
                      fontFamily: "var(--font-cormorant)",
                      fontSize: "1.4rem",
                      fontWeight: 400,
                      letterSpacing: "0.1em",
                    }}
                  >
                    {look.category}
                  </span>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
