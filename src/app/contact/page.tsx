"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import { siteConfig } from "@/lib/data";

const eventTypes = [
  "Bridal",
  "Engagement",
  "Reception",
  "Mehendi / Haldi",
  "Sangeet",
  "Party / Cocktail",
  "Pre-Wedding Shoot",
  "Editorial",
  "Other",
];

interface FormData {
  name: string;
  email: string;
  phone: string;
  date: string;
  eventType: string;
  venue: string;
  message: string;
}

export default function ContactPage() {
  const [form, setForm] = useState<FormData>({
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
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // ── Build a rich WhatsApp message from the form ──
    const lines = [
      `Hi Ayesha! 👋 I'd like to enquire about your makeup services.`,
      ``,
      `📝 *ENQUIRY DETAILS*`,
      `━━━━━━━━━━━━━━━━━━━━`,
      `👤 *Name:* ${form.name}`,
      form.email ? `📧 *Email:* ${form.email}` : "",
      `📱 *Phone:* ${form.phone}`,
      form.date ? `📅 *Event Date:* ${form.date}` : "",
      form.eventType ? `💄 *Event Type:* ${form.eventType}` : "",
      form.venue ? `📍 *Venue / Location:* ${form.venue}` : "",
      form.message ? `\n💬 *Message:*\n${form.message}` : "",
      ``,
      `Looking forward to hearing from you! 🌸`,
    ]
      .filter((line) => line !== null && line !== undefined)
      .join("\n");

    const encoded = encodeURIComponent(lines);
    const waUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encoded}`;

    // Open WhatsApp in a new tab
    window.open(waUrl, "_blank", "noopener,noreferrer");

    // Mark as submitted
    setSubmitted(true);
  };

  const inputStyle: React.CSSProperties = {
    fontFamily: "var(--font-montserrat)",
    fontSize: "0.82rem",
    letterSpacing: "0.03em",
    width: "100%",
    padding: "0.9rem 0",
    background: "transparent",
    border: "none",
    borderBottom: "1px solid #E5DDD1",
    color: "#1A1008",
    outline: "none",
    transition: "border-color 0.3s ease",
  };

  const labelStyle: React.CSSProperties = {
    fontFamily: "var(--font-montserrat)",
    fontSize: "0.58rem",
    letterSpacing: "0.25em",
    textTransform: "uppercase" as const,
    color: "#C9A96E",
    display: "block",
    marginBottom: "0.3rem",
  };

  return (
    <>
      <Navbar />
      <main>

        {/* ─── Hero ─── */}
        <section className="pt-40 pb-16 bg-[#FAF7F2] text-center">
          <ScrollReveal>
            <span className="section-label inline-block mb-4">Get in Touch</span>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <h1
              className="text-[#1A1008]"
              style={{
                fontFamily: "var(--font-cormorant)",
                fontSize: "clamp(2.5rem, 6vw, 5.5rem)",
                fontWeight: 300,
                lineHeight: 1.1,
              }}
            >
              Let&apos;s Create Something
              <br />
              <em style={{ color: "#C9A96E" }}>Beautiful.</em>
            </h1>
          </ScrollReveal>
          <ScrollReveal delay={150}>
            <div className="w-12 h-px bg-[#C9A96E] mx-auto mt-6" />
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <p
              className="text-[#3D2B1A] mt-6 max-w-xl mx-auto"
              style={{ fontFamily: "var(--font-montserrat)", fontSize: "0.82rem", lineHeight: 1.9 }}
            >
              Fill in the enquiry form below — it will open a WhatsApp message to Ayesha
              with all your details pre-filled.
            </p>
          </ScrollReveal>
        </section>

        {/* ─── Main Section ─── */}
        <section className="py-16 pb-28 bg-[#FAF7F2]">
          <div className="max-w-[1440px] mx-auto px-8 lg:px-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-32">

              {/* Left — Contact Info + Image */}
              <ScrollReveal direction="left">
                <div className="flex flex-col gap-10">

                  {/* Image */}
                  <div className="relative overflow-hidden" style={{ aspectRatio: "4/5" }}>
                    <Image
                      src="https://images.unsplash.com/photo-1614339686402-e2dc0e5db8be?w=700&h=900&fit=crop&q=85"
                      alt="Contact Ayesha Juthani [PLACEHOLDER: replace with Ayesha's photo]"
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </div>

                  {/* Contact Details */}
                  <div className="flex flex-col gap-7">
                    {/* Instagram */}
                    <div>
                      <span style={labelStyle}>Instagram</span>
                      <a
                        href={siteConfig.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-[#1A1008] hover:text-[#C9A96E] transition-colors no-underline"
                        style={{
                          fontFamily: "var(--font-cormorant)",
                          fontSize: "1.25rem",
                          letterSpacing: "0.03em",
                        }}
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <rect x="2" y="2" width="20" height="20" rx="5" />
                          <circle cx="12" cy="12" r="5" />
                          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
                        </svg>
                        {siteConfig.instagramHandle}
                      </a>
                    </div>

                    {/* WhatsApp */}
                    <div>
                      <span style={labelStyle}>WhatsApp</span>
                      <a
                        href={siteConfig.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-[#1A1008] hover:text-[#C9A96E] transition-colors no-underline"
                        style={{
                          fontFamily: "var(--font-cormorant)",
                          fontSize: "1.25rem",
                          letterSpacing: "0.03em",
                        }}
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
                        </svg>
                        {/* [PLACEHOLDER] Replace number in data.ts → siteConfig.whatsappNumber */}
                        Message on WhatsApp
                      </a>
                    </div>

                    {/* Email */}
                    <div>
                      <span style={labelStyle}>Email</span>
                      <a
                        href={siteConfig.email}
                        className="flex items-center gap-2 text-[#1A1008] hover:text-[#C9A96E] transition-colors no-underline"
                        style={{
                          fontFamily: "var(--font-cormorant)",
                          fontSize: "1.25rem",
                          letterSpacing: "0.03em",
                        }}
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                          <polyline points="22,6 12,13 2,6"/>
                        </svg>
                        {/* [PLACEHOLDER] Replace email in data.ts → siteConfig.emailDisplay */}
                        {siteConfig.emailDisplay}
                      </a>
                    </div>

                    {/* Location */}
                    <div>
                      <span style={labelStyle}>Location</span>
                      <div
                        className="flex items-center gap-2 text-[#1A1008]"
                        style={{
                          fontFamily: "var(--font-cormorant)",
                          fontSize: "1.25rem",
                          letterSpacing: "0.03em",
                        }}
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                          <circle cx="12" cy="10" r="3"/>
                        </svg>
                        {siteConfig.location}
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              {/* Right — Enquiry Form */}
              <ScrollReveal delay={150} direction="right">

                {submitted ? (
                  /* Success State */
                  <div className="flex flex-col items-center justify-center h-full text-center py-20 gap-6">
                    {/* WhatsApp icon */}
                    <div
                      className="w-16 h-16 rounded-full flex items-center justify-center"
                      style={{ background: "#25D366" }}
                    >
                      <svg width="32" height="32" viewBox="0 0 24 24" fill="white">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                      </svg>
                    </div>
                    <div className="w-12 h-px bg-[#C9A96E] mx-auto" />
                    <h2
                      className="text-[#1A1008]"
                      style={{
                        fontFamily: "var(--font-cormorant)",
                        fontSize: "2.5rem",
                        fontWeight: 300,
                      }}
                    >
                      WhatsApp Opened!
                    </h2>
                    <p
                      className="text-[#3D2B1A] max-w-sm"
                      style={{ fontFamily: "var(--font-montserrat)", fontSize: "0.82rem", lineHeight: 1.9 }}
                    >
                      Your enquiry has been pre-filled in WhatsApp. Just hit <strong>Send</strong> and Ayesha
                      will get back to you shortly.
                    </p>
                    <p
                      className="text-[#C9A96E]"
                      style={{ fontFamily: "var(--font-montserrat)", fontSize: "0.7rem", letterSpacing: "0.1em" }}
                    >
                      Didn&apos;t open?{" "}
                      <a
                        href={siteConfig.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline"
                      >
                        Click here
                      </a>
                    </p>
                    <div className="flex gap-4 mt-4 flex-wrap justify-center">
                      <button
                        onClick={() => setSubmitted(false)}
                        className="btn-outline"
                      >
                        Send Another Enquiry
                      </button>
                      <Link href="/" className="btn-primary">Return Home</Link>
                    </div>
                  </div>
                ) : (
                  /* Enquiry Form */
                  <form onSubmit={handleSubmit} className="flex flex-col gap-7" noValidate>

                    {/* Heading above form */}
                    <div className="mb-2">
                      <h2
                        className="text-[#1A1008]"
                        style={{
                          fontFamily: "var(--font-cormorant)",
                          fontSize: "2rem",
                          fontWeight: 300,
                        }}
                      >
                        Send an Enquiry
                      </h2>
                      <p
                        className="text-[#3D2B1A] mt-2"
                        style={{ fontFamily: "var(--font-montserrat)", fontSize: "0.72rem", lineHeight: 1.7 }}
                      >
                        This form will open a pre-filled WhatsApp message directly to Ayesha.
                      </p>
                    </div>

                    {/* Full Name */}
                    <div>
                      <label htmlFor="name" style={labelStyle}>Full Name *</label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        style={inputStyle}
                        onFocus={(e) => (e.target.style.borderBottomColor = "#C9A96E")}
                        onBlur={(e) => (e.target.style.borderBottomColor = "#E5DDD1")}
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label htmlFor="email" style={labelStyle}>Email Address</label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="your@email.com"
                        style={inputStyle}
                        onFocus={(e) => (e.target.style.borderBottomColor = "#C9A96E")}
                        onBlur={(e) => (e.target.style.borderBottomColor = "#E5DDD1")}
                      />
                    </div>

                    {/* Phone */}
                    <div>
                      <label htmlFor="phone" style={labelStyle}>Phone / WhatsApp *</label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+91 XXXXX XXXXX"
                        style={inputStyle}
                        onFocus={(e) => (e.target.style.borderBottomColor = "#C9A96E")}
                        onBlur={(e) => (e.target.style.borderBottomColor = "#E5DDD1")}
                      />
                    </div>

                    {/* Two columns: Date + Event Type */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
                      <div>
                        <label htmlFor="date" style={labelStyle}>Wedding / Event Date</label>
                        <input
                          id="date"
                          name="date"
                          type="date"
                          value={form.date}
                          onChange={handleChange}
                          style={inputStyle}
                          onFocus={(e) => (e.target.style.borderBottomColor = "#C9A96E")}
                          onBlur={(e) => (e.target.style.borderBottomColor = "#E5DDD1")}
                        />
                      </div>
                      <div>
                        <label htmlFor="eventType" style={labelStyle}>Event Type</label>
                        <select
                          id="eventType"
                          name="eventType"
                          value={form.eventType}
                          onChange={handleChange}
                          style={{ ...inputStyle, cursor: "pointer" }}
                          onFocus={(e) => (e.target.style.borderBottomColor = "#C9A96E")}
                          onBlur={(e) => (e.target.style.borderBottomColor = "#E5DDD1")}
                        >
                          <option value="">Select event type</option>
                          {eventTypes.map((t) => (
                            <option key={t} value={t}>{t}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Venue */}
                    <div>
                      <label htmlFor="venue" style={labelStyle}>Venue / Location</label>
                      <input
                        id="venue"
                        name="venue"
                        type="text"
                        value={form.venue}
                        onChange={handleChange}
                        placeholder="City or venue name"
                        style={inputStyle}
                        onFocus={(e) => (e.target.style.borderBottomColor = "#C9A96E")}
                        onBlur={(e) => (e.target.style.borderBottomColor = "#E5DDD1")}
                      />
                    </div>

                    {/* Message */}
                    <div>
                      <label htmlFor="message" style={labelStyle}>Message</label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Tell me about your vision, references, or any questions..."
                        style={{ ...inputStyle, resize: "none" }}
                        onFocus={(e) => (e.target.style.borderBottomColor = "#C9A96E")}
                        onBlur={(e) => (e.target.style.borderBottomColor = "#E5DDD1")}
                      />
                    </div>

                    {/* Submit — WhatsApp style */}
                    <div className="pt-2">
                      <button
                        type="submit"
                        className="w-full flex items-center justify-center gap-3 transition-all duration-500"
                        style={{
                          padding: "1rem 2.5rem",
                          background: "#25D366",
                          color: "#fff",
                          fontFamily: "var(--font-montserrat)",
                          fontSize: "0.7rem",
                          fontWeight: 500,
                          letterSpacing: "0.2em",
                          textTransform: "uppercase",
                          border: "none",
                          cursor: "pointer",
                        }}
                        onMouseEnter={(e) => {
                          (e.currentTarget as HTMLButtonElement).style.background = "#1ebe5d";
                        }}
                        onMouseLeave={(e) => {
                          (e.currentTarget as HTMLButtonElement).style.background = "#25D366";
                        }}
                      >
                        {/* WhatsApp Icon */}
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                        </svg>
                        Send Enquiry via WhatsApp
                      </button>

                      <p
                        className="text-center mt-3 text-[#3D2B1A]/50"
                        style={{ fontFamily: "var(--font-montserrat)", fontSize: "0.62rem", letterSpacing: "0.05em" }}
                      >
                        Your details will be pre-filled in WhatsApp — just hit Send.
                      </p>
                    </div>

                  </form>
                )}
              </ScrollReveal>
            </div>
          </div>
        </section>

      </main>
      <Footer />
    </>
  );
}
