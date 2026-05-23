export default function ShippingPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <p className="text-[#D63E8F] text-xs uppercase tracking-[0.2em] font-semibold mb-3">Delivery Info</p>
          <h1 className="font-bold text-3xl sm:text-4xl text-[#1C0A2E]">Shipping & Delivery</h1>
        </div>

        <div className="space-y-8">
          {[
            {
              title: "Delivery Timeframes",
              content: [
                ["Lagos & Abuja", "1–2 business days", "text-emerald-600"],
                ["Other State Capitals", "2–3 business days", "text-blue-600"],
                ["Other Cities/Towns", "3–5 business days", "text-neutral-700"],
                ["Remote Areas", "5–7 business days", "text-neutral-700"],
              ],
              note: "Processing time: 24–48 hours. Orders placed before 2pm WAT are typically dispatched same day.",
            },
          ].map((section) => (
            <div key={section.title} className="bg-[#FDF0F7] rounded-2xl p-6">
              <h2 className="font-bold text-xl text-[#1C0A2E] mb-5">{section.title}</h2>
              <div className="space-y-3">
                {section.content.map(([label, time, color]) => (
                  <div key={label} className="flex justify-between items-center py-3 border-b border-neutral-100 last:border-0">
                    <span className="text-sm font-medium text-neutral-700">{label}</span>
                    <span className={`text-sm font-bold ${color}`}>{time}</span>
                  </div>
                ))}
              </div>
              <p className="text-xs text-neutral-500 mt-4">{section.note}</p>
            </div>
          ))}

          <div className="bg-[#FDF0F7] rounded-2xl p-6">
            <h2 className="font-bold text-xl text-[#1C0A2E] mb-5">Shipping Rates</h2>
            <div className="space-y-3">
              <div className="flex justify-between items-center py-3 border-b border-neutral-100">
                <span className="text-sm font-medium text-neutral-700">Orders above ₦50,000</span>
                <span className="text-sm font-bold text-emerald-600">FREE</span>
              </div>
              <div className="flex justify-between items-center py-3 border-b border-neutral-100">
                <span className="text-sm font-medium text-neutral-700">Orders below ₦50,000</span>
                <span className="text-sm font-bold text-neutral-700">₦5,000</span>
              </div>
              <div className="flex justify-between items-center py-3">
                <span className="text-sm font-medium text-neutral-700">Pay on Delivery (Lagos & Abuja)</span>
                <span className="text-sm font-bold text-neutral-700">Available</span>
              </div>
            </div>
          </div>

          <div className="bg-[#FDF0F7] rounded-2xl p-6">
            <h2 className="font-bold text-xl text-[#1C0A2E] mb-4">Returns & Exchanges</h2>
            <p className="text-sm text-neutral-600 leading-relaxed mb-4">
              We want you to love your wig. If you&apos;re not completely satisfied, we offer a 7-day return policy for unworn, unwashed items in their original packaging.
            </p>
            <ul className="space-y-2 text-sm text-neutral-600">
              <li>✓ Items must be returned within 7 days of delivery</li>
              <li>✓ Wig must be in original, unworn condition</li>
              <li>✓ Original packaging must be intact</li>
              <li>✓ Contact us on WhatsApp to initiate a return</li>
              <li>✗ Worn or washed wigs cannot be returned</li>
              <li>✗ Sale items are final sale</li>
            </ul>
          </div>

          <div className="bg-[#1C0A2E] rounded-2xl p-6 text-white">
            <h2 className="font-bold text-xl mb-3">Track Your Order</h2>
            <p className="text-neutral-400 text-sm mb-5">Once your order is dispatched, you&apos;ll receive a tracking number via WhatsApp and email. You can track your package in real-time through our courier partner&apos;s website.</p>
            <a href="https://wa.me/2348000000000" className="inline-block bg-[#D63E8F] text-white px-6 py-3 rounded-full font-semibold text-sm hover:bg-[#B5317A] transition-colors">
              Track via WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
