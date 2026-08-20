import { testimonials } from "../lib/data";

export default function Testimonials() {
  return (
    <section className="py-12 lg:py-16 bg-[#FAF7F2] border-t border-[#E8E2D6]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
        
        {/* Section Heading */}
        <div className="text-center mb-12">
          <h2
            className="text-[#1A1008] uppercase tracking-[0.25em] font-cormorant text-3xl sm:text-4xl font-normal"
            style={{ letterSpacing: "0.22em" }}
          >
            KIND WORDS
          </h2>
          <div className="w-12 h-px bg-[#9E7B3B] mx-auto mt-4" />
        </div>

        {/* 3 Columns Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 text-center">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center justify-between px-4 py-4 rounded transition-all duration-300 hover:bg-[#F0EBE1]/50"
            >
              
              {/* Gold Quote Mark */}
              <div
                className="text-[#9E7B3B] text-4xl mb-2 select-none font-serif leading-none transition-transform duration-300 hover:scale-120"
              >
                ““
              </div>

              {/* Quote Body */}
              <p
                className="text-[#1A1008]/85 text-xs sm:text-[13px] leading-relaxed mb-5 max-w-xs italic"
              >
                {t.quote}
              </p>

              {/* Client Name */}
              <span
                className="text-[#1A1008] uppercase tracking-[0.2em] font-semibold text-[11px]"
              >
                {t.name}
              </span>

            </div>
          ))}
        </div>

        {/* Carousel Dots indicator matching mockup */}
        <div className="flex items-center justify-center gap-2 mt-10">
          <span className="w-2 h-2 rounded-full border border-[#9E7B3B] transition-transform duration-300 hover:scale-125" />
          <span className="w-2 h-2 rounded-full bg-[#9E7B3B] transition-transform duration-300 hover:scale-125" />
          <span className="w-2 h-2 rounded-full border border-[#9E7B3B] transition-transform duration-300 hover:scale-125" />
        </div>

      </div>
    </section>
  );
}
