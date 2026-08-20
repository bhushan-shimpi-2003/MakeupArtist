import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { testimonials, instagramImages } from "../lib/data";

export default function ReviewsPage() {
  return (
    <>
      <Navbar />
      <main className="bg-[#FAF7F2]">

        {/* ─── Hero ─── */}
        <section className="pt-36 pb-16 text-center">
          <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
            <span className="text-[#9E7B3B] uppercase tracking-[0.25em] text-xs font-semibold block mb-2">FROM MY CLIENTS</span>
            <h1
              className="text-[#1A1008] font-cormorant font-normal leading-[1.05]"
              style={{
                fontSize: "clamp(3rem, 6vw, 5rem)",
              }}
            >
              Kind Words
            </h1>
            <div className="w-12 h-px bg-[#9E7B3B] mx-auto mt-4" />
          </div>
        </section>

        {/* ─── Testimonial Cards ─── */}
        <section className="py-12 pb-24">
          <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((t, idx) => (
                <div
                  key={idx}
                  className="bg-white p-8 sm:p-10 rounded shadow-md border border-[#E8E2D6] flex flex-col justify-between"
                >
                  <div>
                    <div className="text-[#9E7B3B] text-4xl mb-4 font-serif leading-none">
                      ““
                    </div>
                    <p
                      className="text-[#1A1008]/85 text-sm sm:text-base leading-relaxed mb-6 italic"
                    >
                      {t.quote}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-[#E8E2D6]">
                    <span
                      className="block text-[#1A1008] font-bold text-xs tracking-widest uppercase"
                    >
                      {t.name}
                    </span>
                    <span
                      className="block text-[#9E7B3B] text-[11px] uppercase tracking-wider mt-1"
                    >
                      {t.type}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ─── Real Brides Grid ─── */}
        <section className="py-20 bg-[#F0EBE1] border-t border-[#E8E2D6]">
          <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 text-center">
            <span className="text-[#9E7B3B] uppercase tracking-[0.25em] text-xs font-semibold block mb-2">OUR BRIDES</span>
            <h2
              className="text-[#1A1008] mb-12 font-cormorant font-normal text-3xl sm:text-4xl"
            >
              Moments of Perfection
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12">
              {instagramImages.slice(0, 4).map((img, i) => (
                <div key={i} className="relative aspect-square rounded overflow-hidden shadow-md">
                  <img src={img.image} alt={img.alt} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>

            <Link
              to="/contact"
              className="inline-flex items-center justify-center transition-all duration-300 no-underline text-[#FAF7F2] hover:bg-[#85652D] text-[11px] font-semibold tracking-[0.2em] uppercase py-3.5 px-9 rounded-[2px]"
              style={{ backgroundColor: "#9E7B3B" }}
            >
              BOOK YOUR DATE
            </Link>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
