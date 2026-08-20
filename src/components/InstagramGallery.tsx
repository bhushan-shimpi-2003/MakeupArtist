import { instagramImages, siteConfig } from "../lib/data";

export default function InstagramGallery() {
  return (
    <section className="py-20 lg:py-24 bg-[#FAF7F2] border-t border-[#E8E2D6]">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
        
        {/* Section Heading */}
        <div className="text-center mb-12">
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
            className="text-[#9E7B3B] text-xs tracking-widest uppercase hover:underline mt-2 inline-block font-medium"
          >
            {siteConfig.instagramHandle}
          </a>
        </div>

        {/* 8-Image Row / Grid */}
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-2 sm:gap-3 mb-10">
          {instagramImages.map((item, idx) => (
            <a
              key={idx}
              href={siteConfig.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square rounded overflow-hidden shadow-sm"
            >
              <img
                src={item.image}
                alt={item.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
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
            className="inline-flex items-center gap-2 text-[#9E7B3B] hover:text-[#1A1008] transition-colors duration-200 no-underline font-medium text-[11px] tracking-[0.2em] uppercase"
          >
            FOLLOW THE JOURNEY &rarr;
          </a>
        </div>

      </div>
    </section>
  );
}
