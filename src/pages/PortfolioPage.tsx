import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PortfolioGrid from "../components/PortfolioGrid";

export default function PortfolioPage() {
  return (
    <>
      <Navbar />
      <main className="bg-[#FAF7F2]">

        {/* ─── Page Hero ─── */}
        <section className="pt-36 pb-16 text-center">
          <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
            <span className="text-[#9E7B3B] uppercase tracking-[0.25em] text-xs font-semibold block mb-2">THE WORK</span>
            <h1
              className="text-[#1A1008] font-cormorant font-normal leading-[1.05]"
              style={{
                fontSize: "clamp(3rem, 6vw, 5rem)",
              }}
            >
              Portfolio
            </h1>
            <div className="w-12 h-px bg-[#9E7B3B] mx-auto mt-4" />
            <p
              className="text-[#1A1008]/80 mt-6 max-w-xl mx-auto text-sm leading-relaxed"
            >
              A curated collection of real brides, engagements, and editorial transformations.
            </p>
          </div>
        </section>

        {/* ─── Portfolio Grid ─── */}
        <section className="py-12 pb-24">
          <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
            <PortfolioGrid />
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
