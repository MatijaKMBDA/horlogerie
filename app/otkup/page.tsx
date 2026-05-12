"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Link from "next/link";
import gsap from "gsap";

interface UploadedImage {
  file: File;
  preview: string;
  id: string;
}

const brands = [
  "Rolex",
  "Patek Philippe",
  "Audemars Piguet",
  "Cartier",
  "IWC",
  "Omega",
  "Breitling",
  "Vacheron Constantin",
  "Jaeger-LeCoultre",
  "Panerai",
  "Tag Heuer",
  "Hublot",
  "Zenith",
  "Longines",
  "Other",
];

const conditions = [
  { value: "mint", label: "New / Mint", desc: "Unworn, complete documentation" },
  { value: "excellent", label: "Excellent", desc: "Minimal signs of wear" },
  { value: "good", label: "Good", desc: "Visible signs of wear, fully functional" },
  { value: "fair", label: "Fair", desc: "Visible damage, service required" },
];

export default function OtkupPage() {
  const headerRef = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [images, setImages] = useState<UploadedImage[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState({
    brand: "",
    model: "",
    reference: "",
    year: "",
    condition: "",
    hasBox: "",
    hasPapers: "",
    name: "",
    email: "",
    phone: "",
    notes: "",
  });

  useEffect(() => {
    const words = headerRef.current?.querySelectorAll(".word-wrap span");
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
          delay: 0.4,
        }
      );
    }

    gsap.fromTo(
      ".form-container",
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 1, ease: "power3.out", delay: 0.8 }
    );
  }, []);

  const addFiles = useCallback((files: FileList | null) => {
    if (!files) return;
    const newImages: UploadedImage[] = [];
    Array.from(files).forEach((file) => {
      if (!file.type.startsWith("image/")) return;
      if (images.length + newImages.length >= 8) return;
      const preview = URL.createObjectURL(file);
      newImages.push({ file, preview, id: Math.random().toString(36).slice(2) });
    });
    setImages((prev) => [...prev, ...newImages]);
  }, [images]);

  const removeImage = (id: string) => {
    setImages((prev) => {
      const img = prev.find((i) => i.id === id);
      if (img) URL.revokeObjectURL(img.preview);
      return prev.filter((i) => i.id !== id);
    });
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    addFiles(e.dataTransfer.files);
  };

  const nextStep = () => {
    gsap.fromTo(
      ".step-content",
      { opacity: 0, x: 30 },
      { opacity: 1, x: 0, duration: 0.5, ease: "power3.out" }
    );
    setStep((s) => s + 1);
  };

  const prevStep = () => {
    gsap.fromTo(
      ".step-content",
      { opacity: 0, x: -30 },
      { opacity: 1, x: 0, duration: 0.5, ease: "power3.out" }
    );
    setStep((s) => s - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    gsap.fromTo(
      ".success-container",
      { opacity: 0, scale: 0.95 },
      { opacity: 1, scale: 1, duration: 0.7, ease: "power3.out" }
    );
  };

  const inputClass =
    "w-full bg-surface border border-border text-ink font-sans text-sm px-5 py-4 placeholder:text-muted/40 focus:outline-none focus:border-gold transition-colors duration-300";
  const labelClass =
    "block text-[10px] tracking-luxury uppercase font-sans text-gold mb-2";

  const steps = ["Watch Details", "Photos", "Your Info"];

  return (
    <div className="min-h-screen bg-bg">
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-bg/90 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between h-20">
          <Link href="/" className="flex flex-col leading-none group">
            <span className="font-serif text-2xl font-light tracking-luxury text-ink group-hover:text-gold transition-colors duration-500" style={{ letterSpacing: "0.3em" }}>
              HORLOGERIE
            </span>
            <span className="text-[9px] tracking-[0.5em] text-muted font-sans uppercase mt-0.5">
              Watches & Services
            </span>
          </Link>
          <Link href="/" className="text-[10px] tracking-luxury uppercase font-sans text-muted hover:text-gold transition-colors duration-300 flex items-center gap-2">
            ← Back
          </Link>
        </div>
      </nav>

      <div className="pt-32 pb-24 px-6 lg:px-12">
        <div className="max-w-3xl mx-auto">
          {/* Header */}
          <div ref={headerRef} className="mb-16 text-center">
            <p className="text-[10px] tracking-luxury uppercase font-sans text-gold mb-6">
              Buy-Back Service
            </p>
            {["Sell Your", "Timepiece."].map((line, i) => (
              <div key={i} className="word-wrap overflow-hidden">
                <span
                  className="font-serif block"
                  style={{
                    fontSize: "clamp(2.5rem, 6vw, 5rem)",
                    fontWeight: 300,
                    lineHeight: 1.05,
                    color: i === 1 ? "#C9A96E" : "#F0EBE1",
                    fontStyle: i === 1 ? "italic" : "normal",
                  }}
                >
                  {line}
                </span>
              </div>
            ))}
            <p className="font-sans text-muted text-sm leading-relaxed max-w-md mx-auto mt-6">
              Fair market valuation and instant payments.<br />
              Complete the form and receive a free valuation within 24 hours.
            </p>
          </div>

          {submitted ? (
            <div className="success-container text-center py-20">
              <div className="w-20 h-20 border border-gold mx-auto flex items-center justify-center mb-8">
                <svg className="w-8 h-8 text-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="font-serif text-ink text-4xl font-light mb-4">
                Request Received
              </h2>
              <p className="font-sans text-muted text-sm leading-relaxed max-w-sm mx-auto mb-10">
                Thank you for your trust. Our team will review your request and contact you within 24 hours with a valuation.
              </p>
              <Link
                href="/"
                className="inline-flex items-center gap-3 border border-gold text-gold hover:bg-gold hover:text-bg px-10 py-4 text-[11px] tracking-luxury uppercase font-sans transition-colors duration-500"
              >
                Back to Homepage
              </Link>
            </div>
          ) : (
            <div className="form-container">
              {/* Step indicator */}
              <div className="flex items-center gap-0 mb-12">
                {steps.map((label, i) => (
                  <div key={i} className="flex items-center flex-1">
                    <div className="flex flex-col items-center">
                      <div
                        className={`w-8 h-8 flex items-center justify-center text-[11px] font-sans transition-all duration-500 ${
                          i + 1 < step
                            ? "bg-gold text-bg"
                            : i + 1 === step
                            ? "border border-gold text-gold"
                            : "border border-border text-muted"
                        }`}
                      >
                        {i + 1 < step ? "✓" : i + 1}
                      </div>
                      <span className="text-[9px] tracking-wide uppercase font-sans mt-2 text-muted hidden sm:block">
                        {label}
                      </span>
                    </div>
                    {i < steps.length - 1 && (
                      <div className="flex-1 h-px mx-4 transition-colors duration-500" style={{ background: i + 1 < step ? "#C9A96E" : "#2A2520" }} />
                    )}
                  </div>
                ))}
              </div>

              <form onSubmit={handleSubmit}>
                {/* Step 1 */}
                {step === 1 && (
                  <div className="step-content space-y-8">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className={labelClass}>Brand *</label>
                        <select
                          required
                          value={form.brand}
                          onChange={(e) => setForm({ ...form, brand: e.target.value })}
                          className={`${inputClass} appearance-none cursor-pointer`}
                        >
                          <option value="" disabled>Select brand</option>
                          {brands.map((b) => (
                            <option key={b} value={b} className="bg-surface text-ink">
                              {b}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className={labelClass}>Model *</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. Submariner, Nautilus..."
                          value={form.model}
                          onChange={(e) => setForm({ ...form, model: e.target.value })}
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className={labelClass}>Reference</label>
                        <input
                          type="text"
                          placeholder="e.g. 126610LN"
                          value={form.reference}
                          onChange={(e) => setForm({ ...form, reference: e.target.value })}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className={labelClass}>Year Acquired</label>
                        <input
                          type="number"
                          min="1950"
                          max={new Date().getFullYear()}
                          placeholder="e.g. 2018"
                          value={form.year}
                          onChange={(e) => setForm({ ...form, year: e.target.value })}
                          className={inputClass}
                        />
                      </div>
                    </div>

                    {/* Condition */}
                    <div>
                      <label className={labelClass}>Condition *</label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {conditions.map(({ value, label, desc }) => (
                          <button
                            key={value}
                            type="button"
                            onClick={() => setForm({ ...form, condition: value })}
                            className={`text-left p-4 border transition-all duration-300 ${
                              form.condition === value
                                ? "border-gold bg-gold/5"
                                : "border-border hover:border-gold/30"
                            }`}
                          >
                            <span className="block text-[11px] tracking-wide uppercase font-sans text-ink mb-1">
                              {label}
                            </span>
                            <span className="block text-[11px] font-sans text-muted">
                              {desc}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Box & Papers */}
                    <div className="grid grid-cols-2 gap-6">
                      {[
                        { key: "hasBox", label: "Box" },
                        { key: "hasPapers", label: "Papers" },
                      ].map(({ key, label }) => (
                        <div key={key}>
                          <label className={labelClass}>{label}</label>
                          <div className="flex gap-3">
                            {["Yes", "No"].map((opt) => (
                              <button
                                key={opt}
                                type="button"
                                onClick={() => setForm({ ...form, [key]: opt })}
                                className={`flex-1 py-3 text-[11px] tracking-wide uppercase font-sans border transition-all duration-300 ${
                                  form[key as keyof typeof form] === opt
                                    ? "border-gold text-gold bg-gold/5"
                                    : "border-border text-muted hover:border-gold/30"
                                }`}
                              >
                                {opt}
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex justify-end pt-4">
                      <button
                        type="button"
                        onClick={nextStep}
                        disabled={!form.brand || !form.model || !form.condition}
                        className="btn-gold border border-gold text-gold hover:bg-gold hover:text-bg disabled:opacity-30 disabled:cursor-not-allowed px-10 py-4 text-[11px] tracking-luxury uppercase font-sans transition-colors duration-500 active:scale-95"
                      >
                        Next Step →
                      </button>
                    </div>
                  </div>
                )}

                {/* Step 2: Photos */}
                {step === 2 && (
                  <div className="step-content space-y-8">
                    <div>
                      <p className="font-sans text-muted text-sm leading-relaxed mb-8">
                        Add up to 8 photos of your watch. We recommend photos of the dial, bracelet, clasp, and serial number.
                      </p>

                      {/* Drop zone */}
                      <div
                        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                        onDragLeave={() => setIsDragging(false)}
                        onDrop={handleDrop}
                        onClick={() => fileInputRef.current?.click()}
                        className={`border-2 border-dashed rounded-none p-12 text-center cursor-pointer transition-all duration-300 ${
                          isDragging
                            ? "border-gold bg-gold/5"
                            : "border-border hover:border-gold/40 hover:bg-surface/50"
                        }`}
                      >
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept="image/*"
                          multiple
                          className="hidden"
                          onChange={(e) => addFiles(e.target.files)}
                        />
                        <div className="w-12 h-12 border border-border flex items-center justify-center mx-auto mb-4">
                          <svg className="w-5 h-5 text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                        </div>
                        <p className="font-sans text-muted text-sm">
                          Drop photos here or{" "}
                          <span className="text-gold">click to select</span>
                        </p>
                        <p className="text-[11px] font-sans text-muted/50 mt-2">
                          JPG, PNG, WEBP — Max 8 photos
                        </p>
                      </div>

                      {/* Preview grid */}
                      {images.length > 0 && (
                        <div className="grid grid-cols-4 gap-3 mt-6">
                          {images.map((img) => (
                            <div key={img.id} className="relative group aspect-square">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={img.preview}
                                alt="Preview"
                                className="w-full h-full object-cover"
                              />
                              <div className="absolute inset-0 bg-bg/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <button
                                  type="button"
                                  onClick={() => removeImage(img.id)}
                                  className="text-ink hover:text-gold transition-colors duration-200"
                                >
                                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
                                  </svg>
                                </button>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="flex justify-between pt-4">
                      <button
                        type="button"
                        onClick={prevStep}
                        className="border border-border text-muted hover:text-ink hover:border-ink/30 px-8 py-4 text-[11px] tracking-luxury uppercase font-sans transition-all duration-300"
                      >
                        ← Back
                      </button>
                      <button
                        type="button"
                        onClick={nextStep}
                        className="btn-gold border border-gold text-gold hover:bg-gold hover:text-bg px-10 py-4 text-[11px] tracking-luxury uppercase font-sans transition-colors duration-500 active:scale-95"
                      >
                        Next Step →
                      </button>
                    </div>
                  </div>
                )}

                {/* Step 3: Contact info */}
                {step === 3 && (
                  <div className="step-content space-y-8">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className={labelClass}>Full Name *</label>
                        <input
                          type="text"
                          required
                          placeholder="Your name"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <label className={labelClass}>Phone Number *</label>
                        <input
                          type="tel"
                          required
                          placeholder="+385 91 234 5678"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div>
                      <label className={labelClass}>Email Address *</label>
                      <input
                        type="email"
                        required
                        placeholder="your@email.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label className={labelClass}>Additional Notes</label>
                      <textarea
                        rows={4}
                        placeholder="Additional information about the watch, desired timeline, special requests..."
                        value={form.notes}
                        onChange={(e) => setForm({ ...form, notes: e.target.value })}
                        className={`${inputClass} resize-none`}
                      />
                    </div>

                    {/* Summary */}
                    <div className="bg-surface border border-border p-6 space-y-4">
                      <p className="text-[10px] tracking-luxury uppercase font-sans text-gold mb-4">
                        Request Summary
                      </p>
                      {[
                        { label: "Watch", value: `${form.brand} ${form.model}` },
                        { label: "Reference", value: form.reference || "—" },
                        { label: "Condition", value: conditions.find((c) => c.value === form.condition)?.label || "—" },
                        { label: "Photos", value: `${images.length} photo${images.length !== 1 ? "s" : ""}` },
                      ].map(({ label, value }) => (
                        <div key={label} className="flex justify-between">
                          <span className="text-[11px] uppercase tracking-wide font-sans text-muted">{label}</span>
                          <span className="text-[11px] font-sans text-ink">{value}</span>
                        </div>
                      ))}
                    </div>

                    <p className="text-[10px] font-sans text-muted leading-relaxed">
                      By submitting this form, you agree to our terms of use. Your data is used solely for processing your request.
                    </p>

                    <div className="flex justify-between pt-4">
                      <button
                        type="button"
                        onClick={prevStep}
                        className="border border-border text-muted hover:text-ink hover:border-ink/30 px-8 py-4 text-[11px] tracking-luxury uppercase font-sans transition-all duration-300"
                      >
                        ← Back
                      </button>
                      <button
                        type="submit"
                        className="btn-gold bg-gold text-bg hover:bg-gold-light px-10 py-4 text-[11px] tracking-luxury uppercase font-sans transition-colors duration-500 active:scale-95"
                      >
                        Submit Request
                      </button>
                    </div>
                  </div>
                )}
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
