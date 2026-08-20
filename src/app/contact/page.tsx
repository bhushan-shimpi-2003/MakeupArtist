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
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // [PLACEHOLDER] Replace with actual form submission logic (e.g., Resend, Formspree, or an API route)
    await new Promise((res) => setTimeout(res, 1200));
    setLoading(false);
    setSubmitted(true);
  };

  const inputStyle: React.CSSProperties = {
    fontFamily: "var(--font-montserrat)",
    fontSize: "0.8rem",
    letterSpacing: "0.05em",
    width: "100%",
    padding: "0.9rem 1rem",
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
    textTransform: "uppercase",
    color: "#C9A96E",
    display: "block",
    marginBottom: "0.4rem",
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
              Fill in the enquiry form below and I will get back to you as soon as possible.
            </p>
          </ScrollReveal>
        </section>

        {/* ─── Main Section ─── */}
        <section className="py-16 pb-28 bg-[#FAF7F2]">
          <div className="max-w-[1440px] mx-auto px-8 lg:px-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-32">

              {/* Contact Info */}
              <ScrollReveal direction="left">
                <div className="flex flex-col gap-10">

                  {/* Image */}
                  <div className="relative overflow-hidden" style={{ aspectRatio: "4/5" }}>
                    <Image
                      src="https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=700&h=900&fit=crop&q=80"
                      alt="Contact Ayesha Juthani [PLACEHOLDER]"
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </div>

                  {/* Contact Details */}
                  <div className="flex flex-col gap-6">
                    <div>
                      <span style={labelStyle}>Instagram</span>
                      <a
                        href={siteConfig.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#1A1008] hover:text-[#C9A96E] transition-colors no-underline"
                        style={{
                          fontFamily: "var(--font-cormorant)",
                          fontSize: "1.2rem",
                          letterSpacing: "0.05em",
                        }}
                      >
                        {siteConfig.instagramHandle}
                      </a>
                    </div>
                    <div>
                      <span style={labelStyle}>WhatsApp</span>
                      {/* [PLACEHOLDER] Replace with real WhatsApp number */}
                      <a
                        href={siteConfig.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#1A1008] hover:text-[#C9A96E] transition-colors no-underline"
                        style={{
                          fontFamily: "var(--font-cormorant)",
                          fontSize: "1.2rem",
                          letterSpacing: "0.05em",
                        }}
                      >
                        [PLACEHOLDER — Add real number]
                      </a>
                    </div>
                    <div>
                      <span style={labelStyle}>Email</span>
                      {/* [PLACEHOLDER] Replace with real email */}
                      <a
                        href={siteConfig.email}
                        className="text-[#1A1008] hover:text-[#C9A96E] transition-colors no-underline"
                        style={{
                          fontFamily: "var(--font-cormorant)",
                          fontSize: "1.2rem",
                          letterSpacing: "0.05em",
                        }}
                      >
                        {siteConfig.emailDisplay}
                      </a>
                    </div>
                  </div>
                </div>
              </ScrollReveal>

              {/* Form */}
              <ScrollReveal delay={150} direction="right">
                {submitted ? (
                  <div className="flex flex-col items-center justify-center h-full text-center py-20 gap-6">
                    <div className="w-12 h-px bg-[#C9A96E] mx-auto" />
                    <h2
                      className="text-[#1A1008]"
                      style={{
                        fontFamily: "var(--font-cormorant)",
                        fontSize: "2.5rem",
                        fontWeight: 300,
                      }}
                    >
                      Thank You
                    </h2>
                    <p
                      className="text-[#3D2B1A] max-w-sm"
                      style={{ fontFamily: "var(--font-montserrat)", fontSize: "0.82rem", lineHeight: 1.9 }}
                    >
                      Your enquiry has been received. I will be in touch with you shortly.
                    </p>
                    <div className="flex gap-4 mt-4">
                      <Link href="/" className="btn-outline">Return Home</Link>
                      <Link href="/portfolio" className="btn-primary">View Portfolio</Link>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="flex flex-col gap-8" noValidate>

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
                        placeholder="Your name"
                        style={inputStyle}
                        onFocus={(e) => (e.target.style.borderBottomColor = "#C9A96E")}
                        onBlur={(e) => (e.target.style.borderBottomColor = "#E5DDD1")}
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label htmlFor="email" style={labelStyle}>Email Address *</label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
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

                    {/* Wedding Date */}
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

                    {/* Event Type */}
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

                    {/* Submit */}
                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={loading}
                        className="btn-primary w-full justify-center"
                        style={{ opacity: loading ? 0.7 : 1 }}
                      >
                        {loading ? "Sending..." : "Send Enquiry"}
                      </button>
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
