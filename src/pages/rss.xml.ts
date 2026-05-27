import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { getAllPosts, getPostDate } from "../lib/blog";

export async function GET(context: APIContext) {
  const posts = await getAllPosts();

  return rss({
    title: "A fireproof website",
    description: "A fireproof website",
    site: context.site!,
    items: posts.map((post) => ({
      title: post.data.title,
      link: `/blog/${post.id}/`,
      pubDate: getPostDate(post),
    })),
  });
}
