"use client";

import ScrollReveal from "./ScrollReveal";
import { testimonials } from "@/lib/data";

export default function Testimonials() {
  return (
    <section className="py-24 lg:py-32 bg-[#FAF7F2]">
      <div className="max-w-[1440px] mx-auto px-8 lg:px-16">

        {/* Header */}
        <div className="text-center mb-20">
          <ScrollReveal>
            <span className="section-label inline-block mb-4">Testimonials</span>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <h2
              className="text-[#1A1008]"
              style={{
                fontFamily: "var(--font-cormorant)",
                fontSize: "clamp(2.2rem, 4.5vw, 4rem)",
                fontWeight: 300,
                letterSpacing: "0.05em",
              }}
            >
              Kind Words
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={150}>
            <div className="w-12 h-px bg-[#C9A96E] mx-auto mt-6" />
          </ScrollReveal>
        </div>

        {/* Three Column Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          {testimonials.map((t, idx) => (
            <ScrollReveal key={t.id} delay={idx * 120} direction="up">
              <div className="flex flex-col gap-6 h-full">
                {/* Large quotation mark */}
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

                {/* Quote */}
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
                      <span className="text-[#3D2B1A]/60">{t.quote}</span>
                    ) : (
                      t.quote
                    )}
                  </p>
                </blockquote>

                {/* Divider */}
                <div className="w-8 h-px bg-[#C9A96E]" />

                {/* Attribution */}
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
  );
}
