import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="relative w-full bg-[#FAF7F2] flex items-center pt-20 lg:pt-16 pb-6 lg:pb-10 overflow-hidden">
      <div className="max-w-[1440px] mx-auto w-full px-6 sm:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-8">
        
        {/* Left Column (Text & Editorial Headline) */}
        <div className="lg:col-span-6 flex flex-col justify-center z-10 animate-editorial-fade">
          
          {/* Main Editorial Heading */}
          <h1
            className="text-[#1A1008] mb-5 font-cormorant font-light leading-[1.02]"
            style={{
              fontSize: "clamp(3.6rem, 6.5vw, 6.2rem)",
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
          <div className="flex items-center gap-2 mb-10">
            <span
              className="text-[#1A1008]/75 font-medium text-[11px] tracking-[0.26em] uppercase"
            >
              BRIDAL &bull; ENGAGEMENT &bull; PARTY &bull; EDITORIAL
            </span>
          </div>

          {/* Action Buttons — Single Horizontal Line on All Screens */}
          <div className="flex flex-row items-center gap-3 sm:gap-4 mb-8 sm:mb-12 w-full max-w-sm sm:max-w-none">
            <Link
              to="/portfolio"
              className="flex-1 sm:flex-initial inline-flex items-center justify-center transition-all duration-300 no-underline text-[#FAF7F2] hover:bg-[#85652D] text-[10px] sm:text-[11px] font-medium tracking-[0.16em] sm:tracking-[0.22em] uppercase py-3 sm:py-3.5 px-3 sm:px-8 rounded-[1px] shadow-sm text-center whitespace-nowrap"
              style={{ backgroundColor: "#9E7B3B" }}
            >
              VIEW MY WORK
            </Link>

            <Link
              to="/contact"
              className="flex-1 sm:flex-initial inline-flex items-center justify-center transition-all duration-300 no-underline text-[#9E7B3B] hover:bg-[#9E7B3B] hover:text-[#FAF7F2] text-[10px] sm:text-[11px] font-medium tracking-[0.16em] sm:tracking-[0.22em] uppercase py-3 sm:py-3.5 px-3 sm:px-8 rounded-[1px] border border-[#9E7B3B] bg-transparent text-center whitespace-nowrap"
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
              className="text-[#1A1008]/60 text-[10px] tracking-[0.24em] uppercase font-medium"
            >
              SCROLL TO DISCOVER
            </span>
          </div>

        </div>

        {/* Right Column: Perfectly Proportioned Editorial Hero Bride Portrait */}
        <div className="lg:col-span-6 relative flex items-center justify-center lg:justify-end h-[440px] sm:h-[520px] lg:h-[600px] w-full animate-editorial-fade">
          <div className="editorial-img-card relative w-full h-full max-w-[500px] lg:max-w-[540px] rounded-[2px] overflow-hidden shadow-md group">
            <img
              src="/images/hero-bride.jpg"
              alt="Ayesha Juthani Luxury Bridal Makeup"
              className="w-full h-full object-cover object-top"
            />
            {/* Subtle soft edge gradient on left & bottom for seamless ivory blending */}
            <div
              className="absolute inset-0 pointer-events-none hidden lg:block"
              style={{
                background: "linear-gradient(to right, #FAF7F2 0%, transparent 12%)",
              }}
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: "linear-gradient(to top, #FAF7F2 0%, transparent 8%)",
              }}
            />
          </div>
        </div>

      </div>
    </section>
  );
}
