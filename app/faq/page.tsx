"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "Are all your wigs made from 100% human hair?",
    a: "Yes! Every wig on LuxeHair is made from 100% unprocessed human hair. We source directly from trusted suppliers to ensure quality and authenticity. No synthetic blends, no compromise.",
  },
  {
    q: "How long does delivery take in Nigeria?",
    a: "Lagos and Abuja: 1–2 business days. Other states: 3–5 business days. We use reputable courier services and provide tracking numbers for all orders. Pay on delivery is available in Lagos and Abuja.",
  },
  {
    q: "Do you offer free delivery?",
    a: "Yes! Orders above ₦50,000 qualify for free delivery across Nigeria. Orders below ₦50,000 incur a flat ₦5,000 delivery fee.",
  },
  {
    q: "Can I return or exchange my wig?",
    a: "Yes, we offer a 7-day return policy for items in their original condition. The wig must be unworn, unwashed, and in its original packaging. Contact us on WhatsApp within 7 days of receiving your order.",
  },
  {
    q: "How do I install a glueless wig?",
    a: "Glueless wigs are designed for simple wear-and-go installation. Just put on a wig cap, place the wig on your head, secure with the adjustable straps and combs, and style as desired. No glue needed! We also have tutorial videos on our YouTube channel.",
  },
  {
    q: "How long will my wig last?",
    a: "With proper care, our wigs typically last 1–2 years of regular wear. Proper care includes washing with sulfate-free products, regular deep conditioning, air drying, and storing on a wig stand. Avoid excessive heat styling to maximise lifespan.",
  },
  {
    q: "What's the difference between HD lace and regular lace?",
    a: "HD (High Definition) lace is thinner and more transparent than regular lace, making it virtually invisible on the scalp. It blends seamlessly with all skin tones without needing lace tinting. Regular lace may require some customisation to match your skin tone.",
  },
  {
    q: "Can I colour or bleach my LuxeHair wig?",
    a: "Since our wigs are made from 100% human hair, they can be coloured, bleached, and heat-styled just like your natural hair. However, we recommend having this done by a professional to avoid damage. Bleaching and dyeing may affect your return eligibility.",
  },
  {
    q: "Do you offer wholesale pricing?",
    a: "Yes! We offer wholesale pricing for wig vendors, hair salons, and bulk buyers. Minimum order quantities apply. Contact us via email at wholesale@luxehair.ng for our wholesale catalogue and pricing.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept debit/credit cards (Mastercard, Visa), bank transfers, USSD, and Pay on Delivery (Lagos and Abuja only). All online payments are processed securely through Paystack.",
  },
];

export default function FaqPage() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <p className="text-[#D63E8F] text-xs uppercase tracking-[0.2em] font-semibold mb-3">Help Centre</p>
          <h1 className="font-bold text-3xl sm:text-4xl text-[#1C0A2E]">Frequently Asked Questions</h1>
          <p className="text-neutral-500 mt-3">Everything you need to know about LuxeHair Nigeria</p>
        </div>

        <div className="space-y-2">
          {faqs.map((faq, i) => (
            <div key={i} className="border border-neutral-100 rounded-2xl overflow-hidden">
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="flex items-center justify-between w-full px-6 py-5 text-left"
              >
                <span className="font-semibold text-sm sm:text-base text-[#1C0A2E] pr-4">{faq.q}</span>
                <ChevronDown className={`w-5 h-5 text-[#D63E8F] flex-shrink-0 transition-transform ${open === i ? "rotate-180" : ""}`} />
              </button>
              {open === i && (
                <div className="px-6 pb-5 text-sm text-neutral-600 leading-relaxed border-t border-neutral-50">
                  <p className="pt-4">{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 bg-[#1C0A2E] rounded-2xl p-8 text-center">
          <h3 className="font-bold text-white text-xl mb-2">Still have questions?</h3>
          <p className="text-neutral-400 text-sm mb-5">Our team is available Monday–Saturday, 9am–8pm (WAT)</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href="https://wa.me/2348000000000" className="bg-[#D63E8F] text-white px-6 py-3 rounded-full font-semibold text-sm hover:bg-[#B5317A] transition-colors">
              Chat on WhatsApp
            </a>
            <a href="mailto:hello@luxehair.ng" className="border border-white/20 text-white px-6 py-3 rounded-full font-semibold text-sm hover:border-[#D63E8F] hover:text-[#D63E8F] transition-colors">
              Email Us
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
