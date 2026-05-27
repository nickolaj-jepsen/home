import rss from "@astrojs/rss";
import { getCollection } from "astro:content";
import type { APIContext } from "astro";

export async function GET(context: APIContext) {
  const posts = await getCollection(
    "blog",
    ({ data }) => !data.draft || import.meta.env.DEV,
  );

  return rss({
    title: "A fireproof website",
    description: "A fireproof website",
    site: context.site!,
    items: posts.map((post) => ({
      title: post.data.title,
      link: `/blog/${post.id}/`,
      pubDate: new Date(post.id.split("/")[0]),
    })),
  });
}
