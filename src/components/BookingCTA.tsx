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
          src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=1920&h=1080&fit=crop&q=80"
          alt="Bridal wedding day background [PLACEHOLDER: replace with Ayesha's actual work]"
          fill
          className="object-cover"
          sizes="100vw"
          loading="lazy"
        />
        {/* Dark overlay */}
        <div
          className="absolute inset-0"
          style={{ background: "rgba(26, 16, 8, 0.72)" }}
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
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
          <Link href="/contact" className="btn-outline-ivory">
            Check Availability
          </Link>
        </div>

        {/* Social/Contact links */}
        <div className="flex items-center justify-center gap-8">
          <a
            href={siteConfig.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#FAF7F2]/60 hover:text-[#C9A96E] transition-colors duration-300 no-underline"
            style={{
              fontFamily: "var(--font-montserrat)",
              fontSize: "0.6rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
            }}
          >
            Instagram
          </a>
          <span className="text-[#C9A96E]/40 text-xs">·</span>
          {/* [PLACEHOLDER] WhatsApp link — replace phone number */}
          <a
            href={siteConfig.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#FAF7F2]/60 hover:text-[#C9A96E] transition-colors duration-300 no-underline"
            style={{
              fontFamily: "var(--font-montserrat)",
              fontSize: "0.6rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
            }}
          >
            WhatsApp
          </a>
          <span className="text-[#C9A96E]/40 text-xs">·</span>
          <Link
            href="/contact"
            className="text-[#FAF7F2]/60 hover:text-[#C9A96E] transition-colors duration-300 no-underline"
            style={{
              fontFamily: "var(--font-montserrat)",
              fontSize: "0.6rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
            }}
          >
            Contact
          </Link>
        </div>
      </div>
    </section>
  );
}
