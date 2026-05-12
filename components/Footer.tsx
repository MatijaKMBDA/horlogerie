"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Footer() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  useEffect(() => {
    const words = titleRef.current?.querySelectorAll(".word-wrap span");
    if (words) {
      gsap.fromTo(
        words,
        { y: "110%", opacity: 0 },
        {
          y: "0%",
          opacity: 1,
          duration: 1.2,
          stagger: 0.1,
          ease: "power4.out",
          scrollTrigger: {
            trigger: titleRef.current,
            start: "top 80%",
          },
        }
      );
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputClass =
    "w-full bg-transparent border-b border-border text-ink font-sans text-sm py-3 placeholder:text-muted/50 focus:outline-none focus:border-gold transition-colors duration-300";

  return (
    <footer ref={sectionRef} id="contact" className="bg-surface border-t border-border relative">
      {/* Top accent */}
      <div className="h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-28 lg:py-36">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-32">
          {/* Left: Contact info + brand */}
          <div>
            {/* Logo */}
            <div className="mb-12">
              <h2
                className="font-serif text-ink"
                style={{ fontSize: "clamp(1.5rem, 3vw, 2.5rem)", fontWeight: 300, letterSpacing: "0.25em" }}
              >
                HORLOGERIE
              </h2>
              <p className="text-[9px] tracking-[0.5em] text-muted font-sans uppercase mt-1">
                Watches & Services
              </p>
            </div>

            {/* Headline stagger */}
            <div ref={titleRef} className="mb-12">
              {["Get in", "Touch."].map((line, i) => (
                <div key={i} className="word-wrap overflow-hidden">
                  <span
                    className="font-serif block"
                    style={{
                      fontSize: "clamp(2rem, 4vw, 3.5rem)",
                      fontWeight: 300,
                      lineHeight: 1.1,
                      color: i === 1 ? "#C9A96E" : "#F0EBE1",
                      fontStyle: i === 1 ? "italic" : "normal",
                    }}
                  >
                    {line}
                  </span>
                </div>
              ))}
            </div>

            {/* Contact details */}
            <div className="space-y-6">
              {[
                {
                  label: "Location",
                  value: "Ilica 42, 10000 Zagreb",
                  sub: "Monday – Saturday, 09:00 – 18:00",
                },
                {
                  label: "Phone",
                  value: "+385 1 234 5678",
                  sub: "Also available on WhatsApp",
                },
                {
                  label: "Email",
                  value: "info@horlogerie.hr",
                  sub: "We respond within 2 hours",
                },
              ].map(({ label, value, sub }) => (
                <div key={label} className="flex gap-6 items-start">
                  <span className="text-[9px] tracking-luxury uppercase font-sans text-gold pt-0.5 w-20 flex-shrink-0">
                    {label}
                  </span>
                  <div>
                    <p className="font-sans text-ink text-sm">{value}</p>
                    <p className="font-sans text-muted text-xs mt-0.5">{sub}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Social */}
            <div className="flex gap-6 mt-12">
              {["Instagram", "Facebook", "LinkedIn"].map((s) => (
                <a
                  key={s}
                  href="#"
                  className="text-[10px] tracking-wide uppercase font-sans text-muted hover:text-gold transition-colors duration-300"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {/* Right: Contact form */}
          <div>
            <p className="text-[10px] tracking-luxury uppercase font-sans text-gold mb-8">
              Send a Message
            </p>

            {submitted ? (
              <div className="flex flex-col items-center justify-center h-64 text-center">
                <div className="w-12 h-12 border border-gold flex items-center justify-center mb-6">
                  <span className="text-gold text-2xl">✓</span>
                </div>
                <h3 className="font-serif text-ink text-2xl mb-3">
                  Thank You
                </h3>
                <p className="font-sans text-muted text-sm">
                  We will contact you as soon as possible.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-10">
                <div>
                  <input
                    type="text"
                    required
                    placeholder="Your full name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className={inputClass}
                  />
                </div>
                <div>
                  <input
                    type="email"
                    required
                    placeholder="Email address"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className={inputClass}
                  />
                </div>
                <div>
                  <textarea
                    required
                    placeholder="Your message..."
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className={`${inputClass} resize-none`}
                  />
                </div>
                <button
                  type="submit"
                  className="btn-gold w-full border border-gold text-gold hover:bg-gold hover:text-bg px-8 py-4 text-[11px] tracking-luxury uppercase font-sans transition-colors duration-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold active:scale-95"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-24 pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-[10px] font-sans text-muted tracking-wide">
            © 2025 Horlogerie d.o.o. All rights reserved.
          </p>
          <div className="flex gap-8">
            {["Terms of Use", "Privacy Policy", "Cookies"].map((l) => (
              <a
                key={l}
                href="#"
                className="text-[10px] font-sans text-muted hover:text-gold transition-colors duration-300 tracking-wide"
              >
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
