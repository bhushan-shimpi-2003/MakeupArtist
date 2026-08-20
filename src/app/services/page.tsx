import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { services } from "@/lib/data";

export const metadata: Metadata = {
  title: "Services | Ayesha Juthani Luxury Makeup Artist",
  description:
    "Discover Ayesha Juthani's luxury makeup services — bridal, engagement, party, and pre-wedding editorial looks.",
};

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main className="bg-[#FAF7F2]">

        {/* ─── Hero ─── */}
        <section className="pt-36 pb-16 text-center">
          <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
            <span className="text-[#9E7B3B] uppercase tracking-[0.25em] text-xs font-semibold block mb-2">WHAT I OFFER</span>
            <h1
              className="text-[#1A1008]"
              style={{
                fontFamily: "var(--font-cormorant)",
                fontSize: "clamp(3rem, 6vw, 5rem)",
                fontWeight: 400,
                lineHeight: 1.05,
              }}
            >
              Services
            </h1>
            <div className="w-12 h-px bg-[#9E7B3B] mx-auto mt-4" />
            <p
              className="text-[#1A1008]/80 mt-6 max-w-xl mx-auto text-sm"
              style={{ fontFamily: "var(--font-montserrat)", lineHeight: 1.8 }}
            >
              Each service is customized around your personality, outfit, and the mood of your ceremony.
            </p>
          </div>
        </section>

        {/* ─── Services List ─── */}
        {services.map((service, idx) => (
          <section
            key={service.id}
            className={`py-16 lg:py-24 ${idx % 2 === 0 ? "bg-[#FAF7F2]" : "bg-[#F0EBE1]"} border-t border-[#E8E2D6]`}
          >
            <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
              <div
                className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center ${
                  idx % 2 !== 0 ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Service Image */}
                <div className={`lg:col-span-5 ${idx % 2 !== 0 ? "lg:order-2" : "lg:order-1"}`}>
                  <div className="relative h-[380px] sm:h-[450px] rounded overflow-hidden shadow-lg">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover object-top"
                      sizes="(max-width: 1024px) 100vw, 40vw"
                    />
                  </div>
                </div>

                {/* Service Details */}
                <div className={`lg:col-span-7 flex flex-col justify-center ${idx % 2 !== 0 ? "lg:order-1" : "lg:order-2"}`}>
                  <span
                    className="text-[#9E7B3B] font-semibold text-xs tracking-[0.25em] mb-2"
                    style={{ fontFamily: "var(--font-montserrat)" }}
                  >
                    {service.number}
                  </span>

                  <h2
                    className="text-[#1A1008] uppercase mb-4"
                    style={{
                      fontFamily: "var(--font-cormorant)",
                      fontSize: "clamp(2.2rem, 3.8vw, 3.4rem)",
                      fontWeight: 400,
                    }}
                  >
                    {service.title}
                  </h2>

                  <div className="w-10 h-px bg-[#9E7B3B] mb-6" />

                  <p
                    className="text-[#1A1008]/85 mb-8 text-sm leading-relaxed max-w-xl"
                    style={{ fontFamily: "var(--font-montserrat)", lineHeight: 1.85 }}
                  >
                    {service.description}
                  </p>

                  <div>
                    <Link
                      href="/contact"
                      className="inline-flex items-center justify-center transition-all duration-300 no-underline text-[#FAF7F2] hover:bg-[#85652D]"
                      style={{
                        backgroundColor: "#9E7B3B",
                        padding: "0.8rem 2rem",
                        fontFamily: "var(--font-montserrat)",
                        fontSize: "0.65rem",
                        fontWeight: 600,
                        letterSpacing: "0.2em",
                        textTransform: "uppercase",
                        borderRadius: "2px",
                      }}
                    >
                      ENQUIRE FOR YOUR DATE
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>
        ))}

      </main>
      <Footer />
    </>
  );
}
