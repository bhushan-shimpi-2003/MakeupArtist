import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { navLinks, siteConfig } from "../lib/data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#E8E2D6] py-3.5 shadow-sm"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 flex items-center justify-between">
          
          {/* Logo / Brand — exact match from mockup */}
          <Link to="/" className="flex flex-col items-center leading-none no-underline group" onClick={closeMenu}>
            <div className="flex items-center gap-2">
              <span className="w-5 h-px bg-[#1A1008]/40" />
              <span
                className="text-[#1A1008] uppercase tracking-[0.25em] font-cormorant text-lg font-medium"
                style={{ letterSpacing: "0.22em" }}
              >
                AYESHA JUTHANI
              </span>
              <span className="w-5 h-px bg-[#1A1008]/40" />
            </div>
            <span
              className="text-[#1A1008]/70 uppercase mt-1 tracking-[0.35em] text-[9px] font-normal"
            >
              MAKEUP ARTIST
            </span>
          </Link>

          {/* Center Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="text-[#1A1008]/85 hover:text-[#9E7B3B] transition-colors duration-200 no-underline text-[10px] font-medium tracking-[0.2em] uppercase"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right Button / Mobile Menu Toggle */}
          <div className="flex items-center gap-4">
            <Link
              to="/contact"
              className="hidden sm:inline-flex items-center justify-center transition-all duration-300 no-underline text-[#FAF7F2] hover:bg-[#85652D] text-[10px] font-medium tracking-[0.18em] uppercase py-2.5 px-5 rounded-[3px] shadow-sm"
              style={{ backgroundColor: "#9E7B3B" }}
            >
              BOOK YOUR DATE
            </Link>

            {/* Mobile Hamburger button */}
            <button
              className="lg:hidden flex flex-col justify-center items-center gap-1.5 p-2 z-50 rounded"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle Navigation"
            >
              <span
                className={`block h-[1.5px] w-6 bg-[#1A1008] transition-all duration-300 ${
                  menuOpen ? "rotate-45 translate-y-[7.5px]" : ""
                }`}
              />
              <span
                className={`block h-[1.5px] w-6 bg-[#1A1008] transition-all duration-300 ${
                  menuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block h-[1.5px] w-6 bg-[#1A1008] transition-all duration-300 ${
                  menuOpen ? "-rotate-45 -translate-y-[7.5px]" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-[#1A1008] flex flex-col items-center justify-center transition-all duration-500 ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <nav className="flex flex-col items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              onClick={closeMenu}
              className="text-[#FAF7F2] hover:text-[#9E7B3B] transition-colors duration-200 no-underline font-cormorant text-3xl tracking-widest"
            >
              {link.label}
            </Link>
          ))}
          <div className="mt-8 flex flex-col items-center gap-4">
            <Link
              to="/contact"
              onClick={closeMenu}
              className="py-3 px-8 text-xs font-semibold tracking-widest text-[#FAF7F2] rounded uppercase"
              style={{ backgroundColor: "#9E7B3B" }}
            >
              BOOK YOUR DATE
            </Link>
            <a
              href={siteConfig.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#9E7B3B] text-xs tracking-widest mt-2 uppercase"
            >
              {siteConfig.instagramHandle}
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}
