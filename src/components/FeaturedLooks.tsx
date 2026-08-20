import { Link } from "react-router-dom";
import { featuredLooks } from "../lib/data";

export default function FeaturedLooks() {
  return (
    <section className="py-12 lg:py-16 bg-[#FAF7F2]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          
          {/* Left Column: Heading & Text (~35% width) */}
          <div className="lg:col-span-4 flex flex-col justify-center">
            
            <span
              className="text-[#9E7B3B] uppercase mb-3 text-[10px] tracking-[0.22em] font-medium"
            >
              FEATURED LOOKS
            </span>

            <h2
              className="text-[#1A1008] mb-5 font-cormorant font-normal leading-[1.12]"
              style={{
                fontSize: "clamp(2.2rem, 3.8vw, 3.5rem)",
              }}
            >
              Crafting Looks
              <br />
              as <span style={{ color: "#9E7B3B" }}>Unique</span> as You.
            </h2>

            <p
              className="text-[#1A1008]/80 mb-6 max-w-sm text-xs sm:text-[13px] leading-relaxed"
            >
              Every look is a blend of elegance, creativity and your personality.
            </p>

            <div>
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-2 text-[#9E7B3B] hover:text-[#1A1008] transition-colors duration-200 no-underline font-medium text-[11px] tracking-[0.2em] uppercase group"
              >
                EXPLORE PORTFOLIO <span className="transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
              </Link>
            </div>

          </div>

          {/* Right Column: 3 Vertical Cards Side-by-Side with Animations (~65% width) */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
            {featuredLooks.map((look) => (
              <div
                key={look.id}
                className="img-luxury-card group relative h-[340px] sm:h-[380px] lg:h-[420px] rounded overflow-hidden shadow-md cursor-pointer"
              >
                {/* Image with smooth zoom on hover */}
                <img
                  src={look.image}
                  alt={look.alt}
                  className="w-full h-full object-cover object-top"
                />

                {/* Subtle dark gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Floating White Center Badge at Bottom */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[80%] bg-white/95 backdrop-blur-sm py-2.5 px-3 text-center shadow-lg border border-[#E8E2D6] transition-all duration-300 group-hover:bg-white group-hover:border-[#9E7B3B]/50">
                  <span
                    className="block text-[#9E7B3B] text-[9px] tracking-[0.22em] font-semibold"
                  >
                    {look.number}
                  </span>
                  <span
                    className="block text-[#1A1008] uppercase mt-0.5 text-[10px] tracking-[0.2em] font-semibold"
                  >
                    {look.category}
                  </span>
                </div>

              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
