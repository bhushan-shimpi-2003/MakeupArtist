import { instagramImages, siteConfig } from "../lib/data";

export default function InstagramGallery() {
  return (
    <section className="py-12 lg:py-16 bg-[#FAF7F2] border-t border-[#E8E2D6]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
        
        {/* Section Heading */}
        <div className="text-center mb-10">
          <h2
            className="text-[#1A1008] uppercase tracking-[0.25em] font-cormorant text-3xl sm:text-4xl font-normal"
            style={{ letterSpacing: "0.22em" }}
          >
            FROM THE GRAM
          </h2>
          <a
            href={siteConfig.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#9E7B3B] text-xs tracking-widest uppercase hover:underline mt-1.5 inline-block font-medium"
          >
            {siteConfig.instagramHandle}
          </a>
        </div>

        {/* 8-Image Row / Grid with Zoom & Fade-in Animations */}
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-2 sm:gap-2.5 mb-8">
          {instagramImages.map((item, idx) => (
            <a
              key={idx}
              href={siteConfig.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="img-luxury-card group relative aspect-square rounded overflow-hidden shadow-sm"
            >
              <img
                src={item.image}
                alt={item.alt}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/35 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <svg className="w-5 h-5 text-white transition-transform duration-300 group-hover:scale-120" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
                </svg>
              </div>
            </a>
          ))}
        </div>

        {/* Button: FOLLOW THE JOURNEY -> */}
        <div className="text-center">
          <a
            href={siteConfig.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[#9E7B3B] hover:text-[#1A1008] transition-colors duration-200 no-underline font-medium text-[11px] tracking-[0.2em] uppercase group"
          >
            FOLLOW THE JOURNEY <span className="transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
          </a>
        </div>

      </div>
    </section>
  );
}
