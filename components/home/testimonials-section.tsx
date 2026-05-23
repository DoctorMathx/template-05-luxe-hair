import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Adaeze O.",
    location: "Lagos",
    text: "I've been buying wigs for years and LuxeHair is hands down the best. The HD lace melts perfectly and the hair quality is unmatched. My body wave has lasted over a year with proper care.",
    rating: 5,
    wig: "Glueless Body Wave HD Lace 13×4",
  },
  {
    name: "Chiamaka B.",
    location: "Abuja",
    text: "Ordered the 613 blonde wig for my traditional wedding — absolutely gorgeous. I got so many compliments. Delivery to Abuja was fast and the packaging was premium. Will definitely reorder!",
    rating: 5,
    wig: "613 Full Blonde Body Wave Wig",
  },
  {
    name: "Toyin A.",
    location: "Port Harcourt",
    text: "The butterfly cut wig is everything! It came perfectly pre-styled and I literally put it on and walked out. Zero salon visit. This is the future of wigs in Nigeria.",
    rating: 5,
    wig: "Butterfly Haircut Layered Body Wave",
  },
  {
    name: "Ngozi E.",
    location: "Enugu",
    text: "I was nervous ordering online but LuxeHair exceeded every expectation. The kinky curly wig blends so naturally with my 4C edges. Customer service was also amazing when I had questions.",
    rating: 5,
    wig: "Kinky Curly 4C Edge Hairline Wig",
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-16 lg:py-24 bg-[#FDF0F7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-[#D63E8F] text-xs uppercase tracking-[0.2em] font-semibold mb-3">Real Reviews</p>
          <h2 className="font-bold text-3xl lg:text-4xl text-[#1C0A2E]">What Our Customers Say</h2>
          <div className="flex items-center justify-center gap-2 mt-4">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-[#D63E8F] text-[#D63E8F]" />
              ))}
            </div>
            <span className="text-neutral-600 text-sm font-medium">4.9/5 from 3,200+ reviews</span>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((t) => (
            <div key={t.name} className="bg-white rounded-2xl p-6 shadow-sm border border-neutral-100">
              <div className="flex gap-0.5 mb-3">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#D63E8F] text-[#D63E8F]" />
                ))}
              </div>
              <p className="text-sm text-neutral-700 leading-relaxed mb-4">&ldquo;{t.text}&rdquo;</p>
              <div className="border-t border-neutral-100 pt-4">
                <p className="font-semibold text-sm text-[#1C0A2E]">{t.name}</p>
                <p className="text-xs text-neutral-500">{t.location}</p>
                <p className="text-xs text-[#D63E8F] mt-1">{t.wig}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
