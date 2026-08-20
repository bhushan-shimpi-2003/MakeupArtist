"use client";

import Link from "next/link";
import { navLinks, siteConfig } from "@/lib/data";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#1A1008] py-16 px-8 lg:px-16">
      <div className="max-w-[1440px] mx-auto">

        {/* Top Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 pb-12 border-b border-[#3D2B1A]">

          {/* Brand */}
          <div className="flex flex-col gap-3">
            <Link href="/" className="no-underline">
              <span
                className="block text-[#FAF7F2]"
                style={{
                  fontFamily: "var(--font-cormorant)",
                  fontSize: "1.5rem",
                  fontWeight: 400,
                  letterSpacing: "0.1em",
                }}
              >
                Ayesha Juthani
              </span>
              <span
                className="block text-[#C9A96E] mt-1"
                style={{
                  fontFamily: "var(--font-montserrat)",
                  fontSize: "0.55rem",
                  letterSpacing: "0.3em",
                  textTransform: "uppercase",
                }}
              >
                Makeup Artist
              </span>
            </Link>
            <p
              className="text-[#FAF7F2]/50 mt-4"
              style={{
                fontFamily: "var(--font-montserrat)",
                fontSize: "0.75rem",
                lineHeight: 1.8,
              }}
            >
              Crafting looks as unique as you.
              <br />
              Luxury bridal makeup artistry.
            </p>
          </div>

          {/* Navigation */}
          <nav className="flex flex-col gap-4">
            <span
              className="text-[#C9A96E] mb-2"
              style={{
                fontFamily: "var(--font-montserrat)",
                fontSize: "0.6rem",
                letterSpacing: "0.25em",
                textTransform: "uppercase",
              }}
            >
              Pages
            </span>
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[#FAF7F2]/60 hover:text-[#FAF7F2] transition-colors duration-300 no-underline"
                style={{
                  fontFamily: "var(--font-montserrat)",
                  fontSize: "0.72rem",
                  letterSpacing: "0.1em",
                }}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Social */}
          <div className="flex flex-col gap-4">
            <span
              className="text-[#C9A96E] mb-2"
              style={{
                fontFamily: "var(--font-montserrat)",
                fontSize: "0.6rem",
                letterSpacing: "0.25em",
                textTransform: "uppercase",
              }}
            >
              Connect
            </span>
            <a
              href={siteConfig.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#FAF7F2]/60 hover:text-[#FAF7F2] transition-colors duration-300 no-underline flex items-center gap-2"
              style={{
                fontFamily: "var(--font-montserrat)",
                fontSize: "0.72rem",
                letterSpacing: "0.1em",
              }}
            >
              {/* Instagram icon */}
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="5" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
              </svg>
              Instagram
            </a>
            {/* [PLACEHOLDER] WhatsApp — replace with real number */}
            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#FAF7F2]/60 hover:text-[#FAF7F2] transition-colors duration-300 no-underline flex items-center gap-2"
              style={{
                fontFamily: "var(--font-montserrat)",
                fontSize: "0.72rem",
                letterSpacing: "0.1em",
              }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
              </svg>
              WhatsApp {/* [PLACEHOLDER] */}
            </a>
            {/* [PLACEHOLDER] Email — replace with real email */}
            <a
              href={siteConfig.email}
              className="text-[#FAF7F2]/60 hover:text-[#FAF7F2] transition-colors duration-300 no-underline flex items-center gap-2"
              style={{
                fontFamily: "var(--font-montserrat)",
                fontSize: "0.72rem",
                letterSpacing: "0.1em",
              }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                <polyline points="22,6 12,13 2,6"/>
              </svg>
              {siteConfig.emailDisplay} {/* [PLACEHOLDER] */}
            </a>
          </div>
        </div>

        {/* Bottom Row */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p
            className="text-[#FAF7F2]/30"
            style={{
              fontFamily: "var(--font-montserrat)",
              fontSize: "0.65rem",
              letterSpacing: "0.1em",
            }}
          >
            &copy; {year} Ayesha Juthani. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link
              href="/contact"
              className="text-[#FAF7F2]/30 hover:text-[#C9A96E] transition-colors duration-300 no-underline"
              style={{
                fontFamily: "var(--font-montserrat)",
                fontSize: "0.6rem",
                letterSpacing: "0.15em",
                textTransform: "uppercase",
              }}
            >
              Book a Session
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
