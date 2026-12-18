import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteShell from "@/components/layout/SiteShell";
import BlogVideoGallery from "@/components/ui/BlogVideoGallery";
import { compileMdxContent, getAllPosts, getPostBySlug } from "@/lib/content/news";
import { resolvePostVideoEmbeds } from "@/lib/video-embed";

function formatDate(dateString) {
  return new Intl.DateTimeFormat("en", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(dateString));
}

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return { title: "Article Not Found | Rahman Plastic Surgery" };
  }

  return {
    title: `${post.title} | Rahman Plastic Surgery`,
    description: post.description,
  };
}

export default async function BlogArticlePage({ params }) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) notFound();

  const Content = await compileMdxContent(post.content);
  const videoEmbeds = resolvePostVideoEmbeds(post);

  return (
    <SiteShell className="min-h-screen bg-brand-white">
      <article className="pb-14 pt-8 sm:pb-16 sm:pt-10 lg:pb-20 lg:pt-12">
        <header className="mx-auto max-w-3xl px-5 sm:px-8 lg:px-12">
          <Link
            className="text-sm font-bold uppercase tracking-[0.14em] text-brand-primary-hover transition-colors hover:text-brand-ink"
            href="/news"
          >
            Back to Blogs
          </Link>

          <div className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm text-brand-body">
            <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
            <span aria-hidden="true" className="text-brand-line">
              ·
            </span>
            <span>{post.readingMinutes} min read</span>
            <span aria-hidden="true" className="text-brand-line">
              ·
            </span>
            <span className="font-bold uppercase tracking-[0.12em] text-brand-primary-hover">{post.category}</span>
          </div>

          <h1 className="mt-4 max-w-[22ch] font-instrument text-[2.25rem] font-semibold leading-[1.05] tracking-[-0.04em] text-brand-ink sm:mt-5 sm:text-5xl">
            {post.title}
          </h1>

          <p className="mt-4 max-w-2xl text-base leading-7 text-brand-body sm:text-[1.0625rem] sm:leading-8">
            {post.description}
          </p>

          {post.tags.length > 0 ? (
            <ul className="mt-4 flex flex-wrap gap-2" aria-label="Article tags">
              {post.tags.map((tag) => (
                <li
                  key={tag}
                  className="border border-brand-line bg-brand-paper px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-brand-primary-hover"
                >
                  {tag}
                </li>
              ))}
            </ul>
          ) : null}

          {!post.isFinalized ? (
            <p className="mt-4 rounded-[2px] border border-brand-line bg-brand-paper px-3.5 py-2.5 text-sm leading-6 text-brand-body">
              Provisional article. Final copy requires client approval before publication.
            </p>
          ) : null}

          {post.image ? (
            <figure className="mt-6 overflow-hidden rounded-[2px] border border-brand-line bg-brand-paper sm:mt-8">
              <div className="relative aspect-[16/10]">
                <Image
                  src={post.image}
                  alt={post.imageAlt || ""}
                  fill
                  priority
                  sizes="(min-width: 768px) 48rem, 100vw"
                  className="object-cover"
                />
              </div>
            </figure>
          ) : null}
        </header>

        {videoEmbeds.length > 0 ? <BlogVideoGallery videos={videoEmbeds} /> : null}

        <div className="mx-auto mt-8 max-w-3xl px-5 sm:mt-10 sm:px-8 lg:px-12">
          <div className="prose-clinic">
            <Content />
          </div>
        </div>
      </article>
    </SiteShell>
  );
}
