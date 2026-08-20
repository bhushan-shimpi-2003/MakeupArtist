"use client";

import Image from "next/image";
import Link from "next/link";
import { featuredLooks } from "@/lib/data";

export default function FeaturedLooks() {
  return (
    <section className="py-20 lg:py-28 bg-[#FAF7F2]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          
          {/* Left Column: Heading & Text (~35% width) */}
          <div className="lg:col-span-4 flex flex-col justify-center">
            
            <span
              className="text-[#9E7B3B] uppercase mb-4"
              style={{
                fontFamily: "var(--font-montserrat)",
                fontSize: "0.62rem",
                letterSpacing: "0.22em",
                fontWeight: 500,
              }}
            >
              FEATURED LOOKS
            </span>

            <h2
              className="text-[#1A1008] mb-6"
              style={{
                fontFamily: "var(--font-cormorant)",
                fontSize: "clamp(2.4rem, 4vw, 3.8rem)",
                fontWeight: 400,
                lineHeight: 1.12,
              }}
            >
              Crafting Looks
              <br />
              as <span style={{ color: "#9E7B3B" }}>Unique</span> as You.
            </h2>

            <p
              className="text-[#1A1008]/80 mb-8 max-w-sm"
              style={{
                fontFamily: "var(--font-montserrat)",
                fontSize: "0.82rem",
                lineHeight: 1.8,
              }}
            >
              Every look is a blend of elegance, creativity and your personality.
            </p>

            <div>
              <Link
                href="/portfolio"
                className="inline-flex items-center gap-2 text-[#9E7B3B] hover:text-[#1A1008] transition-colors duration-200 no-underline font-medium"
                style={{
                  fontFamily: "var(--font-montserrat)",
                  fontSize: "0.68rem",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                }}
              >
                EXPLORE PORTFOLIO &rarr;
              </Link>
            </div>

          </div>

          {/* Right Column: 3 Vertical Cards Side-by-Side (~65% width) */}
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
            {featuredLooks.map((look) => (
              <div
                key={look.id}
                className="group relative h-[380px] sm:h-[420px] lg:h-[460px] rounded overflow-hidden shadow-md cursor-pointer"
              >
                {/* Image with subtle zoom on hover */}
                <Image
                  src={look.image}
                  alt={look.alt}
                  fill
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 25vw"
                />

                {/* Subtle dark gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Floating White Center Badge at Bottom (Exact Mockup Match) */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[78%] bg-white/95 backdrop-blur-sm py-2.5 px-3 text-center shadow-lg border border-[#E8E2D6] transition-transform duration-300 group-hover:-translate-y-1">
                  <span
                    className="block text-[#9E7B3B]"
                    style={{
                      fontFamily: "var(--font-montserrat)",
                      fontSize: "0.58rem",
                      letterSpacing: "0.22em",
                      fontWeight: 600,
                    }}
                  >
                    {look.number}
                  </span>
                  <span
                    className="block text-[#1A1008] uppercase mt-0.5"
                    style={{
                      fontFamily: "var(--font-montserrat)",
                      fontSize: "0.62rem",
                      letterSpacing: "0.2em",
                      fontWeight: 600,
                    }}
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
