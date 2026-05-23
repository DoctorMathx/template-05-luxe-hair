import Link from "next/link";
import Image from "next/image";

export function HeroSection() {
  return (
    <section className="relative w-full overflow-hidden" style={{ minHeight: "clamp(600px, 92vh, 960px)" }}>
      {/* Base purple gradient background — always visible */}
      <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, #1C0A2E 0%, #4A1060 55%, #8B1A6B 100%)" }} />

      {/* Mobile hero — full bleed, face/hair showing */}
      <div className="absolute inset-0 sm:hidden">
        <Image
          src="/images/hero-afro-girl.png"
          alt="Wear your crown — LuxeHair Nigeria"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Strong dark overlay so text is readable on mobile */}
        <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, rgba(28,10,46,0.65) 0%, rgba(28,10,46,0.45) 40%, rgba(28,10,46,0.75) 100%)" }} />
      </div>

      {/* Desktop — girl on the right half, text on the left */}
      <div className="absolute right-0 top-0 bottom-0 w-[55%] hidden sm:block">
        <Image
          src="/images/hero-afro-girl.png"
          alt="Wear your crown — LuxeHair Nigeria"
          fill
          priority
          className="object-cover object-center"
          sizes="55vw"
        />
        {/* Fade from left edge into the purple bg */}
        <div className="absolute inset-0" style={{ background: "linear-gradient(to right, #1C0A2E 0%, rgba(28,10,46,0.5) 35%, transparent 70%)" }} />
        {/* Slight vignette at bottom */}
        <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(28,10,46,0.6) 0%, transparent 40%)" }} />
      </div>

      {/* Soft glow orbs */}
      <div className="absolute top-16 left-8 w-72 h-72 rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(214,62,143,0.15) 0%, transparent 70%)" }} />
      <div className="absolute bottom-0 left-1/4 w-56 h-56 rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(155,39,196,0.2) 0%, transparent 70%)" }} />

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 h-full flex items-center" style={{ minHeight: "inherit" }}>
        <div className="max-w-[520px] py-24 sm:py-20">
          {/* Pill badge */}
          <div className="inline-flex items-center gap-2 border border-white/25 bg-white/10 backdrop-blur-md text-white text-[11px] font-semibold uppercase tracking-[0.18em] px-4 py-2 rounded-full mb-6">
            <span className="w-2 h-2 rounded-full bg-[#D63E8F]" style={{ animation: "pulse 2s infinite" }} />
            Nigeria&apos;s #1 Premium Wig Store
          </div>

          <h1 className="text-white font-black leading-[1.05] mb-6" style={{ fontSize: "clamp(2.4rem, 6vw, 4rem)" }}>
            Wear Your<br />
            <span style={{ background: "linear-gradient(90deg, #D63E8F, #C084FC)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              Crown, Queen.
            </span>
          </h1>

          <p className="text-white/80 leading-relaxed mb-10" style={{ fontSize: "clamp(0.95rem, 2vw, 1.1rem)", maxWidth: "420px" }}>
            100% human hair wigs for the bold, beautiful Nigerian woman. HD lace, glueless styles, and everything that makes you feel unstoppable.
          </p>

          <div className="flex flex-wrap gap-3 sm:gap-4">
            <Link
              href="/collections/new-arrivals"
              className="text-white px-7 py-3.5 sm:px-8 sm:py-4 rounded-full font-bold text-sm tracking-wide transition-opacity hover:opacity-90 active:scale-95"
              style={{ background: "linear-gradient(135deg, #D63E8F, #9B27C4)", boxShadow: "0 8px 30px rgba(214,62,143,0.4)" }}
            >
              Shop New Arrivals
            </Link>
            <Link
              href="/collections/bestsellers"
              className="border-2 border-white/40 text-white px-7 py-3.5 sm:px-8 sm:py-4 rounded-full font-semibold text-sm transition-all hover:border-[#D63E8F] hover:text-[#D63E8F] active:scale-95"
            >
              Our Bestsellers
            </Link>
          </div>

          {/* Social proof */}
          <div className="flex items-center gap-4 mt-10">
            <div className="flex -space-x-2">
              {["#D63E8F", "#9B27C4", "#C084FC", "#F472B6"].map((c, i) => (
                <div key={i} className="w-9 h-9 rounded-full border-2 border-[#1C0A2E]" style={{ backgroundColor: c }} />
              ))}
            </div>
            <div>
              <p className="text-white text-sm font-bold">5,000+ queens served</p>
              <p className="text-white/50 text-xs mt-0.5">⭐⭐⭐⭐⭐ 4.9/5 average rating</p>
            </div>
          </div>
        </div>
      </div>

      {/* Floating sale badge — desktop only */}
      <Link
        href="/collections/sale"
        className="absolute bottom-12 right-8 hidden lg:flex items-center justify-center w-24 h-24 rounded-full shadow-2xl rotate-12 hover:rotate-0 active:scale-95 transition-all duration-300 cursor-pointer"
        style={{ background: "linear-gradient(135deg, #D63E8F, #9B27C4)" }}
      >
        <div className="text-center text-white">
          <p className="font-black text-lg leading-none">40%</p>
          <p className="text-[10px] font-semibold uppercase tracking-wide">OFF</p>
          <p className="text-[9px] mt-0.5 opacity-80">Shop Sale</p>
        </div>
      </Link>
    </section>
  );
}
