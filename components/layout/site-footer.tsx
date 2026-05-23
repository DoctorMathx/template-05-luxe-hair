import Link from "next/link";
import { footerLinks } from "@/mock/navigation";

export function SiteFooter() {
  return (
    <footer className="text-neutral-400" style={{background: "linear-gradient(180deg, #1C0A2E 0%, #2D1050 100%)"}}>
      {/* Trust bar */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: "🚚", title: "Free Delivery", sub: "On orders above ₦50,000" },
              { icon: "💎", title: "100% Human Hair", sub: "Unprocessed virgin hair" },
              { icon: "🔄", title: "Easy Returns", sub: "7-day hassle-free returns" },
              { icon: "📦", title: "Pay on Delivery", sub: "Available in Lagos & Abuja" },
            ].map((item) => (
              <div key={item.title} className="flex items-start gap-3">
                <span className="text-2xl">{item.icon}</span>
                <div>
                  <p className="text-white font-semibold text-sm">{item.title}</p>
                  <p className="text-neutral-500 text-xs mt-0.5">{item.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block font-bold text-2xl text-white mb-4">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D63E8F] to-[#C084FC]">LUXE</span>HAIR
            </Link>
            <p className="text-sm leading-relaxed text-neutral-500 max-w-xs">
              Nigeria's premium destination for 100% human hair wigs. We believe every woman deserves to feel extraordinary — effortlessly and affordably.
            </p>
            <div className="flex gap-4 mt-6">
              <a
                href="#"
                className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center hover:bg-[#D63E8F] hover:border-[#D63E8F] hover:text-white transition-all text-neutral-400"
                aria-label="Instagram"
              >
                <span className="text-sm font-bold">IG</span>
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center hover:bg-[#D63E8F] hover:border-[#D63E8F] hover:text-white transition-all text-neutral-400"
                aria-label="YouTube Channel"
              >
                <span className="text-sm font-bold">YT</span>
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center hover:bg-[#D63E8F] hover:border-[#D63E8F] hover:text-white transition-all text-neutral-400"
                aria-label="Facebook"
              >
                <span className="text-sm font-bold">FB</span>
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-5">Shop</h4>
            <ul className="space-y-3">
              {footerLinks.shop.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm hover:text-[#D63E8F] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-5">Help</h4>
            <ul className="space-y-3">
              {footerLinks.help.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm hover:text-[#D63E8F] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-5">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm hover:text-[#D63E8F] transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <h4 className="text-white font-semibold text-sm uppercase tracking-widest mb-3">Contact</h4>
              <p className="text-sm">
                <a href="https://wa.me/2348000000000" className="hover:text-[#D63E8F] transition-colors">
                  WhatsApp: +234 800 000 0000
                </a>
              </p>
              <p className="text-sm mt-1">
                <a href="mailto:hello@luxehair.ng" className="hover:text-[#D63E8F] transition-colors">
                  hello@luxehair.ng
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-neutral-600">
            © {new Date().getFullYear()} LuxeHair Nigeria. All rights reserved. A Finstore Template.
          </p>
          <div className="flex gap-5 text-xs">
            <Link href="/privacy" className="hover:text-[#D63E8F] transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-[#D63E8F] transition-colors">Terms of Use</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
