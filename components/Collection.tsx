"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const watches = [
  {
    id: 1,
    brand: "Rolex",
    model: "Submariner Date",
    ref: "126610LN",
    price: "from €12,500",
    img: "https://placehold.co/600x700/111111/C9A96E?text=Rolex+Submariner",
    tag: "Available",
  },
  {
    id: 2,
    brand: "Patek Philippe",
    model: "Nautilus",
    ref: "5711/1A-010",
    price: "from €45,000",
    img: "https://placehold.co/600x700/111111/C9A96E?text=Patek+Nautilus",
    tag: "Reserved",
  },
  {
    id: 3,
    brand: "Audemars Piguet",
    model: "Royal Oak",
    ref: "15500ST",
    price: "from €28,000",
    img: "https://placehold.co/600x700/1C1C1C/C9A96E?text=AP+Royal+Oak",
    tag: "Available",
  },
  {
    id: 4,
    brand: "Cartier",
    model: "Santos de Cartier",
    ref: "WSSA0018",
    price: "from €7,200",
    img: "https://placehold.co/600x700/111111/E8D5A3?text=Cartier+Santos",
    tag: "Available",
  },
  {
    id: 5,
    brand: "IWC",
    model: "Portugieser Chronograph",
    ref: "IW371605",
    price: "from €9,800",
    img: "https://placehold.co/600x700/1C1C1C/C9A96E?text=IWC+Portugieser",
    tag: "Available",
  },
];

export default function Collection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    // Headline stagger reveal
    const titleWords = titleRef.current?.querySelectorAll(".word-wrap span");
    if (titleWords) {
      gsap.fromTo(
        titleWords,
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

    // Horizontal scroll
    const totalWidth = track.scrollWidth - window.innerWidth;

    gsap.to(track, {
      x: -totalWidth,
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: () => `+=${totalWidth}`,
        pin: true,
        scrub: 1,
        anticipatePin: 1,
      },
    });

    // Card reveal on scroll
    const cards = track.querySelectorAll(".watch-card");
    cards.forEach((card, i) => {
      gsap.fromTo(
        card,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: `top+=${i * 80} top`,
            toggleActions: "play none none none",
          },
        }
      );
    });

    return () => {
      ScrollTrigger.getAll()
        .filter((t) => t.vars.trigger === section || t.vars.trigger === titleRef.current)
        .forEach((t) => t.kill());
    };
  }, []);

  return (
    <section ref={sectionRef} id="collection" className="relative bg-bg overflow-hidden">
      <div ref={trackRef} className="flex items-stretch" style={{ width: `${watches.length * 420 + 300}px` }}>
        {/* Section title — first "card" */}
        <div
          ref={titleRef}
          className="flex-shrink-0 flex flex-col justify-center pl-12 lg:pl-24 pr-16"
          style={{ width: 420 }}
        >
          <p className="text-[10px] tracking-luxury uppercase font-sans text-gold mb-6">
            Our Collection
          </p>
          <div className="overflow-hidden">
            <div className="word-wrap overflow-hidden">
              <span className="font-serif text-ink block" style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)", fontWeight: 300, lineHeight: 1.1 }}>
                Curated
              </span>
            </div>
            <div className="word-wrap overflow-hidden">
              <span className="font-serif text-gold italic block" style={{ fontSize: "clamp(2.5rem, 5vw, 4.5rem)", fontWeight: 300, lineHeight: 1.1 }}>
                Pieces
              </span>
            </div>
          </div>
          <div className="gold-line w-16 mt-8 mb-6" />
          <p className="font-sans text-muted text-sm leading-relaxed max-w-xs">
            Every watch carefully verified and certified. Authenticity guaranteed.
          </p>
        </div>

        {/* Watch cards */}
        {watches.map((watch) => (
          <div
            key={watch.id}
            className="watch-card flex-shrink-0 flex flex-col group cursor-pointer"
            style={{ width: 360, padding: "60px 24px 60px 0" }}
          >
            <div className="relative overflow-hidden bg-surface border border-border flex-1 flex flex-col">
              {/* Tag */}
              <div className="absolute top-4 left-4 z-10">
                <span
                  className={`text-[9px] tracking-luxury uppercase font-sans px-3 py-1 ${
                    watch.tag === "Available"
                      ? "bg-gold/10 text-gold border border-gold/20"
                      : "bg-muted/10 text-muted border border-muted/20"
                  }`}
                >
                  {watch.tag}
                </span>
              </div>

              {/* Image */}
              <div className="relative overflow-hidden" style={{ height: 320 }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={watch.img}
                  alt={`${watch.brand} ${watch.model}`}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface/80 to-transparent" />
              </div>

              {/* Info */}
              <div className="p-6 flex flex-col gap-3 flex-1">
                <span className="text-[10px] tracking-luxury uppercase font-sans text-gold">
                  {watch.brand}
                </span>
                <h3
                  className="font-serif text-ink"
                  style={{ fontSize: "1.4rem", fontWeight: 400, lineHeight: 1.2 }}
                >
                  {watch.model}
                </h3>
                <p className="text-[11px] tracking-wide font-sans text-muted">
                  REF. {watch.ref}
                </p>
                <div className="gold-line mt-2" />
                <div className="flex items-center justify-between mt-1">
                  <span className="font-serif text-gold-light text-lg">{watch.price}</span>
                  <button className="text-[10px] tracking-luxury uppercase font-sans text-muted hover:text-gold transition-colors duration-300 flex items-center gap-2 group/btn">
                    Details
                    <span className="inline-block transition-transform duration-300 group-hover/btn:translate-x-1">→</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* End spacer */}
        <div className="flex-shrink-0" style={{ width: 120 }} />
      </div>
    </section>
  );
}
