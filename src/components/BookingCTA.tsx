"use client";

import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/data";

export default function BookingCTA() {
  return (
    <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1583001931096-959e9a1a6223?w=1920&h=1080&fit=crop&q=85"
          alt="Indian bridal wedding day — Ayesha Juthani [PLACEHOLDER]"
          fill
          className="object-cover object-center"
          sizes="100vw"
          loading="lazy"
        />
        {/* Dark overlay */}
        <div
          className="absolute inset-0"
          style={{ background: "rgba(26, 16, 8, 0.75)" }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-8 max-w-4xl mx-auto">
        {/* Pre-heading */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <span className="block w-8 h-px bg-[#C9A96E]" />
          <span
            style={{
              fontFamily: "var(--font-montserrat)",
              fontSize: "0.6rem",
              letterSpacing: "0.3em",
              textTransform: "uppercase",
              color: "#C9A96E",
            }}
          >
            The Grand Day
          </span>
          <span className="block w-8 h-px bg-[#C9A96E]" />
        </div>

        {/* Main Heading */}
        <h2
          className="text-[#FAF7F2] mb-6"
          style={{
            fontFamily: "var(--font-cormorant)",
            fontSize: "clamp(2.8rem, 7vw, 6rem)",
            fontWeight: 300,
            lineHeight: 1.1,
            letterSpacing: "0.02em",
          }}
        >
          Your Wedding Day
          <br />
          Deserves to Be
          <br />
          <em style={{ color: "#C9A96E" }}>Unforgettable.</em>
        </h2>

        {/* Sub text */}
        <p
          className="text-[#FAF7F2]/80 mb-12"
          style={{
            fontFamily: "var(--font-montserrat)",
            fontSize: "0.85rem",
            letterSpacing: "0.08em",
          }}
        >
          Let&apos;s create your signature look.
        </p>

        {/* CTA Button */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <Link href="/contact" className="btn-outline-ivory">
            Check Availability
          </Link>
        </div>

        {/* Social / Contact / Location links — matching mockup */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10">
          {/* Instagram */}
          <a
            href={siteConfig.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-[#FAF7F2]/70 hover:text-[#C9A96E] transition-colors duration-300 no-underline"
            style={{
              fontFamily: "var(--font-montserrat)",
              fontSize: "0.62rem",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
            }}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="2" y="2" width="20" height="20" rx="5" />
              <circle cx="12" cy="12" r="5" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
            </svg>
            Instagram
          </a>

          <span className="hidden sm:block text-[#C9A96E]/30">|</span>

          {/* WhatsApp */}
          <a
            href={siteConfig.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-[#FAF7F2]/70 hover:text-[#C9A96E] transition-colors duration-300 no-underline"
            style={{
              fontFamily: "var(--font-montserrat)",
              fontSize: "0.62rem",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
            }}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
            </svg>
            WhatsApp
          </a>

          <span className="hidden sm:block text-[#C9A96E]/30">|</span>

          {/* Location */}
          <div
            className="flex items-center gap-2 text-[#FAF7F2]/70"
            style={{
              fontFamily: "var(--font-montserrat)",
              fontSize: "0.62rem",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
            }}
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
              <circle cx="12" cy="10" r="3"/>
            </svg>
            {siteConfig.location}
          </div>
        </div>
      </div>
    </section>
  );
}
