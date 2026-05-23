export default function LengthGuidePage() {
  const lengths = [
    { inches: "8–10", type: "Short Bob", description: "Sits above the chin to the chin", style: "Ultra sleek and minimal" },
    { inches: "12–14", type: "Bob / Short", description: "Chin to collarbone length", style: "Chic and manageable" },
    { inches: "16–18", type: "Mid-Length", description: "Shoulder to upper chest", style: "Versatile everyday wear" },
    { inches: "20–22", type: "Long", description: "Mid-chest to lower chest", style: "Glamorous and feminine" },
    { inches: "24–26", type: "Extra Long", description: "Below the chest to waist", style: "Dramatic and statement-making" },
    { inches: "28–30+", type: "Super Long", description: "Waist length and beyond", style: "Bold and unforgettable" },
  ];

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <p className="text-[#D63E8F] text-xs uppercase tracking-[0.2em] font-semibold mb-3">Sizing Guide</p>
          <h1 className="font-bold text-3xl sm:text-4xl text-[#1C0A2E]">Wig Length Guide</h1>
          <p className="text-neutral-500 mt-3 max-w-lg mx-auto text-sm sm:text-base">
            Not sure which length to choose? This guide shows you exactly how each length looks on a typical adult frame.
          </p>
        </div>

        <div className="bg-[#FDF0F7] rounded-2xl p-6 mb-10">
          <p className="text-sm text-neutral-600">
            <strong>How we measure:</strong> Wig lengths are measured from the crown of the head to the tips of the hair when the hair is pulled straight. Wavy and curly styles appear shorter due to shrinkage — typically 2–4 inches shorter than the stated length.
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-neutral-100">
          <table className="w-full text-sm">
            <thead className="bg-[#1C0A2E] text-white">
              <tr>
                <th className="text-left px-5 py-4 font-semibold">Length</th>
                <th className="text-left px-5 py-4 font-semibold">Category</th>
                <th className="text-left px-5 py-4 font-semibold hidden sm:table-cell">Position on Body</th>
                <th className="text-left px-5 py-4 font-semibold hidden lg:table-cell">Best For</th>
              </tr>
            </thead>
            <tbody>
              {lengths.map((l, i) => (
                <tr key={l.inches} className={i % 2 === 0 ? "bg-white" : "bg-[#FDF0F7]"}>
                  <td className="px-5 py-4 font-bold text-[#D63E8F]">{l.inches}&quot;</td>
                  <td className="px-5 py-4 font-semibold text-[#1C0A2E]">{l.type}</td>
                  <td className="px-5 py-4 text-neutral-600 hidden sm:table-cell">{l.description}</td>
                  <td className="px-5 py-4 text-neutral-500 hidden lg:table-cell">{l.style}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-10 grid sm:grid-cols-2 gap-6">
          <div className="bg-[#FDF0F7] rounded-2xl p-6">
            <h3 className="font-bold text-lg text-[#1C0A2E] mb-3">Tips for Choosing Length</h3>
            <ul className="space-y-2 text-sm text-neutral-600">
              <li>• Shorter wigs require less maintenance — great for beginners</li>
              <li>• Curly/wavy textures have 15–20% shrinkage — size up</li>
              <li>• Longer wigs show more texture and movement</li>
              <li>• For Aso-ebi events, 18–22 inches is the most popular</li>
              <li>• Bone straight looks best at 16 inches and above</li>
            </ul>
          </div>
          <div className="bg-[#1C0A2E] rounded-2xl p-6 text-white">
            <h3 className="font-bold text-lg mb-3">Still unsure?</h3>
            <p className="text-neutral-400 text-sm mb-4">Chat with our styling team on WhatsApp. We help thousands of Nigerian women choose their perfect wig every month.</p>
            <a
              href="https://wa.me/2348000000000"
              className="inline-block bg-[#D63E8F] text-white px-6 py-3 rounded-full font-semibold text-sm hover:bg-[#B5317A] transition-colors"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
