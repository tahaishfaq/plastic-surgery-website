import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import { compile, run } from "@mdx-js/mdx";
import * as runtime from "react/jsx-runtime";
import { featuredHomepageBlogSlugs } from "@/data/news";

const NEWS_CONTENT_DIR = path.join(process.cwd(), "content/news");

function estimateReadingMinutes(content) {
  const wordCount = content.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(wordCount / 220));
}

async function readMdxFile(slug) {
  const filePath = path.join(NEWS_CONTENT_DIR, `${slug}.mdx`);
  const source = await fs.readFile(filePath, "utf8");
  const { data, content } = matter(source);

  return {
    slug,
    title: data.title,
    description: data.description,
    publishedAt: data.publishedAt,
    author: data.author,
    category: data.category,
    tags: Array.isArray(data.tags) ? data.tags.filter(Boolean) : [],
    image: data.image,
    imageAlt: data.imageAlt,
    videoId: typeof data.videoId === "string" ? data.videoId.trim() : "",
    videoUrl: typeof data.videoUrl === "string" ? data.videoUrl.trim() : "",
    videoProvider: typeof data.videoProvider === "string" ? data.videoProvider.trim() : "",
    videoTitle: typeof data.videoTitle === "string" ? data.videoTitle.trim() : "",
    videos: Array.isArray(data.videos) ? data.videos : [],
    isFinalized: Boolean(data.isFinalized),
    readingMinutes: estimateReadingMinutes(content),
    content,
  };
}

export async function getAllPosts() {
  const entries = await fs.readdir(NEWS_CONTENT_DIR);
  const slugs = entries.filter((entry) => entry.endsWith(".mdx")).map((entry) => entry.replace(/\.mdx$/, ""));

  const posts = await Promise.all(slugs.map((slug) => readMdxFile(slug)));

  return posts
    .map(({ content, ...meta }) => meta)
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
}

export async function getFeaturedHomepagePosts() {
  const posts = await getAllPosts();
  const postsBySlug = new Map(posts.map((post) => [post.slug, post]));

  return featuredHomepageBlogSlugs
    .map((slug) => postsBySlug.get(slug))
    .filter(Boolean);
}

export async function getPostBySlug(slug) {
  try {
    return await readMdxFile(slug);
  } catch {
    return null;
  }
}

export async function compileMdxContent(source) {
  const compiled = await compile(source, { outputFormat: "function-body" });
  const { default: Content } = await run(compiled, { ...runtime });
  return Content;
}
