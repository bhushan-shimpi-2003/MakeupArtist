"use client";

import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-[92vh] lg:min-h-screen w-full bg-[#FAF7F2] flex items-center pt-24 lg:pt-20 overflow-hidden">
      <div className="max-w-[1440px] mx-auto w-full px-6 sm:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-4 min-h-[85vh]">
        
        {/* Left Column (Text) */}
        <div className="lg:col-span-6 flex flex-col justify-center z-10 pt-6 lg:pt-0">
          
          {/* Main Editorial Heading */}
          <h1
            className="text-[#1A1008] mb-6"
            style={{
              fontFamily: "var(--font-cormorant)",
              fontSize: "clamp(3.4rem, 6.2vw, 5.8rem)",
              fontWeight: 400,
              lineHeight: 1.05,
              letterSpacing: "-0.01em",
            }}
          >
            Your Beauty,
            <br />
            Your Story,
            <br />
            <span style={{ color: "#9E7B3B" }}>Perfected.</span>
          </h1>

          {/* Subtitle / Services list */}
          <div className="flex items-center gap-2 mb-10">
            <span
              className="text-[#1A1008]/80 font-medium"
              style={{
                fontFamily: "var(--font-montserrat)",
                fontSize: "0.62rem",
                letterSpacing: "0.22em",
                textTransform: "uppercase",
              }}
            >
              BRIDAL &bull; ENGAGEMENT &bull; PARTY &bull; EDITORIAL
            </span>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 mb-14">
            <Link
              href="/portfolio"
              className="inline-flex items-center justify-center transition-all duration-300 no-underline text-[#FAF7F2] hover:bg-[#85652D]"
              style={{
                backgroundColor: "#9E7B3B",
                padding: "0.85rem 2.2rem",
                fontFamily: "var(--font-montserrat)",
                fontSize: "0.65rem",
                fontWeight: 500,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                borderRadius: "2px",
                boxShadow: "0 4px 15px rgba(158, 123, 59, 0.25)",
              }}
            >
              VIEW MY WORK
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center justify-center transition-all duration-300 no-underline text-[#9E7B3B] hover:bg-[#9E7B3B] hover:text-[#FAF7F2]"
              style={{
                border: "1.5px solid #9E7B3B",
                padding: "0.82rem 2.2rem",
                fontFamily: "var(--font-montserrat)",
                fontSize: "0.65rem",
                fontWeight: 500,
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                borderRadius: "2px",
                backgroundColor: "transparent",
              }}
            >
              BOOK YOUR DATE
            </Link>
          </div>

          {/* Scroll to Discover Indicator */}
          <div className="flex items-center gap-3 mt-2">
            <div className="w-5 h-9 rounded-full border border-[#1A1008]/30 flex items-start justify-center p-1.5">
              <span className="w-1 h-2.5 bg-[#9E7B3B] rounded-full animate-bounce" />
            </div>
            <span
              className="text-[#1A1008]/70"
              style={{
                fontFamily: "var(--font-montserrat)",
                fontSize: "0.58rem",
                letterSpacing: "0.22em",
                textTransform: "uppercase",
              }}
            >
              SCROLL TO DISCOVER
            </span>
          </div>

        </div>

        {/* Right Column (Hero Bride Portrait) */}
        <div className="lg:col-span-6 relative flex items-center justify-center lg:justify-end h-[480px] sm:h-[580px] lg:h-[720px] w-full">
          <div className="relative w-full h-full max-w-[620px] rounded-lg overflow-hidden shadow-2xl">
            <Image
              src="/images/hero-bride.jpg"
              alt="Ayesha Juthani Luxury Bridal Makeup"
              fill
              priority
              className="object-cover object-center"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            {/* Subtle soft edge gradient on the left edge */}
            <div
              className="absolute inset-0 pointer-events-none hidden lg:block"
              style={{
                background: "linear-gradient(to right, #FAF7F2 0%, transparent 12%)",
              }}
            />
          </div>
        </div>

      </div>
    </section>
  );
}
