import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="relative w-full bg-[#FAF7F2] flex items-center pt-24 lg:pt-20 pb-8 lg:pb-12 overflow-hidden">
      <div className="max-w-[1440px] mx-auto w-full px-6 sm:px-10 lg:px-14 grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-6">
        
        {/* Left Column (Text) */}
        <div className="lg:col-span-6 flex flex-col justify-center z-10 animate-fade-in">
          
          {/* Main Editorial Heading */}
          <h1
            className="text-[#1A1008] mb-5 font-cormorant font-normal leading-[1.04]"
            style={{
              fontSize: "clamp(3.2rem, 5.8vw, 5.4rem)",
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
          <div className="flex items-center gap-2 mb-8">
            <span
              className="text-[#1A1008]/80 font-medium text-[10px] tracking-[0.22em] uppercase"
            >
              BRIDAL &bull; ENGAGEMENT &bull; PARTY &bull; EDITORIAL
            </span>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 mb-10">
            <Link
              to="/portfolio"
              className="inline-flex items-center justify-center transition-all duration-300 no-underline text-[#FAF7F2] hover:bg-[#85652D] hover:shadow-lg text-[11px] font-medium tracking-[0.2em] uppercase py-3.5 px-8 rounded-[2px] shadow-md"
              style={{ backgroundColor: "#9E7B3B" }}
            >
              VIEW MY WORK
            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center justify-center transition-all duration-300 no-underline text-[#9E7B3B] hover:bg-[#9E7B3B] hover:text-[#FAF7F2] text-[11px] font-medium tracking-[0.2em] uppercase py-3.5 px-8 rounded-[2px] border-[1.5px] border-[#9E7B3B] bg-transparent"
            >
              BOOK YOUR DATE
            </Link>
          </div>

          {/* Scroll to Discover Indicator */}
          <div className="flex items-center gap-3">
            <div className="w-5 h-9 rounded-full border border-[#1A1008]/30 flex items-start justify-center p-1.5">
              <span className="w-1 h-2.5 bg-[#9E7B3B] rounded-full animate-bounce" />
            </div>
            <span
              className="text-[#1A1008]/70 text-[9px] tracking-[0.22em] uppercase font-medium"
            >
              SCROLL TO DISCOVER
            </span>
          </div>

        </div>

        {/* Right Column (Hero Bride Portrait with subtle floating animation & soft edges) */}
        <div className="lg:col-span-6 relative flex items-center justify-center lg:justify-end h-[420px] sm:h-[520px] lg:h-[620px] w-full animate-fade-in">
          <div className="relative w-full h-full max-w-[580px] rounded-lg overflow-hidden shadow-xl img-luxury-card group">
            <img
              src="/images/hero-bride.jpg"
              alt="Ayesha Juthani Luxury Bridal Makeup"
              className="w-full h-full object-cover object-top transition-transform duration-1000 group-hover:scale-105"
            />
            {/* Left and Bottom soft fades for seamless blending into ivory background */}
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
