"use client";

import { testimonials } from "@/lib/data";

export default function Testimonials() {
  return (
    <section className="py-20 lg:py-28 bg-[#FAF7F2] border-t border-[#E8E2D6]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2
            className="text-[#1A1008] uppercase tracking-[0.25em]"
            style={{
              fontFamily: "var(--font-cormorant)",
              fontSize: "clamp(2rem, 3.5vw, 3rem)",
              fontWeight: 400,
              letterSpacing: "0.22em",
            }}
          >
            KIND WORDS
          </h2>
          <div className="w-12 h-px bg-[#9E7B3B] mx-auto mt-4" />
        </div>

        {/* 3 Columns Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 text-center">
          {testimonials.map((t, idx) => (
            <div key={idx} className="flex flex-col items-center justify-between px-4">
              
              {/* Gold Quote Mark */}
              <div
                className="text-[#9E7B3B] text-4xl mb-3 select-none"
                style={{ fontFamily: "serif", lineHeight: 1 }}
              >
                ““
              </div>

              {/* Quote Body */}
              <p
                className="text-[#1A1008]/85 text-xs sm:text-[13px] leading-relaxed mb-6 max-w-xs italic"
                style={{
                  fontFamily: "var(--font-montserrat)",
                  lineHeight: 1.8,
                }}
              >
                {t.quote}
              </p>

              {/* Client Name */}
              <span
                className="text-[#1A1008] uppercase tracking-[0.2em] font-semibold text-[11px]"
                style={{ fontFamily: "var(--font-montserrat)" }}
              >
                {t.name}
              </span>

            </div>
          ))}
        </div>

        {/* Carousel Dots indicator matching mockup */}
        <div className="flex items-center justify-center gap-2 mt-12">
          <span className="w-2 h-2 rounded-full border border-[#9E7B3B]" />
          <span className="w-2 h-2 rounded-full bg-[#9E7B3B]" />
          <span className="w-2 h-2 rounded-full border border-[#9E7B3B]" />
        </div>

      </div>
    </section>
  );
}
