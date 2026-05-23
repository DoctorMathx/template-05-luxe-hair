import Link from "next/link";
import Image from "next/image";

export function PromoBanner() {
  return (
    <section className="py-16 lg:py-20" style={{background: "linear-gradient(135deg, #1C0A2E 0%, #4A1060 100%)"}}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Banner 1 — Glueless */}
          <Link href="/collections/glueless-wigs" className="group relative overflow-hidden rounded-3xl aspect-[16/9] bg-neutral-800">
            <Image
              src="/images/wear-go-glueless-wig-2.webp"
              alt="Glueless wigs collection"
              fill
              className="object-cover opacity-60 group-hover:opacity-70 group-hover:scale-105 transition-all duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
            <div className="absolute inset-0 flex items-center p-8 lg:p-10">
              <div>
                <span className="bg-[#D63E8F] text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                  Glueless
                </span>
                <h3 className="text-white font-bold text-2xl lg:text-3xl mt-3 leading-tight">
                  Wear & Go.<br />Zero Glue Needed.
                </h3>
                <p className="text-white/70 text-sm mt-2 max-w-xs">
                  Ready to wear in under 2 minutes. Perfect for everyday luxury.
                </p>
                <span className="inline-block mt-4 text-[#D63E8F] text-sm font-semibold group-hover:translate-x-1 transition-transform">
                  Shop Glueless →
                </span>
              </div>
            </div>
          </Link>

          {/* Banner 2 — HD Lace */}
          <Link href="/collections/hd-lace-wigs" className="group relative overflow-hidden rounded-3xl aspect-[16/9] bg-neutral-800">
            <Image
              src="/images/honey-blonde-hd-lace-frontal-wig.jpg"
              alt="HD lace wigs collection"
              fill
              className="object-cover opacity-60 group-hover:opacity-70 group-hover:scale-105 transition-all duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
            <div className="absolute inset-0 flex items-center p-8 lg:p-10">
              <div>
                <span className="bg-white text-[#1C0A2E] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                  HD Lace
                </span>
                <h3 className="text-white font-bold text-2xl lg:text-3xl mt-3 leading-tight">
                  Invisible Lace.<br />Undetectable Beauty.
                </h3>
                <p className="text-white/70 text-sm mt-2 max-w-xs">
                  HD lace that blends with every skin tone for a natural scalp illusion.
                </p>
                <span className="inline-block mt-4 text-white text-sm font-semibold group-hover:translate-x-1 transition-transform">
                  Shop HD Lace →
                </span>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
