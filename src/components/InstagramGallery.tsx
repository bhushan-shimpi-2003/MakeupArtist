"use client";

import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "./ScrollReveal";
import { instagramImages, siteConfig } from "@/lib/data";

export default function InstagramGallery() {
  return (
    <section className="py-24 lg:py-32 bg-[#F0EBE1]">
      <div className="max-w-[1440px] mx-auto px-8 lg:px-16">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <ScrollReveal>
              <span className="section-label block mb-4">Instagram</span>
            </ScrollReveal>
            <ScrollReveal delay={100}>
              <h2
                className="text-[#1A1008]"
                style={{
                  fontFamily: "var(--font-cormorant)",
                  fontSize: "clamp(2rem, 4vw, 3.5rem)",
                  fontWeight: 300,
                }}
              >
                From the Gram
              </h2>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={150} direction="left">
            <div className="flex flex-col items-start md:items-end gap-2">
              <p
                className="text-[#3D2B1A]"
                style={{
                  fontFamily: "var(--font-montserrat)",
                  fontSize: "0.75rem",
                  letterSpacing: "0.05em",
                }}
              >
                {siteConfig.instagramHandle}
              </p>
              <a
                href={siteConfig.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#C9A96E] hover:text-[#1A1008] transition-colors duration-300 no-underline"
                style={{
                  fontFamily: "var(--font-montserrat)",
                  fontSize: "0.65rem",
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  fontWeight: 500,
                }}
              >
                Follow the Journey →
              </a>
            </div>
          </ScrollReveal>
        </div>

        {/* Masonry-style grid */}
        <div className="columns-2 sm:columns-3 lg:columns-4 gap-3 space-y-3">
          {instagramImages.map((img, idx) => (
            <ScrollReveal key={img.id} delay={idx * 60}>
              <a
                href={siteConfig.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="block relative overflow-hidden group break-inside-avoid mb-3"
                style={{
                  aspectRatio: idx % 3 === 0 ? "1/1.3" : idx % 3 === 1 ? "1/0.8" : "1/1",
                }}
                aria-label="View on Instagram"
              >
                <Image
                  src={img.image}
                  alt={img.alt}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  loading="lazy"
                />
                {/* Instagram hover overlay */}
                <div className="absolute inset-0 bg-[#1A1008] opacity-0 group-hover:opacity-30 transition-opacity duration-500 flex items-center justify-center">
                  <svg className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 3.75H16.5C18.571 3.75 20.25 5.429 20.25 7.5V16.5C20.25 18.571 18.571 20.25 16.5 20.25H7.5C5.429 20.25 3.75 18.571 3.75 16.5V7.5C3.75 5.429 5.429 3.75 7.5 3.75z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 15.75A3.75 3.75 0 1 0 12 8.25a3.75 3.75 0 0 0 0 7.5z" />
                    <circle cx="16.5" cy="7.5" r="0.75" fill="currentColor" />
                  </svg>
                </div>
              </a>
            </ScrollReveal>
          ))}
        </div>

        {/* Bottom CTA */}
        <ScrollReveal delay={200}>
          <div className="flex justify-center mt-14">
            <a
              href={siteConfig.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              Follow on Instagram
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
