import { Link } from "react-router-dom";
import { featuredLooks } from "../lib/data";

export default function FeaturedLooks() {
  return (
    <section className="py-20 lg:py-28 bg-[#FAF7F2]">
      <div className="max-w-[1520px] mx-auto px-6 sm:px-10 lg:px-16">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          
          {/* Left Column: Heading & Text (~35% width) */}
          <div className="lg:col-span-4 flex flex-col justify-center">
            
            <span
              className="text-[#9E7B3B] uppercase mb-4 text-[11px] tracking-[0.28em] font-medium"
            >
              FEATURED LOOKS
            </span>

            <h2
              className="text-[#1A1008] mb-6 font-cormorant font-light leading-[1.08]"
              style={{
                fontSize: "clamp(2.8rem, 4.6vw, 4.6rem)",
              }}
            >
              Crafting Looks
              <br />
              as <span style={{ color: "#9E7B3B", fontStyle: "italic", fontWeight: 400 }}>Unique</span> as You.
            </h2>

            <p
              className="text-[#1A1008]/80 mb-8 max-w-md text-sm leading-relaxed"
            >
              Every look is a bespoke blend of editorial elegance, precision skin prep, and your authentic personality.
            </p>

            <div>
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-3 text-[#9E7B3B] hover:text-[#1A1008] transition-colors duration-300 no-underline font-medium text-[11px] tracking-[0.24em] uppercase group"
              >
                EXPLORE PORTFOLIO <span className="transition-transform duration-300 group-hover:translate-x-1.5">&rarr;</span>
              </Link>
            </div>

          </div>

          {/* Right Column: 3 Larger, Prominent Vertical Cards (~65% width) */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-6">
            {featuredLooks.map((look) => (
              <div
                key={look.id}
                className="editorial-img-card group relative h-[440px] sm:h-[500px] lg:h-[580px] rounded-[2px] overflow-hidden shadow-sm cursor-pointer"
              >
                {/* Image with subtle slow zoom */}
                <img
                  src={look.image}
                  alt={look.alt}
                  className="w-full h-full object-cover object-top"
                />

                {/* Gentle vignette on bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Minimal White Floating Badge at Bottom */}
                <div className="absolute bottom-5 left-1/2 -translate-x-1/2 w-[82%] bg-white/95 backdrop-blur-md py-3 px-4 text-center border border-[#EAE4D9] shadow-sm transition-all duration-300 group-hover:bg-white group-hover:border-[#9E7B3B]/40 group-hover:-translate-y-1">
                  <span
                    className="block text-[#9E7B3B] text-[10px] tracking-[0.24em] font-semibold"
                  >
                    {look.number}
                  </span>
                  <span
                    className="block text-[#1A1008] uppercase mt-0.5 text-[11px] tracking-[0.22em] font-medium"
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
