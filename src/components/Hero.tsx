import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="relative w-full min-h-[95vh] lg:min-h-screen bg-[#FAF7F2] flex items-center pt-28 lg:pt-24 pb-16 lg:pb-20 overflow-hidden">
      <div className="max-w-[1520px] mx-auto w-full px-6 sm:px-10 lg:px-16 grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-8 min-h-[85vh]">
        
        {/* Left Column (Text & Editorial Headline) */}
        <div className="lg:col-span-6 flex flex-col justify-center z-10 animate-editorial-fade">
          
          {/* Main Editorial Heading — 30% larger, high-end serif styling */}
          <h1
            className="text-[#1A1008] mb-6 font-cormorant font-light leading-[0.98]"
            style={{
              fontSize: "clamp(4.2rem, 7.5vw, 7.5rem)",
              letterSpacing: "-0.015em",
            }}
          >
            Your Beauty,
            <br />
            Your Story,
            <br />
            <span style={{ color: "#9E7B3B", fontStyle: "italic", fontWeight: 400 }}>Perfected.</span>
          </h1>

          {/* Subtitle / Services list with delicate tracking */}
          <div className="flex items-center gap-2 mb-12">
            <span
              className="text-[#1A1008]/75 font-medium text-[11px] tracking-[0.28em] uppercase"
            >
              BRIDAL &bull; ENGAGEMENT &bull; PARTY &bull; EDITORIAL
            </span>
          </div>

          {/* Action Buttons — Minimal luxury aesthetic */}
          <div className="flex flex-wrap items-center gap-5 mb-14">
            <Link
              to="/portfolio"
              className="inline-flex items-center justify-center transition-all duration-300 no-underline text-[#FAF7F2] hover:bg-[#85652D] text-[11px] font-medium tracking-[0.24em] uppercase py-4 px-10 rounded-[1px] shadow-sm"
              style={{ backgroundColor: "#9E7B3B" }}
            >
              VIEW MY WORK
            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center justify-center transition-all duration-300 no-underline text-[#9E7B3B] hover:bg-[#9E7B3B] hover:text-[#FAF7F2] text-[11px] font-medium tracking-[0.24em] uppercase py-4 px-10 rounded-[1px] border border-[#9E7B3B] bg-transparent"
            >
              BOOK YOUR DATE
            </Link>
          </div>

          {/* Minimal Scroll Indicator */}
          <div className="flex items-center gap-3">
            <div className="w-4 h-8 rounded-full border border-[#1A1008]/25 flex items-start justify-center p-1">
              <span className="w-1 h-2 bg-[#9E7B3B] rounded-full animate-bounce" />
            </div>
            <span
              className="text-[#1A1008]/60 text-[10px] tracking-[0.25em] uppercase font-medium"
            >
              SCROLL TO DISCOVER
            </span>
          </div>

        </div>

        {/* Right Column: 35% Larger Editorial Hero Bride Portrait */}
        <div className="lg:col-span-6 relative flex items-center justify-center lg:justify-end h-[560px] sm:h-[680px] lg:h-[800px] w-full animate-editorial-fade">
          <div className="editorial-img-card relative w-full h-full max-w-[680px] rounded-[2px] overflow-hidden shadow-lg group">
            <img
              src="/images/hero-bride.jpg"
              alt="Ayesha Juthani Luxury Bridal Makeup"
              className="w-full h-full object-cover object-top"
            />
            {/* Subtle soft edge gradient on left & bottom for seamless ivory blending */}
            <div
              className="absolute inset-0 pointer-events-none hidden lg:block"
              style={{
                background: "linear-gradient(to right, #FAF7F2 0%, transparent 14%)",
              }}
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: "linear-gradient(to top, #FAF7F2 0%, transparent 10%)",
              }}
            />
          </div>
        </div>

      </div>
    </section>
  );
}
