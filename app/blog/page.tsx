import Link from "next/link";
import Image from "next/image";
import { blogPosts } from "@/mock/navigation";

export default function BlogPage() {
  const [featured, ...rest] = blogPosts;

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <p className="text-[#D63E8F] text-xs uppercase tracking-[0.2em] font-semibold mb-3">LuxeHair Journal</p>
          <h1 className="font-bold text-3xl sm:text-4xl text-[#1C0A2E]">Hair Tips & Tutorials</h1>
          <p className="text-neutral-500 mt-3 max-w-lg mx-auto">Expert advice on installing, caring for, and styling your wigs — from our team in Nigeria.</p>
        </div>

        {/* Featured post */}
        <Link href={`/blog/${featured.slug}`} className="group block mb-12">
          <div className="grid sm:grid-cols-2 gap-6 lg:gap-10 bg-[#FDF0F7] rounded-3xl overflow-hidden">
            <div className="relative aspect-video sm:aspect-auto sm:h-72 lg:h-80">
              <Image
                src={featured.coverImage}
                alt={featured.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="p-8 flex flex-col justify-center">
              <div className="flex gap-2 mb-3">
                {featured.tags.map((t) => (
                  <span key={t} className="text-[10px] uppercase tracking-widest text-[#D63E8F] font-semibold">{t}</span>
                ))}
              </div>
              <h2 className="font-bold text-2xl lg:text-3xl text-[#1C0A2E] group-hover:text-[#D63E8F] transition-colors leading-snug">
                {featured.title}
              </h2>
              <p className="text-neutral-600 mt-3 leading-relaxed">{featured.excerpt}</p>
              <div className="flex items-center gap-3 mt-5 text-xs text-neutral-400">
                <span>{featured.author}</span>
                <span>·</span>
                <span>{featured.date}</span>
                <span>·</span>
                <span>{featured.readTime}</span>
              </div>
            </div>
          </div>
        </Link>

        {/* Other posts */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {rest.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="group">
              <div className="relative overflow-hidden rounded-2xl aspect-[16/10] bg-neutral-100 mb-5">
                <Image
                  src={post.coverImage}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="flex gap-2 mb-2">
                {post.tags.slice(0, 2).map((t) => (
                  <span key={t} className="text-[10px] uppercase tracking-widest text-[#D63E8F] font-semibold">{t}</span>
                ))}
              </div>
              <h3 className="font-bold text-lg text-[#1C0A2E] group-hover:text-[#D63E8F] transition-colors leading-snug">{post.title}</h3>
              <p className="text-sm text-neutral-500 mt-2 line-clamp-2">{post.excerpt}</p>
              <div className="flex items-center gap-3 mt-3 text-xs text-neutral-400">
                <span>{post.author}</span>
                <span>·</span>
                <span>{post.date}</span>
                <span>·</span>
                <span>{post.readTime}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
