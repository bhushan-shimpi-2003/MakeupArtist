"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { navLinks, siteConfig } from "@/lib/data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent body scroll when menu open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
          scrolled
            ? "bg-[#FAF7F2]/95 backdrop-blur-sm border-b border-[#E5DDD1] py-4 shadow-sm"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-8 flex items-center justify-between">
          {/* Logo / Brand */}
          <Link href="/" className="flex flex-col leading-none no-underline" onClick={closeMenu}>
            <span
              className="text-[#1A1008] tracking-[0.18em] uppercase"
              style={{
                fontFamily: "var(--font-cormorant)",
                fontSize: "1.05rem",
                fontWeight: 500,
              }}
            >
              Ayesha Juthani
            </span>
            <span
              className="text-[#C9A96E] tracking-[0.3em] uppercase mt-0.5"
              style={{
                fontFamily: "var(--font-montserrat)",
                fontSize: "0.55rem",
                fontWeight: 400,
              }}
            >
              Makeup Artist
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[#1A1008] hover:text-[#C9A96E] transition-colors duration-300 no-underline"
                style={{
                  fontFamily: "var(--font-montserrat)",
                  fontSize: "0.6rem",
                  fontWeight: 500,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                }}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* CTA + Hamburger */}
          <div className="flex items-center gap-6">
            <Link
              href="/contact"
              className="hidden lg:inline-flex btn-primary text-xs"
              style={{ padding: "0.7rem 1.75rem" }}
            >
              Book Your Date
            </Link>

            {/* Hamburger — mobile only */}
            <button
              className="lg:hidden flex flex-col gap-1.5 p-1 z-50 relative"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
            >
              <span
                className={`block h-px w-7 bg-[#1A1008] transition-all duration-300 ${
                  menuOpen ? "rotate-45 translate-y-[9px]" : ""
                }`}
              />
              <span
                className={`block h-px w-5 bg-[#1A1008] transition-all duration-300 ${
                  menuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block h-px w-7 bg-[#1A1008] transition-all duration-300 ${
                  menuOpen ? "-rotate-45 -translate-y-[5px]" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        ref={menuRef}
        className={`fixed inset-0 z-40 bg-[#1A1008] flex flex-col items-center justify-center transition-all duration-700 ${
          menuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <nav className="flex flex-col items-center gap-8">
          {navLinks.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className="text-[#FAF7F2] hover:text-[#C9A96E] transition-colors duration-300 no-underline"
              style={{
                fontFamily: "var(--font-cormorant)",
                fontSize: "2.5rem",
                fontWeight: 400,
                letterSpacing: "0.08em",
                transform: menuOpen ? "translateY(0)" : "translateY(20px)",
                opacity: menuOpen ? 1 : 0,
                transition: `all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${i * 0.08}s`,
              }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="mt-12 flex flex-col items-center gap-4">
          <Link
            href="/contact"
            onClick={closeMenu}
            className="btn-outline-ivory"
            style={{ fontSize: "0.65rem", padding: "0.75rem 2rem" }}
          >
            Book Your Date
          </Link>
          <a
            href={siteConfig.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#C9A96E] mt-4"
            style={{
              fontFamily: "var(--font-montserrat)",
              fontSize: "0.6rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
            }}
          >
            {siteConfig.instagramHandle}
          </a>
        </div>
      </div>
    </>
  );
}
