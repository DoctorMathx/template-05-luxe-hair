import { notFound } from "next/navigation";
import Image from "next/image";
import { getCollectionBySlug, collections } from "@/mock/collections";
import { getProductsByCollection } from "@/mock/products";
import { CollectionClient } from "./collection-client";

export function generateStaticParams() {
  return collections.map((c) => ({ slug: c.slug }));
}

export default async function CollectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const collection = getCollectionBySlug(slug);
  if (!collection) notFound();

  const products = getProductsByCollection(slug);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <div className="relative h-56 sm:h-72 lg:h-80 bg-[#1C0A2E] overflow-hidden">
        <Image
          src={collection.heroImage}
          alt={collection.name}
          fill
          className="object-cover opacity-60"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/20" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <p className="text-[#D63E8F] text-xs uppercase tracking-[0.25em] font-semibold mb-3">Collection</p>
          <h1 className="text-white font-bold text-3xl sm:text-4xl lg:text-5xl">{collection.name}</h1>
          <p className="text-white/70 text-sm sm:text-base mt-3 max-w-lg">{collection.description}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <CollectionClient products={products} collectionName={collection.name} />
      </div>
    </div>
  );
}
