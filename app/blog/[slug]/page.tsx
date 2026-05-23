import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { blogPosts } from "@/mock/navigation";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-neutral-400 hover:text-[#D63E8F] transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" />
          Back to Journal
        </Link>

        <div className="flex gap-2 mb-4">
          {post.tags.map((t) => (
            <span key={t} className="text-[10px] uppercase tracking-widest text-[#D63E8F] font-semibold">{t}</span>
          ))}
        </div>

        <h1 className="font-bold text-3xl sm:text-4xl text-[#1C0A2E] leading-tight mb-4">{post.title}</h1>
        <p className="text-neutral-500 text-base mb-6 leading-relaxed">{post.excerpt}</p>

        <div className="flex items-center gap-4 mb-8 pb-8 border-b border-neutral-100">
          <div className="w-10 h-10 rounded-full bg-[#D63E8F]/20 flex items-center justify-center text-[#D63E8F] font-bold text-sm">
            {post.author.charAt(0)}
          </div>
          <div>
            <p className="font-semibold text-sm text-[#1C0A2E]">{post.author}</p>
            <p className="text-xs text-neutral-400">{post.date} · {post.readTime}</p>
          </div>
        </div>

        <div className="relative aspect-[16/9] rounded-2xl overflow-hidden mb-10">
          <Image
            src={post.coverImage}
            alt={post.title}
            fill
            className="object-cover"
            priority
          />
        </div>

        <div className="prose prose-neutral max-w-none">
          <p className="text-neutral-700 leading-relaxed text-base mb-6">
            Welcome to another edition of the LuxeHair Journal. Today, {post.author} shares expert insights on {post.title.toLowerCase()}.
          </p>
          <p className="text-neutral-700 leading-relaxed text-base mb-6">
            {post.excerpt} In this guide, we&apos;ll walk you through everything you need to know — from the basics to pro-level tips our stylists use every day.
          </p>
          <h2 className="font-bold text-xl text-[#1C0A2E] mt-8 mb-4">Why This Matters for Nigerian Women</h2>
          <p className="text-neutral-700 leading-relaxed text-base mb-6">
            Nigeria&apos;s climate, lifestyle, and beauty culture are unique. Whether you&apos;re in Lagos heat, Abuja&apos;s dry season, or preparing for an owambe celebration, your wig needs to work for you. We&apos;ve tailored this guide specifically for our customers across Nigeria.
          </p>
          <h2 className="font-bold text-xl text-[#1C0A2E] mt-8 mb-4">Step-by-Step Guide</h2>
          <p className="text-neutral-700 leading-relaxed text-base mb-4">Here are our top recommendations based on years of experience and thousands of customer feedback:</p>
          <ul className="list-disc pl-6 space-y-2 text-neutral-700 text-base mb-6">
            <li>Always start with a clean, moisturised scalp for the best results</li>
            <li>Use a wig cap to protect your natural hair and create a smooth base</li>
            <li>Follow the specific care instructions that come with your wig</li>
            <li>Store your wig on a wig stand when not in use</li>
            <li>Deep condition your wig every 4–6 washes to maintain softness</li>
          </ul>
          <div className="bg-[#FDF0F7] rounded-2xl p-6 my-8 border-l-4 border-[#D63E8F]">
            <p className="text-neutral-700 italic text-base">
              &ldquo;The secret to long-lasting wigs is consistency in care. Treat your human hair wig the way you would treat your own hair — with love, moisture, and patience.&rdquo;
            </p>
            <p className="text-sm font-semibold text-[#D63E8F] mt-3">— LuxeHair Styling Team</p>
          </div>
          <p className="text-neutral-700 leading-relaxed text-base">
            Have questions about any of these tips? Chat with us on WhatsApp and our team will be happy to help you personally. We ship to all 36 states in Nigeria and our customer service is available Monday through Saturday.
          </p>
        </div>

        <div className="mt-12 pt-8 border-t border-neutral-100">
          <Link
            href="/collections/bestsellers"
            className="inline-block bg-[#D63E8F] text-white px-8 py-4 rounded-full font-bold text-sm hover:bg-[#B5317A] transition-colors"
          >
            Shop Our Bestselling Wigs
          </Link>
        </div>
      </div>
    </div>
  );
}
