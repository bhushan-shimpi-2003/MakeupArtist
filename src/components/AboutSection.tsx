"use client";

import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "./ScrollReveal";

export default function AboutSection() {
  return (
    <section className="py-24 lg:py-32 bg-[#FAF7F2] overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-8 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Left — Text */}
          <div className="order-2 lg:order-1">
            <ScrollReveal>
              <span className="section-label block mb-4">About Ayesha</span>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <h2
                className="text-[#1A1008] mb-8"
                style={{
                  fontFamily: "var(--font-cormorant)",
                  fontSize: "clamp(2.2rem, 4.5vw, 4rem)",
                  fontWeight: 300,
                  lineHeight: 1.1,
                }}
              >
                More Than Makeup,
                <br />
                <em style={{ color: "#C9A96E" }}>It&apos;s My Passion.</em>
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <div className="w-8 h-px bg-[#C9A96E] mb-8" />
            </ScrollReveal>

            <ScrollReveal delay={250}>
              <p
                className="text-[#3D2B1A] mb-6"
                style={{
                  fontFamily: "var(--font-montserrat)",
                  fontSize: "0.85rem",
                  lineHeight: 2,
                }}
              >
                {/* [PLACEHOLDER] Replace with Ayesha's actual biography from Instagram or provided by Ayesha */}
                Makeup, for me, has always been more than application — it is storytelling. Every
                bride, every client carries her own unique beauty, and my role is simply to
                bring that forward with intention, skill, and love.
              </p>
              <p
                className="text-[#3D2B1A] mb-10"
                style={{
                  fontFamily: "var(--font-montserrat)",
                  fontSize: "0.85rem",
                  lineHeight: 2,
                }}
              >
                {/* [PLACEHOLDER] Replace with Ayesha's actual biography */}
                From the lightest bridal dewiness to the most dramatic editorial looks, I believe
                that great makeup makes you feel the most beautiful version of yourself — not
                someone else.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={350}>
              <Link href="/about" className="btn-outline">
                Know My Journey →
              </Link>
            </ScrollReveal>
          </div>

          {/* Right — Portrait */}
          <div className="order-1 lg:order-2 relative">
            <ScrollReveal delay={100} direction="right">
              {/* Decorative element */}
              <div className="absolute -top-4 -right-4 lg:-top-8 lg:-right-8 w-full h-full border border-[#C9A96E]/20 z-0" />

              <div
                className="relative z-10 img-hover-zoom"
                style={{ aspectRatio: "3/4", overflow: "hidden" }}
              >
                <Image
                  src="https://images.unsplash.com/photo-1617514025823-a13c2a9a1cd2?w=800&h=1000&fit=crop&q=85"
                  alt="Ayesha Juthani — Makeup Artist Portrait [PLACEHOLDER: Replace with Ayesha's actual portrait]"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  loading="lazy"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
