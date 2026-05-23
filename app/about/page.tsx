import Image from "next/image";
import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative h-64 sm:h-80 bg-[#1C0A2E] overflow-hidden">
        <Image
          src="/images/about-hero.jpg"
          alt="About LuxeHair Nigeria"
          fill
          className="object-cover opacity-50"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <p className="text-[#D63E8F] text-xs uppercase tracking-[0.2em] font-semibold mb-3">Our Story</p>
          <h1 className="text-white font-bold text-3xl sm:text-5xl">About LuxeHair</h1>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 gap-10 items-center mb-16">
          <div>
            <h2 className="font-bold text-2xl sm:text-3xl text-[#1C0A2E] mb-5">
              Luxury Hair, Nigerian Heart
            </h2>
            <p className="text-neutral-600 leading-relaxed mb-4">
              LuxeHair was born from a simple belief: every Nigerian woman deserves access to world-class human hair wigs without compromising on quality or breaking the bank.
            </p>
            <p className="text-neutral-600 leading-relaxed mb-4">
              Founded in Lagos in 2020, we started as a small team of hair enthusiasts who were frustrated with the lack of quality options in the Nigerian market. Today, we serve thousands of women across all 36 states.
            </p>
            <p className="text-neutral-600 leading-relaxed">
              Every wig we sell is hand-selected, quality-checked, and backed by our team who genuinely cares about your hair journey.
            </p>
          </div>
          <div className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-neutral-100">
            <Image
              src="/images/about-team.jpg"
              alt="LuxeHair team"
              fill
            className="object-cover"
            />
          </div>
        </div>

        {/* Values */}
        <div className="grid sm:grid-cols-3 gap-6 mb-16">
          {[
            { icon: "💎", title: "Uncompromising Quality", desc: "We only stock 100% unprocessed human hair, sourced from verified suppliers with strict quality standards." },
            { icon: "🇳🇬", title: "Built for Nigeria", desc: "From climate-appropriate textures to NGN pricing and nationwide delivery — we think Nigerian first." },
            { icon: "✨", title: "Real Customer Care", desc: "Our team is available on WhatsApp for personalised advice. We treat every customer like a VIP." },
          ].map((v) => (
            <div key={v.title} className="text-center p-8 bg-[#FDF0F7] rounded-2xl">
              <span className="text-4xl block mb-4">{v.icon}</span>
              <h3 className="font-bold text-lg text-[#1C0A2E] mb-3">{v.title}</h3>
              <p className="text-sm text-neutral-600 leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="bg-[#1C0A2E] rounded-3xl p-8 sm:p-12">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">
            {[
              { value: "5,000+", label: "Happy Customers" },
              { value: "36", label: "States Served" },
              { value: "4.9★", label: "Average Rating" },
              { value: "2020", label: "Founded in Lagos" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-black text-3xl text-[#D63E8F]">{stat.value}</p>
                <p className="text-neutral-400 text-sm mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-12">
          <Link
            href="/collections/bestsellers"
            className="inline-block bg-[#D63E8F] text-white px-10 py-4 rounded-full font-bold hover:bg-[#B5317A] transition-colors"
          >
            Shop Our Collection
          </Link>
        </div>
      </div>
    </div>
  );
}
