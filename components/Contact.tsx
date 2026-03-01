"use client";
import { useState } from "react";
import SectionHeader from "./SectionHeader";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const inputClass =
    "w-full bg-transparent border-0 border-b border-[rgba(181,198,254,0.12)] py-4 text-[#e8e8f0] text-sm font-light outline-none transition-colors duration-300 focus:border-accent placeholder:text-[#7a7a9a] placeholder:text-[0.72rem] placeholder:tracking-[0.15em] placeholder:uppercase resize-none font-montserrat";

  return (
    <section id="contact" className="px-16 py-32 bg-bg2">
      <SectionHeader num="05" eyebrow="Get In Touch" title="Contact" />

      <div className="grid grid-cols-2 gap-20 items-start">
        {/* Left */}
        <div className="reveal">
          <h3
            className="font-cormorant font-light leading-tight mb-8"
            style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)" }}
          >
            Let&apos;s create something{" "}
            <em className="text-accent italic">extraordinary</em> together.
          </h3>

          <div className="mt-12 space-y-0">
            {[
              { label: "Email", value: "saramaryam0604@gmail.com", href: "mailto:saramaryam0604@gmail.com" },
              { label: "Location", value: "Bengaluru, India", href: null },
              { label: "LinkedIn", value: "www.linkedin.com/in/sara-maryam", href: "www.linkedin.com/in/sara-maryam" },
            ].map(({ label, value, href }) => (
              <div
                key={label}
                className="flex items-start gap-5 py-8 border-b border-[rgba(181,198,254,0.12)]"
              >
                <span className="text-[0.6rem] tracking-[0.3em] uppercase text-gold w-20 flex-shrink-0 pt-1">
                  {label}
                </span>
                <span className="text-sm text-[#e8e8f0]">
                  {href ? (
                    <a href={href} className="hover:text-accent transition-colors duration-300">
                      {value}
                    </a>
                  ) : (
                    value
                  )}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Form */}
        <div className="reveal flex flex-col gap-6">
          <input
            className={inputClass}
            type="text"
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
          />
          <input
            className={inputClass}
            type="email"
            name="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
          />
          <input
            className={inputClass}
            type="text"
            name="subject"
            placeholder="Subject"
            value={form.subject}
            onChange={handleChange}
          />
          <textarea
            className={`${inputClass} min-h-[120px]`}
            name="message"
            placeholder="Your Message"
            value={form.message}
            onChange={handleChange}
          />
          <button className="self-start relative px-12 py-[18px] border border-[rgba(181,198,254,0.12)] text-[#e8e8f0] text-[0.7rem] tracking-[0.25em] uppercase overflow-hidden group transition-all duration-300 hover:text-bg hover:border-accent">
            <span className="absolute inset-0 bg-accent scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300 -z-10" />
            Send Message
          </button>
        </div>
      </div>
    </section>
  );
}
