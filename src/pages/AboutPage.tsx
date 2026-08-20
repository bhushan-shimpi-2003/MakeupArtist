import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="bg-[#FAF7F2]">

        {/* ─── Hero ─── */}
        <section className="relative h-[65vh] min-h-[480px] flex items-end overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              src="/images/hero-bride.jpg"
              alt="Ayesha Juthani - Luxury Makeup Artist"
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A1008]/85 via-[#1A1008]/40 to-transparent" />
          </div>
          <div className="relative z-10 max-w-[1440px] mx-auto w-full px-6 sm:px-10 lg:px-14 pb-14">
            <p
              className="text-[#9E7B3B] mb-2 uppercase tracking-[0.25em] text-xs font-semibold"
            >
              THE ARTIST
            </p>
            <h1
              className="text-[#FAF7F2] font-cormorant font-normal leading-[1.05]"
              style={{
                fontSize: "clamp(3rem, 6.5vw, 5.5rem)",
              }}
            >
              About Ayesha
            </h1>
          </div>
        </section>

        {/* ─── Story & Portrait ─── */}
        <section className="py-20 lg:py-28">
          <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

              {/* Portrait */}
              <div className="lg:col-span-5 relative">
                <div className="relative h-[440px] sm:h-[500px] rounded overflow-hidden shadow-2xl">
                  <img
                    src="/images/ayesha-portrait.jpg"
                    alt="Ayesha Juthani"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>

              {/* Story */}
              <div className="lg:col-span-7 flex flex-col justify-center">
                <span
                  className="text-[#9E7B3B] uppercase mb-3 font-semibold text-xs tracking-[0.25em]"
                >
                  HER STORY
                </span>

                <h2
                  className="text-[#1A1008] mb-6 font-cormorant font-normal leading-[1.15]"
                  style={{
                    fontSize: "clamp(2.4rem, 4vw, 3.8rem)",
                  }}
                >
                  More Than Makeup,
                  <br />
                  It&apos;s <span style={{ color: "#9E7B3B" }}>My Passion.</span>
                </h2>

                <div className="w-12 h-px bg-[#9E7B3B] mb-8" />

                <p className="text-[#1A1008]/85 mb-5 text-sm sm:text-[15px] leading-relaxed">
                  Makeup, for me, has always been more than technique — it is connection. Every bride I sit with carries a unique story, a vision of herself on the most significant day of her life, and my role is simply to translate that vision into something real, comfortable, and timelessly beautiful.
                </p>

                <p className="text-[#1A1008]/85 mb-8 text-sm sm:text-[15px] leading-relaxed">
                  I believe that great makeup should feel effortless on the person wearing it. It should highlight your natural radiance without ever looking masked. With meticulous skin preparation, premium products, and a calm, reassuring presence, I ensure you feel like royalty throughout your wedding celebrations.
                </p>

                <div>
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center transition-all duration-300 no-underline text-[#FAF7F2] hover:bg-[#85652D] text-[11px] font-semibold tracking-[0.2em] uppercase py-3.5 px-9 rounded-[2px]"
                    style={{ backgroundColor: "#9E7B3B" }}
                  >
                    BOOK YOUR DATE
                  </Link>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ─── The Philosophy ─── */}
        <section className="py-20 bg-[#F0EBE1] border-t border-b border-[#E8E2D6]">
          <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
            
            <div className="text-center mb-16">
              <span className="text-[#9E7B3B] uppercase tracking-[0.25em] text-xs font-semibold block mb-2">MY PHILOSOPHY</span>
              <h2
                className="text-[#1A1008] font-cormorant font-normal tracking-wide"
                style={{
                  fontSize: "clamp(2rem, 3.5vw, 3rem)",
                }}
              >
                The Approach
              </h2>
              <div className="w-12 h-px bg-[#9E7B3B] mx-auto mt-4" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#E8E2D6]">
              {[
                {
                  num: "01",
                  title: "Listen First",
                  body: "Every consultation begins with listening. I want to understand your personality, your outfit, your references, and most importantly — how you want to feel.",
                },
                {
                  num: "02",
                  title: "Skin Perfection",
                  body: "Great makeup begins with great skin prep. I treat every canvas individually, using high-quality luxury products tailored specifically to your skin tone and lighting.",
                },
                {
                  num: "03",
                  title: "Your Vision",
                  body: "My goal is never to impose a rigid template on you — it is to elevate your natural beauty so you look and feel completely yourself.",
                },
              ].map((item, idx) => (
                <div key={idx} className="p-8 flex flex-col gap-4">
                  <span className="text-[#9E7B3B] font-semibold text-xs tracking-widest">{item.num}</span>
                  <h3
                    className="text-[#1A1008] text-2xl font-cormorant"
                  >
                    {item.title}
                  </h3>
                  <p className="text-[#1A1008]/80 text-xs sm:text-sm leading-relaxed">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
