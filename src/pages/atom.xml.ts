import type { APIRoute } from "astro";
import { getCollection } from "astro:content";
import { Feed } from "feed";

const SITE_URL = "https://fireproof.website";

export const GET: APIRoute = async () => {
  const posts = (
    await getCollection(
      "blog",
      ({ data }) => !data.draft || import.meta.env.DEV,
    )
  ).sort((a, b) => (a.id < b.id ? 1 : a.id > b.id ? -1 : 0));

  const feed = new Feed({
    title: "A fireproof website",
    link: SITE_URL,
    description: "A fireproof website",
    feedLinks: { atom: `${SITE_URL}/atom.xml` },
    id: SITE_URL,
    copyright: "All rights reserved 2023, Nickolaj Jepsen",
  });

  for (const post of posts) {
    const date = post.id.split("/")[0];
    feed.addItem({
      title: post.data.title,
      link: `${SITE_URL}/blog/${post.id}`,
      date: new Date(date),
      author: [
        {
          name: "Nickolaj Jepsen",
          email: "nickolaj@fireproof.website",
          link: SITE_URL,
        },
      ],
    });
  }

  feed.addContributor({
    name: "Nickolaj Jepsen",
    email: "nickolaj@fireproof.website",
    link: SITE_URL,
  });

  return new Response(feed.atom1(), {
    headers: { "Content-Type": "text/xml" },
  });
};
