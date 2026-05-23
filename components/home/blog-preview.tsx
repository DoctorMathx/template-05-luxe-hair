import Link from "next/link";
import Image from "next/image";
import { blogPosts } from "@/mock/navigation";

export function BlogPreview() {
  const posts = blogPosts.slice(0, 3);

  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-10">
          <div>
            <p className="text-[#D63E8F] text-xs uppercase tracking-[0.2em] font-semibold mb-2">Hair Education</p>
            <h2 className="font-bold text-3xl lg:text-4xl text-[#1C0A2E]">Tips & Tutorials</h2>
          </div>
          <Link
            href="/blog"
            className="hidden sm:inline-flex text-sm font-medium text-neutral-600 hover:text-[#D63E8F] transition-colors border-b border-transparent hover:border-[#D63E8F]"
          >
            All Posts →
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {posts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="group">
              <div className="relative overflow-hidden rounded-2xl aspect-[16/10] bg-neutral-100 mb-5">
                <Image
                  src={post.coverImage}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div>
                <div className="flex gap-2 mb-2">
                  {post.tags.slice(0, 2).map((tag) => (
                    <span key={tag} className="text-[10px] uppercase tracking-widest text-[#D63E8F] font-semibold">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="font-bold text-lg text-[#1C0A2E] group-hover:text-[#D63E8F] transition-colors leading-snug">
                  {post.title}
                </h3>
                <p className="text-sm text-neutral-500 mt-2 line-clamp-2">{post.excerpt}</p>
                <div className="flex items-center gap-3 mt-3 text-xs text-neutral-400">
                  <span>{post.author}</span>
                  <span>·</span>
                  <span>{post.date}</span>
                  <span>·</span>
                  <span>{post.readTime}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
