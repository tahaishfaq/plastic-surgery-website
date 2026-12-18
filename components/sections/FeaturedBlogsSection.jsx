import Link from "next/link";
import BlogGridCard from "@/components/ui/BlogGridCard";

export default function FeaturedBlogsSection({ posts = [] }) {
  if (!posts.length) return null;

  return (
    <section
      id="featured-blogs"
      aria-labelledby="featured-blogs-heading"
      className="scroll-mt-24 border-y border-brand-line bg-brand-white py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between sm:gap-12">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-brand-primary-hover">Top blogs</p>
            <h2
              id="featured-blogs-heading"
              className="mt-5 font-instrument text-4xl font-semibold leading-[1.02] tracking-[-0.04em] text-brand-ink sm:text-5xl lg:text-[3.25rem]"
            >
              Guidance for better-informed decisions
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-brand-body sm:text-lg">
              Practical consultation, treatment, and recovery guidance from Rahman Plastic Surgery.
            </p>
          </div>

          <Link
            href="/news"
            className="inline-flex min-h-11 shrink-0 items-center self-start rounded-[2px] border border-brand-primary px-5 py-3 text-sm font-bold uppercase tracking-[0.12em] text-brand-ink transition-[color,border-color,transform] duration-150 ease-out hover:border-brand-primary-hover hover:text-brand-primary-hover active:scale-[0.96] focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-brand-primary motion-reduce:active:scale-100 sm:self-auto"
          >
            View all blogs
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-16 lg:gap-6 xl:grid-cols-4">
          {posts.map((post) => (
            <BlogGridCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}
