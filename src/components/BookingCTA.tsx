import { Link } from "react-router-dom";
import { siteConfig } from "../lib/data";

export default function BookingCTA() {
  return (
    <section className="relative bg-[#21150C] text-[#FAF7F2] py-20 lg:py-28 overflow-hidden">
      <div className="max-w-[1520px] mx-auto px-6 sm:px-10 lg:px-16">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left Column: Larger Cinematic Bridal Portrait (~45% width, lg:col-span-5) */}
          <div className="lg:col-span-5 editorial-img-card relative h-[420px] sm:h-[500px] lg:h-[620px] rounded-[2px] overflow-hidden shadow-2xl">
            <img
              src="/images/cta-bride.jpg"
              alt="Bridal Beauty - Ayesha Juthani"
              className="w-full h-full object-cover object-center"
            />
            {/* Cinematic soft edge vignette */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: "linear-gradient(to top, rgba(33, 21, 12, 0.6) 0%, transparent 65%)",
              }}
            />
          </div>

          {/* Right Column: Dominant Cinematic Headline + Actions (~55% width, lg:col-span-7) */}
          <div className="lg:col-span-7 flex flex-col justify-center pl-0 lg:pl-6">
            
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-center">
              
              {/* Main Headline & Button (~68% of right) */}
              <div className="md:col-span-8 flex flex-col">
                <span className="text-[#9E7B3B] uppercase tracking-[0.28em] text-[11px] font-medium block mb-4">
                  RESERVE YOUR DATE
                </span>

                <h2
                  className="text-[#FAF7F2] uppercase mb-5 font-cormorant font-light leading-[1.05] tracking-wide"
                  style={{
                    fontSize: "clamp(2.6rem, 4.6vw, 4.5rem)",
                  }}
                >
                  YOUR WEDDING DAY
                  <br />
                  DESERVES TO BE
                  <br />
                  <span style={{ color: "#9E7B3B", fontStyle: "italic" }}>UNFORGETTABLE.</span>
                </h2>

                <p
                  className="text-[#FAF7F2]/75 text-sm sm:text-base mb-8 max-w-md font-light leading-relaxed"
                >
                  Let&apos;s design your signature bridal look and secure your wedding dates.
                </p>

                <div>
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center transition-all duration-300 no-underline text-[#FAF7F2] hover:bg-[#85652D] text-[11px] font-medium tracking-[0.24em] uppercase py-4 px-10 rounded-[1px] shadow-lg"
                    style={{ backgroundColor: "#9E7B3B" }}
                  >
                    CHECK AVAILABILITY
                  </Link>
                </div>
              </div>

              {/* Contact Items (~32% of right) */}
              <div className="md:col-span-4 flex flex-col gap-6 pt-4 md:pt-0 md:border-l border-white/10 md:pl-8">
                
                {/* Instagram */}
                <a
                  href={siteConfig.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-[#FAF7F2]/75 hover:text-[#9E7B3B] transition-colors no-underline text-xs tracking-wider"
                >
                  <svg className="w-4 h-4 text-[#9E7B3B] flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <rect x="2" y="2" width="20" height="20" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
                  </svg>
                  <span>Instagram</span>
                </a>

                {/* WhatsApp */}
                <a
                  href={siteConfig.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-[#FAF7F2]/75 hover:text-[#9E7B3B] transition-colors no-underline text-xs tracking-wider"
                >
                  <svg className="w-4 h-4 text-[#9E7B3B] flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
                  </svg>
                  <span>WhatsApp</span>
                </a>

                {/* Location */}
                <div
                  className="flex items-start gap-3 text-[#FAF7F2]/75 text-xs tracking-wider"
                >
                  <svg className="w-4 h-4 text-[#9E7B3B] flex-shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                  <span>{siteConfig.location}</span>
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
