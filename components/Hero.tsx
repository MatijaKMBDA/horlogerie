"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const FRAME_COUNT = 120;

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const subRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);
  const loadingRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas pixel dimensions to fill viewport
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Dark placeholder while loading
    ctx.fillStyle = "#080808";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    let frames: HTMLImageElement[] = [];
    let currentFrame = 0;
    let loadedCount = 0;

    // Cover-fit draw with vignette
    const drawFrame = (imgs: HTMLImageElement[], index: number) => {
      const img = imgs[Math.max(0, Math.min(index, imgs.length - 1))];
      if (!img || !img.naturalWidth) return;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const ir = img.naturalWidth / img.naturalHeight;
      const cr = canvas.width / canvas.height;
      let dw = canvas.width, dh = canvas.height, dx = 0, dy = 0;
      if (ir > cr) {
        dh = canvas.height;
        dw = dh * ir;
        dx = (canvas.width - dw) / 2;
      } else {
        dw = canvas.width;
        dh = dw / ir;
        dy = (canvas.height - dh) / 2;
      }
      ctx.drawImage(img, dx, dy, dw, dh);

      // Radial vignette overlay
      const g = ctx.createRadialGradient(
        canvas.width / 2, canvas.height / 2, canvas.height * 0.15,
        canvas.width / 2, canvas.height / 2, canvas.height * 0.9
      );
      g.addColorStop(0, "rgba(8,8,8,0.18)");
      g.addColorStop(1, "rgba(8,8,8,0.88)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    };

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      if (frames.length > 0) drawFrame(frames, currentFrame);
      else {
        ctx.fillStyle = "#080808";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
    };
    window.addEventListener("resize", resize);

    // FIX 3: Log every failed frame load so bad paths are immediately visible
    const loadPromises = Array.from({ length: FRAME_COUNT }, (_, i) =>
      new Promise<HTMLImageElement>((resolve) => {
        const img = new Image();
        const src = `/frames/frame_${String(i + 1).padStart(3, "0")}.webp`;
        img.onload = () => {
          loadedCount++;
          if (progressRef.current) {
            progressRef.current.style.width = `${(loadedCount / FRAME_COUNT) * 100}%`;
          }
          resolve(img);
        };
        img.onerror = () => {
          console.warn(`[Hero] Failed to load frame: ${src}`);
          loadedCount++;
          if (progressRef.current) {
            progressRef.current.style.width = `${(loadedCount / FRAME_COUNT) * 100}%`;
          }
          resolve(new Image());
        };
        img.src = src;
      })
    );

    Promise.all(loadPromises).then((imgs) => {
      frames = imgs.filter((img) => img.naturalWidth > 0);

      console.log(`[Hero] Loaded ${frames.length} / ${FRAME_COUNT} frames`);

      // FIX 5: Force first frame immediately — no waiting for scroll
      if (frames.length > 0) {
        drawFrame(frames, 0);
      } else {
        console.error(
          "[Hero] No frames loaded — make sure /public/frames/ contains frame_001.webp … frame_120.webp"
        );
      }

      // Fade out loading overlay
      if (loadingRef.current) {
        gsap.to(loadingRef.current, {
          opacity: 0,
          duration: 0.9,
          ease: "power2.out",
          delay: 0.1,
          onComplete: () => {
            if (loadingRef.current) loadingRef.current.style.display = "none";
          },
        });
      }

      // FIX 4: GSAP trigger only when we actually have frames to animate
      if (frames.length > 0) {
        const sectionHeight = section.offsetHeight;
        console.log(
          `[Hero] Setting up ScrollTrigger — section height: ${sectionHeight}px, frames: ${frames.length}`
        );

        const obj = { frame: 0 };
        gsap.to(obj, {
          frame: frames.length - 1,
          ease: "none",
          onUpdate() {
            const f = Math.round(obj.frame);
            if (f !== currentFrame) {
              currentFrame = f;
              drawFrame(frames, currentFrame);
            }
          },
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.5,
            onToggle: (self) =>
              console.log(`[Hero] ScrollTrigger active: ${self.isActive}`),
          },
        });
      }

      // Text entrance animations
      const words = headlineRef.current?.querySelectorAll(".word-wrap span");
      if (words) {
        gsap.fromTo(
          words,
          { y: "110%", opacity: 0 },
          { y: "0%", opacity: 1, duration: 1.4, stagger: 0.12, ease: "power4.out", delay: 0.3 }
        );
      }
      if (subRef.current) {
        gsap.fromTo(
          subRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 1.2, ease: "power3.out", delay: 1.1 }
        );
      }
      if (ctaRef.current) {
        gsap.fromTo(
          ctaRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 1.2, ease: "power3.out", delay: 1.4 }
        );
      }
      if (scrollIndicatorRef.current) {
        gsap.fromTo(
          scrollIndicatorRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 1, ease: "power2.out", delay: 2 }
        );
        gsap.to(scrollIndicatorRef.current, {
          y: 8, repeat: -1, yoyo: true, duration: 1.4,
          ease: "power1.inOut", delay: 2.5,
        });
      }
    });

    // FIX 5 extra: also redraw first frame on window load in case Promise.all
    // already resolved but browser hadn't painted yet
    const onLoad = () => {
      if (frames.length > 0) drawFrame(frames, 0);
    };
    window.addEventListener("load", onLoad);

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("load", onLoad);
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  const headline = ["Timeless", "Excellence."];

  return (
    <>
      {/* FIX 1 & 2: Canvas — position fixed, full viewport, z-index 0.
          Content sits above at z-index 10; downstream sections (bg-bg) cover it naturally. */}
      <canvas
        ref={canvasRef}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100vw",
          height: "100vh",
          zIndex: 0,
        }}
      />

      {/* Loading overlay — fades out when all frames are ready */}
      <div
        ref={loadingRef}
        style={{
          position: "fixed",
          inset: 0,
          background: "#080808",
          zIndex: 1000,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <h1
          className="font-serif text-ink"
          style={{
            fontSize: "clamp(1.5rem, 3vw, 2.5rem)",
            fontWeight: 300,
            letterSpacing: "0.3em",
            textTransform: "uppercase",
          }}
        >
          HORLOGERIE
        </h1>
        <div
          style={{
            width: "60px",
            height: "1px",
            background: "linear-gradient(90deg, transparent, #C9A96E, transparent)",
            margin: "20px auto 0",
          }}
        />
        {/* Gold progress bar */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: "2px",
            background: "#1C1C1C",
          }}
        >
          <div
            ref={progressRef}
            style={{
              height: "100%",
              width: "0%",
              background: "linear-gradient(90deg, #9B7A45, #C9A96E, #E8D5A3)",
              transition: "width 0.08s linear",
            }}
          />
        </div>
      </div>

      {/* Hero section — 300vh gives the animation enough scroll travel */}
      <section
        ref={sectionRef}
        id="hero"
        style={{ height: "300vh", position: "relative", background: "transparent" }}
      >
        {/* FIX 1: Sticky content — transparent background, z-index 10 so it sits above the canvas */}
        <div
          className="sticky top-0 h-screen w-full overflow-hidden"
          style={{ background: "transparent" }}
        >
          <div
            className="h-full flex flex-col items-center justify-center text-center px-6"
            style={{ position: "relative", zIndex: 10, background: "transparent" }}
          >
            {/* Eyebrow */}
            <p className="text-[10px] tracking-luxury uppercase font-sans text-gold mb-8 opacity-80">
              Luxury Without Compromise
            </p>

            {/* Headline */}
            <div ref={headlineRef} className="mb-8">
              {headline.map((line, i) => (
                <div key={i} className="word-wrap overflow-hidden">
                  <span
                    className="font-serif block"
                    style={{
                      fontSize: "clamp(3rem, 8vw, 7rem)",
                      fontWeight: 300,
                      lineHeight: 1.05,
                      letterSpacing: "-0.02em",
                      fontStyle: i === 1 ? "italic" : "normal",
                      color: i === 1 ? "#C9A96E" : "#F0EBE1",
                    }}
                  >
                    {line}
                  </span>
                </div>
              ))}
            </div>

            {/* Subline */}
            <div ref={subRef} className="opacity-0">
              <p className="font-sans text-muted text-sm tracking-wide max-w-md leading-relaxed">
                We buy, sell, and service the world&apos;s finest timepieces.<br />
                Every piece — a story of time.
              </p>
            </div>

            {/* CTAs */}
            <div
              ref={ctaRef}
              className="flex flex-col sm:flex-row gap-4 mt-10 opacity-0"
            >
              <a
                href="/otkup"
                className="btn-gold border border-gold text-gold hover:bg-gold hover:text-bg px-10 py-4 text-[11px] tracking-luxury uppercase font-sans transition-colors duration-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold active:scale-95"
              >
                Sell Your Watch
              </a>
              <a
                href="#collection"
                className="border border-ink/20 text-ink/70 hover:text-ink hover:border-ink/50 px-10 py-4 text-[11px] tracking-luxury uppercase font-sans transition-colors duration-500 active:scale-95"
              >
                Collection
              </a>
            </div>
          </div>

          {/* Scroll indicator */}
          <div
            ref={scrollIndicatorRef}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-0"
            style={{ zIndex: 10 }}
          >
            <span className="text-[9px] tracking-luxury uppercase font-sans text-muted">
              Scroll
            </span>
            <div className="w-px h-10 bg-gradient-to-b from-gold/60 to-transparent" />
          </div>

          {/* Bottom fade into next section */}
          <div
            className="absolute inset-x-0 bottom-0 h-32 pointer-events-none"
            style={{
              background: "linear-gradient(to top, #080808, transparent)",
              zIndex: 10,
            }}
          />
        </div>
      </section>
    </>
  );
}
