import Link from "next/link";
import Image from "next/image";
import { categoryTiles } from "@/mock/navigation";

export function CategoryGrid() {
  return (
    <section className="py-16 lg:py-24 bg-[#FDF0F7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <p className="text-[#D63E8F] text-xs uppercase tracking-[0.2em] font-semibold mb-3">Browse the Collection</p>
          <h2 className="font-bold text-3xl lg:text-4xl text-[#1C0A2E]">Shop By Style</h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {categoryTiles.map((tile) => (
            <Link
              key={tile.label}
              href={tile.href}
              className="group relative overflow-hidden rounded-2xl aspect-[3/4] bg-neutral-200"
            >
              <Image
                src={tile.image}
                alt={tile.label}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <p className="text-white font-bold text-sm text-center">{tile.label}</p>
                <p className="text-white/70 text-[10px] text-center mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                  Shop Now →
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
