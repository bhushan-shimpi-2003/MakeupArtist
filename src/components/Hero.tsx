"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  const [loaded, setLoaded] = useState(false);
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    // Trigger entrance animations after mount
    const timer = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen w-full overflow-hidden bg-[#FAF7F2] flex items-center"
      style={{ paddingTop: "5rem" }}
    >
      {/* ─── Desktop Layout: Two Columns ─── */}
      <div className="max-w-[1440px] mx-auto w-full px-8 lg:px-16 flex flex-col lg:flex-row items-center min-h-screen">

        {/* Left Column — Text */}
        <div
          className="w-full lg:w-[45%] flex flex-col justify-center pt-24 pb-16 lg:pt-0 lg:pb-0 z-10 order-1 lg:order-none"
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? "translateY(0)" : "translateY(40px)",
            transition: "all 1.2s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.2s",
          }}
        >
          {/* Pre-heading label */}
          <div
            className="flex items-center gap-3 mb-8"
            style={{
              opacity: loaded ? 1 : 0,
              transform: loaded ? "translateY(0)" : "translateY(20px)",
              transition: "all 0.9s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.1s",
            }}
          >
            <span className="block w-8 h-px bg-[#C9A96E]" />
            <span
              className="section-label"
              style={{ color: "#C9A96E" }}
            >
              Luxury Bridal Artistry
            </span>
          </div>

          {/* Main Heading */}
          <h1
            className="text-[#1A1008] mb-6"
            style={{
              fontFamily: "var(--font-cormorant)",
              fontSize: "clamp(3.2rem, 7vw, 6.5rem)",
              fontWeight: 300,
              lineHeight: 1.05,
              letterSpacing: "-0.01em",
            }}
          >
            Your Beauty,
            <br />
            Your Story,
            <br />
            <em style={{ color: "#C9A96E", fontStyle: "italic" }}>Perfected.</em>
          </h1>

          {/* Tagline row */}
          <div
            className="flex items-center gap-3 mb-10"
            style={{
              opacity: loaded ? 1 : 0,
              transform: loaded ? "translateY(0)" : "translateY(20px)",
              transition: "all 0.9s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.4s",
            }}
          >
            <span
              className="text-[#C9A96E]"
              style={{
                fontFamily: "var(--font-montserrat)",
                fontSize: "0.58rem",
                letterSpacing: "0.3em",
                textTransform: "uppercase",
              }}
            >
              Bridal &bull; Engagement &bull; Party &bull; Editorial
            </span>
          </div>

          {/* CTA Buttons */}
          <div
            className="flex flex-col sm:flex-row gap-4"
            style={{
              opacity: loaded ? 1 : 0,
              transform: loaded ? "translateY(0)" : "translateY(20px)",
              transition: "all 0.9s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.55s",
            }}
          >
            <Link href="/portfolio" className="btn-outline">
              View My Work
            </Link>
            <Link href="/contact" className="btn-primary">
              Book Your Date
            </Link>
          </div>
        </div>

        {/* Right Column — Image */}
        <div
          className="w-full lg:w-[55%] relative flex justify-center lg:justify-end order-2 lg:order-none h-[70vw] lg:h-screen max-h-[100vh]"
          style={{
            opacity: loaded ? 1 : 0,
            transform: loaded ? "scale(1)" : "scale(1.03)",
            transition: "all 1.4s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.3s",
          }}
        >
          {/* Decorative accent */}
          <div
            className="absolute top-8 right-8 lg:top-16 lg:right-0 w-48 h-48 lg:w-64 lg:h-64 border border-[#C9A96E]/25 z-10 hidden md:block"
            style={{ transform: "translate(1rem, -1rem)" }}
          />

          <div className="relative w-full h-full lg:absolute lg:inset-0">
            <Image
              src="https://images.unsplash.com/photo-1614086138734-f76a50acf7a0?w=900&h=1200&fit=crop&q=85"
              alt="Ayesha Juthani — Luxury Bridal Makeup Artist [PLACEHOLDER: Replace with Ayesha's actual portrait]"
              fill
              priority
              className="object-cover object-top"
              sizes="(max-width: 1024px) 100vw, 55vw"
            />
            {/* Subtle gradient fade on left edge to blend with ivory background */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to right, #FAF7F2 0%, transparent 20%)",
              }}
            />
            {/* Bottom fade */}
            <div
              className="absolute bottom-0 left-0 right-0 h-32"
              style={{
                background:
                  "linear-gradient(to top, #FAF7F2 0%, transparent 100%)",
              }}
            />
          </div>
        </div>
      </div>

      {/* ─── Scroll indicator ─── */}
      <div
        className="absolute bottom-8 left-8 lg:left-16 flex items-center gap-4 z-20"
        style={{
          opacity: loaded ? 1 : 0,
          transition: "all 1s ease 1.2s",
        }}
      >
        <div className="flex flex-col items-center gap-2">
          <div
            className="w-px h-12 bg-[#C9A96E]"
            style={{ animation: "scrollLine 2s ease-in-out infinite" }}
          />
        </div>
        <span
          className="section-label"
          style={{ writingMode: "vertical-lr", transform: "rotate(180deg)", color: "#C9A96E" }}
        >
          Scroll to Discover
        </span>
      </div>

      <style jsx>{`
        @keyframes scrollLine {
          0% { transform: scaleY(0); transform-origin: top; }
          50% { transform: scaleY(1); transform-origin: top; }
          51% { transform: scaleY(1); transform-origin: bottom; }
          100% { transform: scaleY(0); transform-origin: bottom; }
        }
      `}</style>
    </section>
  );
}
