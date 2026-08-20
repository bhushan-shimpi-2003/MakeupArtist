import { testimonials } from "../lib/data";

export default function Testimonials() {
  return (
    <section className="py-20 lg:py-28 bg-[#FAF7F2]">
      <div className="max-w-[1520px] mx-auto px-6 sm:px-10 lg:px-16">
        
        {/* Section Heading — 25% Larger with generous whitespace separation */}
        <div className="text-center mb-16">
          <span className="text-[#9E7B3B] uppercase tracking-[0.28em] text-[11px] font-medium block mb-3">
            CLIENT EXPERIENCES
          </span>
          <h2
            className="text-[#1A1008] uppercase tracking-[0.2em] font-cormorant font-light"
            style={{
              fontSize: "clamp(2.5rem, 4.2vw, 4.2rem)",
            }}
          >
            KIND WORDS
          </h2>
          <div className="w-10 h-px bg-[#9E7B3B] mx-auto mt-4" />
        </div>

        {/* 3 Columns Testimonials — Clean, airy, no heavy cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-14 text-center">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center justify-between px-6 py-6 transition-all duration-300 hover:-translate-y-1"
            >
              
              {/* Gold Quote Mark */}
              <div
                className="text-[#9E7B3B] text-4xl mb-4 select-none font-serif leading-none opacity-80"
              >
                ““
              </div>

              {/* Quote Body */}
              <p
                className="text-[#1A1008]/80 text-sm leading-relaxed mb-8 max-w-sm italic font-light"
              >
                {t.quote}
              </p>

              {/* Client Name */}
              <span
                className="text-[#1A1008] uppercase tracking-[0.24em] font-medium text-[11px]"
              >
                {t.name}
              </span>

            </div>
          ))}
        </div>

        {/* Subtle Carousel Indicator */}
        <div className="flex items-center justify-center gap-2.5 mt-12">
          <span className="w-1.5 h-1.5 rounded-full border border-[#9E7B3B]/60" />
          <span className="w-2 h-2 rounded-full bg-[#9E7B3B]" />
          <span className="w-1.5 h-1.5 rounded-full border border-[#9E7B3B]/60" />
        </div>

      </div>
    </section>
  );
}
