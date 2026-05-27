import type { MarkdownHeading } from "astro";

export interface TocNode {
  id: string;
  value: string;
  children: { id: string; value: string }[];
}

export function buildToc(headings: MarkdownHeading[]): TocNode[] {
  if (headings.length === 0) return [];
  const minDepth = Math.min(...headings.map((h) => h.depth));
  const childDepth = minDepth + 1;
  const tree: TocNode[] = [];
  for (const h of headings) {
    if (h.depth === minDepth) {
      tree.push({ id: h.slug, value: h.text, children: [] });
    } else if (h.depth === childDepth && tree.length > 0) {
      tree[tree.length - 1].children.push({ id: h.slug, value: h.text });
    }
  }
  return tree;
}
