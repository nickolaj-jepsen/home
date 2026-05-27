import { getCollection, type CollectionEntry } from "astro:content";

export type BlogPost = CollectionEntry<"blog">;

export async function getAllPosts(): Promise<BlogPost[]> {
  const posts = await getCollection(
    "blog",
    ({ data }) => !data.draft || import.meta.env.DEV,
  );
  return posts.sort((a, b) => (a.id < b.id ? 1 : a.id > b.id ? -1 : 0));
}

export function getPostDate(post: BlogPost): Date {
  return new Date(post.id.split("/")[0]);
}
