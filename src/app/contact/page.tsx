"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { siteConfig } from "@/lib/data";

const eventTypes = [
  "Bridal Makeup",
  "Engagement",
  "Reception",
  "Mehendi / Sangeet / Haldi",
  "Party / Cocktail",
  "Pre-Wedding Shoot",
  "Editorial / Fashion",
  "Other Celebration",
];

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    eventType: "",
    venue: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Format professional WhatsApp inquiry message
    const msg = [
      `*🌸 BRIDAL / EVENT MAKEUP ENQUIRY 🌸*`,
      `━━━━━━━━━━━━━━━━━━━━━━━━━━`,
      `👤 *Name:* ${form.name}`,
      `📱 *Phone / WhatsApp:* ${form.phone}`,
      form.email ? `📧 *Email:* ${form.email}` : "",
      form.date ? `📅 *Event Date:* ${form.date}` : "",
      form.eventType ? `💄 *Service:* ${form.eventType}` : "",
      form.venue ? `📍 *Venue / City:* ${form.venue}` : "",
      form.message ? `\n💬 *Notes / Requirements:*\n${form.message}` : "",
      `━━━━━━━━━━━━━━━━━━━━━━━━━━`,
      `_Sent from ayeshajuthani.com_`,
    ]
      .filter(Boolean)
      .join("\n");

    const waUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(msg)}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  const inputStyle: React.CSSProperties = {
    fontFamily: "var(--font-montserrat)",
    fontSize: "0.82rem",
    width: "100%",
    padding: "0.85rem 0",
    background: "transparent",
    border: "none",
    borderBottom: "1.5px solid #E8E2D6",
    color: "#1A1008",
    outline: "none",
    transition: "border-color 0.2s ease",
  };

  const labelStyle: React.CSSProperties = {
    fontFamily: "var(--font-montserrat)",
    fontSize: "0.58rem",
    letterSpacing: "0.22em",
    textTransform: "uppercase" as const,
    color: "#9E7B3B",
    display: "block",
    marginBottom: "0.25rem",
    fontWeight: 600,
  };

  return (
    <>
      <Navbar />
      <main className="bg-[#FAF7F2] pt-32 pb-24">
        
        {/* ─── Page Title ─── */}
        <section className="text-center mb-16 px-6">
          <span className="text-[#9E7B3B] uppercase tracking-[0.25em] text-xs font-semibold block mb-2">
            BOOK YOUR DATE
          </span>
          <h1
            className="text-[#1A1008]"
            style={{
              fontFamily: "var(--font-cormorant)",
              fontSize: "clamp(2.6rem, 5.5vw, 4.8rem)",
              fontWeight: 400,
              lineHeight: 1.1,
            }}
          >
            Let&apos;s Create Something
            <br />
            <span style={{ color: "#9E7B3B" }}>Beautiful.</span>
          </h1>
          <div className="w-12 h-px bg-[#9E7B3B] mx-auto mt-4" />
          <p
            className="text-[#1A1008]/80 mt-4 max-w-lg mx-auto text-xs sm:text-sm"
            style={{ fontFamily: "var(--font-montserrat)", lineHeight: 1.8 }}
          >
            Fill out the form below to immediately send your inquiry directly to Ayesha on WhatsApp.
          </p>
        </section>

        {/* ─── Split Container ─── */}
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

            {/* Left: Bridal Image + Direct Contacts (~40% width) */}
            <div className="lg:col-span-5 flex flex-col gap-8">
              <div className="relative h-[380px] sm:h-[450px] rounded overflow-hidden shadow-xl">
                <Image
                  src="/images/hero-bride.jpg"
                  alt="Ayesha Juthani Bridal Makeup"
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>

              {/* Direct Info List */}
              <div className="bg-white p-8 rounded border border-[#E8E2D6] shadow-sm flex flex-col gap-5">
                <div>
                  <span style={labelStyle}>INSTAGRAM</span>
                  <a
                    href={siteConfig.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#1A1008] hover:text-[#9E7B3B] text-sm font-semibold transition-colors no-underline"
                    style={{ fontFamily: "var(--font-montserrat)" }}
                  >
                    {siteConfig.instagramHandle}
                  </a>
                </div>

                <div>
                  <span style={labelStyle}>WHATSAPP</span>
                  <a
                    href={siteConfig.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#1A1008] hover:text-[#9E7B3B] text-sm font-semibold transition-colors no-underline"
                    style={{ fontFamily: "var(--font-montserrat)" }}
                  >
                    Message on WhatsApp
                  </a>
                </div>

                <div>
                  <span style={labelStyle}>LOCATION & TRAVEL</span>
                  <p
                    className="text-[#1A1008] text-sm font-semibold"
                    style={{ fontFamily: "var(--font-montserrat)" }}
                  >
                    {siteConfig.location}
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Interactive Booking Form (~60% width) */}
            <div className="lg:col-span-7 bg-white p-8 sm:p-12 rounded border border-[#E8E2D6] shadow-md">
              {submitted ? (
                <div className="text-center py-12 flex flex-col items-center gap-5">
                  <div className="w-16 h-16 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-lg">
                    <svg width="34" height="34" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                    </svg>
                  </div>
                  <h3
                    className="text-[#1A1008] text-3xl"
                    style={{ fontFamily: "var(--font-cormorant)" }}
                  >
                    WhatsApp Chat Initiated!
                  </h3>
                  <p
                    className="text-[#1A1008]/80 text-sm max-w-md leading-relaxed"
                    style={{ fontFamily: "var(--font-montserrat)" }}
                  >
                    Your enquiry details have been pre-formatted and opened in WhatsApp. Simply tap <strong>Send</strong> to connect directly with Ayesha.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-4 text-[#9E7B3B] underline text-xs tracking-widest uppercase font-semibold"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-6" noValidate>
                  
                  <div className="mb-2">
                    <h2
                      className="text-[#1A1008] text-2xl"
                      style={{ fontFamily: "var(--font-cormorant)" }}
                    >
                      Enquiry & Availability Request
                    </h2>
                    <p
                      className="text-[#1A1008]/70 text-xs mt-1"
                      style={{ fontFamily: "var(--font-montserrat)" }}
                    >
                      Submit this form to launch WhatsApp with all your details pre-filled.
                    </p>
                  </div>

                  {/* Full Name */}
                  <div>
                    <label htmlFor="name" style={labelStyle}>YOUR NAME *</label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="e.g. Radhika Sharma"
                      style={inputStyle}
                      onFocus={(e) => (e.target.style.borderBottomColor = "#9E7B3B")}
                      onBlur={(e) => (e.target.style.borderBottomColor = "#E8E2D6")}
                    />
                  </div>

                  {/* Phone + Email Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="phone" style={labelStyle}>PHONE / WHATSAPP *</label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+91 98765 43210"
                        style={inputStyle}
                        onFocus={(e) => (e.target.style.borderBottomColor = "#9E7B3B")}
                        onBlur={(e) => (e.target.style.borderBottomColor = "#E8E2D6")}
                      />
                    </div>
                    <div>
                      <label htmlFor="email" style={labelStyle}>EMAIL ADDRESS</label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@domain.com"
                        style={inputStyle}
                        onFocus={(e) => (e.target.style.borderBottomColor = "#9E7B3B")}
                        onBlur={(e) => (e.target.style.borderBottomColor = "#E8E2D6")}
                      />
                    </div>
                  </div>

                  {/* Date + Event Type Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="date" style={labelStyle}>WEDDING / EVENT DATE *</label>
                      <input
                        id="date"
                        name="date"
                        type="date"
                        required
                        value={form.date}
                        onChange={handleChange}
                        style={inputStyle}
                        onFocus={(e) => (e.target.style.borderBottomColor = "#9E7B3B")}
                        onBlur={(e) => (e.target.style.borderBottomColor = "#E8E2D6")}
                      />
                    </div>
                    <div>
                      <label htmlFor="eventType" style={labelStyle}>SERVICE REQUIRED</label>
                      <select
                        id="eventType"
                        name="eventType"
                        value={form.eventType}
                        onChange={handleChange}
                        style={{ ...inputStyle, cursor: "pointer" }}
                        onFocus={(e) => (e.target.style.borderBottomColor = "#9E7B3B")}
                        onBlur={(e) => (e.target.style.borderBottomColor = "#E8E2D6")}
                      >
                        <option value="">Select service</option>
                        {eventTypes.map((t) => (
                          <option key={t} value={t}>{t}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Venue */}
                  <div>
                    <label htmlFor="venue" style={labelStyle}>CITY / VENUE LOCATION</label>
                    <input
                      id="venue"
                      name="venue"
                      type="text"
                      value={form.venue}
                      onChange={handleChange}
                      placeholder="e.g. Pune, JW Marriott / Mumbai"
                      style={inputStyle}
                      onFocus={(e) => (e.target.style.borderBottomColor = "#9E7B3B")}
                      onBlur={(e) => (e.target.style.borderBottomColor = "#E8E2D6")}
                    />
                  </div>

                  {/* Notes / Message */}
                  <div>
                    <label htmlFor="message" style={labelStyle}>ADDITIONAL REQUIREMENTS / NOTES</label>
                    <textarea
                      id="message"
                      name="message"
                      rows={3}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell me about your event timings, number of looks, or preferred vibe..."
                      style={{ ...inputStyle, resize: "none" }}
                      onFocus={(e) => (e.target.style.borderBottomColor = "#9E7B3B")}
                      onBlur={(e) => (e.target.style.borderBottomColor = "#E8E2D6")}
                    />
                  </div>

                  {/* WhatsApp Action Button */}
                  <div className="pt-3">
                    <button
                      type="submit"
                      className="w-full flex items-center justify-center gap-3 py-4 text-white font-medium tracking-widest text-xs uppercase rounded transition-all duration-300 shadow-lg hover:shadow-xl cursor-pointer"
                      style={{
                        backgroundColor: "#25D366",
                        fontFamily: "var(--font-montserrat)",
                      }}
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                      </svg>
                      <span>SEND ENQUIRY VIA WHATSAPP</span>
                    </button>
                    <p className="text-center text-[#1A1008]/50 text-[11px] mt-2">
                      Instant direct connection • Fast response
                    </p>
                  </div>

                </form>
              )}
            </div>

          </div>
        </div>

      </main>
      <Footer />
    </>
  );
}
