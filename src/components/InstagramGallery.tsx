import { instagramImages, siteConfig } from "../lib/data";

export default function InstagramGallery() {
  return (
    <section className="py-20 lg:py-28 bg-[#FAF7F2]">
      <div className="max-w-[1520px] mx-auto px-6 sm:px-10 lg:px-16">
        
        {/* Section Heading — 25% Larger */}
        <div className="text-center mb-14">
          <span className="text-[#9E7B3B] uppercase tracking-[0.28em] text-[11px] font-medium block mb-3">
            SOCIAL PORTFOLIO
          </span>
          <h2
            className="text-[#1A1008] uppercase tracking-[0.2em] font-cormorant font-light"
            style={{
              fontSize: "clamp(2.5rem, 4.2vw, 4.2rem)",
            }}
          >
            FROM THE GRAM
          </h2>
          <a
            href={siteConfig.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#9E7B3B] text-xs tracking-widest uppercase hover:underline mt-2 inline-block font-medium"
          >
            {siteConfig.instagramHandle}
          </a>
        </div>

        {/* 8-Image Row / Grid with Editorial Precision */}
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-3 sm:gap-3.5 mb-12">
          {instagramImages.map((item, idx) => (
            <a
              key={idx}
              href={siteConfig.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-img-card group relative aspect-square rounded-[2px] overflow-hidden shadow-sm"
            >
              <img
                src={item.image}
                alt={item.alt}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <svg className="w-5 h-5 text-white transition-transform duration-300 group-hover:scale-110" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
                </svg>
              </div>
            </a>
          ))}
        </div>

        {/* Minimal Editorial Link */}
        <div className="text-center">
          <a
            href={siteConfig.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 text-[#9E7B3B] hover:text-[#1A1008] transition-colors duration-300 no-underline font-medium text-[11px] tracking-[0.24em] uppercase group"
          >
            FOLLOW THE JOURNEY <span className="transition-transform duration-300 group-hover:translate-x-1.5">&rarr;</span>
          </a>
        </div>

      </div>
    </section>
  );
}
