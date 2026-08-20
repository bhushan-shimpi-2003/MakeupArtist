"use client";

import ScrollReveal from "./ScrollReveal";

const artistry = [
  {
    number: "01",
    title: "Bridal",
    description:
      "A timeless bridal look crafted with precision — from the softest daytime glows to the most dramatic evening drama.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M14 2C14 2 8 8 8 14C8 17.3137 10.6863 20 14 20C17.3137 20 20 17.3137 20 14C20 8 14 2 14 2Z" stroke="#C9A96E" strokeWidth="0.8" fill="none"/>
        <path d="M14 20V26" stroke="#C9A96E" strokeWidth="0.8"/>
        <path d="M10 24H18" stroke="#C9A96E" strokeWidth="0.8"/>
      </svg>
    ),
  },
  {
    number: "02",
    title: "Engagement",
    description:
      "Romantic and luminous looks that celebrate the beginning of your forever — effortless elegance for every ceremony.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="14" cy="14" r="9" stroke="#C9A96E" strokeWidth="0.8" fill="none"/>
        <circle cx="14" cy="14" r="4" stroke="#C9A96E" strokeWidth="0.8" fill="none"/>
        <path d="M14 5V3M14 25V23M5 14H3M25 14H23" stroke="#C9A96E" strokeWidth="0.8"/>
      </svg>
    ),
  },
  {
    number: "03",
    title: "Party",
    description:
      "From mehendi mornings to cocktail evenings — glamorous looks tailored to every celebration and mood.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M14 3L16.5 10H24L18 14.5L20.5 21.5L14 17L7.5 21.5L10 14.5L4 10H11.5L14 3Z" stroke="#C9A96E" strokeWidth="0.8" fill="none"/>
      </svg>
    ),
  },
  {
    number: "04",
    title: "Pre-Wedding",
    description:
      "Editorial and cinematic looks designed for your pre-wedding shoots — photogenic, expressive, and unforgettable.",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3" y="7" width="22" height="16" rx="1" stroke="#C9A96E" strokeWidth="0.8" fill="none"/>
        <circle cx="14" cy="15" r="4" stroke="#C9A96E" strokeWidth="0.8" fill="none"/>
        <path d="M10 7V5M18 7V5" stroke="#C9A96E" strokeWidth="0.8"/>
        <path d="M20 11H23" stroke="#C9A96E" strokeWidth="0.8"/>
      </svg>
    ),
  },
];

export default function TheArtistry() {
  return (
    <section className="py-24 lg:py-32 bg-[#F0EBE1]">
      <div className="max-w-[1440px] mx-auto px-8 lg:px-16">

        {/* Section Header — Centered */}
        <div className="text-center mb-20">
          <ScrollReveal>
            <span className="section-label mb-4 inline-block">Services</span>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <h2
              className="text-[#1A1008]"
              style={{
                fontFamily: "var(--font-cormorant)",
                fontSize: "clamp(2.2rem, 4.5vw, 4rem)",
                fontWeight: 300,
                letterSpacing: "0.05em",
              }}
            >
              The Artistry
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <div className="w-12 h-px bg-[#C9A96E] mx-auto mt-6" />
          </ScrollReveal>
        </div>

        {/* Four Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-0 border-t border-[#E5DDD1]">
          {artistry.map((item, idx) => (
            <ScrollReveal key={item.number} delay={idx * 120} direction="up">
              <div
                className="p-8 lg:p-10 border-b lg:border-b-0 lg:border-r border-[#E5DDD1] flex flex-col gap-6 group transition-colors duration-500 hover:bg-[#FAF7F2]"
              >
                {/* Icon */}
                <div className="flex items-center justify-between">
                  <div className="opacity-70 group-hover:opacity-100 transition-opacity duration-300">
                    {item.icon}
                  </div>
                  <span
                    className="text-[#C9A96E]"
                    style={{
                      fontFamily: "var(--font-montserrat)",
                      fontSize: "0.55rem",
                      letterSpacing: "0.25em",
                    }}
                  >
                    {item.number}
                  </span>
                </div>

                {/* Title */}
                <h3
                  className="text-[#1A1008]"
                  style={{
                    fontFamily: "var(--font-cormorant)",
                    fontSize: "1.75rem",
                    fontWeight: 400,
                    letterSpacing: "0.05em",
                  }}
                >
                  {item.title}
                </h3>

                {/* Description */}
                <p
                  className="text-[#3D2B1A]"
                  style={{
                    fontFamily: "var(--font-montserrat)",
                    fontSize: "0.78rem",
                    lineHeight: 1.85,
                  }}
                >
                  {item.description}
                </p>

                {/* Animated underline */}
                <div
                  className="w-0 h-px bg-[#C9A96E] group-hover:w-8 transition-all duration-500"
                />
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
