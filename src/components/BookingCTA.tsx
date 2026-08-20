import { Link } from "react-router-dom";
import { siteConfig } from "../lib/data";

export default function BookingCTA() {
  return (
    <section className="relative bg-[#342416] text-[#FAF7F2] py-12 lg:py-16 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          
          {/* Left Column: Bridal Portrait with Animation (~40% width, lg:col-span-5) */}
          <div className="lg:col-span-5 img-luxury-card relative h-[340px] sm:h-[400px] lg:h-[430px] rounded overflow-hidden shadow-2xl">
            <img
              src="/images/cta-bride.jpg"
              alt="Bridal Beauty - Ayesha Juthani"
              className="w-full h-full object-cover object-center"
            />
            {/* Subtle soft edge blend */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background: "linear-gradient(to top, rgba(52, 36, 22, 0.4) 0%, transparent 60%)",
              }}
            />
          </div>

          {/* Right Column: CTA Copy + Actions + Contacts (~60% width, lg:col-span-7) */}
          <div className="lg:col-span-7 flex flex-col justify-center pl-0 lg:pl-4">
            
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-center">
              
              {/* Left Sub-column: Main CTA Text (~65% of right) */}
              <div className="md:col-span-8 flex flex-col">
                <h2
                  className="text-[#FAF7F2] uppercase mb-3 font-cormorant font-normal leading-[1.12] tracking-wider"
                  style={{
                    fontSize: "clamp(2rem, 3.4vw, 3.1rem)",
                  }}
                >
                  YOUR WEDDING DAY
                  <br />
                  DESERVES TO BE
                  <br />
                  UNFORGETTABLE.
                </h2>

                <p
                  className="text-[#FAF7F2]/80 text-xs sm:text-sm mb-6"
                >
                  Let&apos;s create your signature look.
                </p>

                <div>
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center transition-all duration-300 no-underline text-[#FAF7F2] hover:bg-[#85652D] hover:shadow-xl text-[11px] font-semibold tracking-[0.2em] uppercase py-3 px-8 rounded-[2px] shadow-lg"
                    style={{ backgroundColor: "#9E7B3B" }}
                  >
                    CHECK AVAILABILITY
                  </Link>
                </div>
              </div>

              {/* Right Sub-column: Contact Items (~35% of right) */}
              <div className="md:col-span-4 flex flex-col gap-4 pt-3 md:pt-0 md:border-l border-white/15 md:pl-6">
                
                {/* Instagram */}
                <a
                  href={siteConfig.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-[#FAF7F2]/80 hover:text-[#9E7B3B] transition-colors no-underline text-xs"
                >
                  <svg className="w-4 h-4 text-[#9E7B3B] flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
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
                  className="flex items-center gap-3 text-[#FAF7F2]/80 hover:text-[#9E7B3B] transition-colors no-underline text-xs"
                >
                  <svg className="w-4 h-4 text-[#9E7B3B] flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
                  </svg>
                  <span>WhatsApp</span>
                </a>

                {/* Location */}
                <div
                  className="flex items-start gap-3 text-[#FAF7F2]/80 text-xs"
                >
                  <svg className="w-4 h-4 text-[#9E7B3B] flex-shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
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
