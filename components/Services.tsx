"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    id: "buybak",
    number: "01",
    title: "Buy-Back",
    subtitle: "Sell Your Timepiece",
    description:
      "Fair market valuation and instant payments. We assess every watch with maximum care, offering prices based on current condition and authenticity. Payment within 24 hours.",
    cta: "Submit Offer",
    href: "/otkup",
    features: ["Free valuation", "Instant payment", "Full discretion guaranteed"],
    accent: true,
  },
  {
    id: "shop",
    number: "02",
    title: "Shop",
    subtitle: "Curated Collection",
    description:
      "Discover rare and iconic models. Our collection spans the most coveted names — Rolex, Patek Philippe, Audemars Piguet, and more. Every piece arrives with a certificate of authenticity.",
    cta: "Browse Collection",
    href: "#collection",
    features: ["Certificate of authenticity", "12-month warranty", "Deferred payment"],
    accent: false,
  },
  {
    id: "repair",
    number: "03",
    title: "Repair",
    subtitle: "Master Craftsmanship",
    description:
      "Restoring the heartbeat of your watch. Our certified watchmakers care for your timepiece with precision and respect. Full service, crystal replacement, polishing — all under one roof.",
    cta: "Book Service",
    href: "#contact",
    features: ["Authorized service center", "Original parts only", "14-day return policy"],
    accent: false,
  },
];

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Title reveal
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

    // Cards stagger
    const cards = cardsRef.current?.querySelectorAll(".service-card");
    if (cards) {
      gsap.fromTo(
        cards,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: cardsRef.current,
            start: "top 75%",
          },
        }
      );
    }

    // Gold line on each card
    const lines = cardsRef.current?.querySelectorAll(".card-line");
    if (lines) {
      gsap.fromTo(
        lines,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.2,
          stagger: 0.2,
          ease: "power3.inOut",
          transformOrigin: "left center",
          scrollTrigger: {
            trigger: cardsRef.current,
            start: "top 70%",
          },
        }
      );
    }

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return (
    <section ref={sectionRef} id="services" className="bg-bg relative py-32 lg:py-48">
      {/* Background accent */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 50%, rgba(201,169,110,0.03) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Section heading */}
        <div ref={titleRef} className="mb-20 lg:mb-28">
          <p className="text-[10px] tracking-luxury uppercase font-sans text-gold mb-6">
            Our Services
          </p>
          <div>
            {["Everything Your", "Watch Deserves."].map((line, i) => (
              <div key={i} className="word-wrap overflow-hidden">
                <span
                  className="font-serif block"
                  style={{
                    fontSize: "clamp(2.8rem, 6vw, 5.5rem)",
                    fontWeight: 300,
                    lineHeight: 1.05,
                    letterSpacing: "-0.02em",
                    color: i === 1 ? "#C9A96E" : "#F0EBE1",
                    fontStyle: i === 1 ? "italic" : "normal",
                  }}
                >
                  {line}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Cards grid */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 lg:grid-cols-3 gap-px bg-border"
        >
          {services.map((service) => (
            <div
              key={service.id}
              className={`service-card relative flex flex-col p-10 lg:p-12 group transition-colors duration-500 ${
                service.accent
                  ? "bg-elevated hover:bg-[#221e18]"
                  : "bg-surface hover:bg-elevated"
              }`}
            >
              {/* Accent bar */}
              {service.accent && (
                <div className="absolute top-0 left-0 right-0 h-px bg-gold" />
              )}

              {/* Number */}
              <span
                className="font-serif text-7xl font-light leading-none mb-8 transition-colors duration-500"
                style={{
                  color: service.accent ? "#C9A96E" : "#2A2520",
                  letterSpacing: "-0.04em",
                }}
              >
                {service.number}
              </span>

              {/* Gold line */}
              <div
                className="card-line mb-8"
                style={{
                  height: "1px",
                  background: "linear-gradient(90deg, #C9A96E, transparent)",
                  transformOrigin: "left center",
                }}
              />

              {/* Content */}
              <p className="text-[10px] tracking-luxury uppercase font-sans text-gold mb-3">
                {service.subtitle}
              </p>
              <h3
                className="font-serif text-ink mb-5"
                style={{ fontSize: "2rem", fontWeight: 400, lineHeight: 1.2 }}
              >
                {service.title}
              </h3>
              <p className="font-sans text-muted text-sm leading-relaxed mb-8 flex-1">
                {service.description}
              </p>

              {/* Features */}
              <ul className="space-y-2 mb-10">
                {service.features.map((f) => (
                  <li key={f} className="flex items-center gap-3">
                    <span className="w-1 h-1 rounded-full bg-gold flex-shrink-0" />
                    <span className="text-[11px] tracking-wide font-sans text-muted">
                      {f}
                    </span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Link
                href={service.href}
                className={`inline-flex items-center gap-3 text-[11px] tracking-luxury uppercase font-sans transition-all duration-500 group/link ${
                  service.accent
                    ? "text-bg bg-gold hover:bg-gold-light px-8 py-4 justify-center"
                    : "text-gold border border-gold/30 hover:border-gold px-8 py-4 justify-center hover:bg-gold/5"
                } focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold active:scale-95`}
              >
                {service.cta}
                <span className="transition-transform duration-300 group-hover/link:translate-x-1">
                  →
                </span>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
