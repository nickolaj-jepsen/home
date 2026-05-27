import { getCollection, type CollectionEntry } from "astro:content";

export type Project = CollectionEntry<"projects">;
export type FeaturedProject = Project & {
  data: Extract<Project["data"], { tier: "featured" }>;
};
export type MiniProject = Project & {
  data: Extract<Project["data"], { tier: "mini" }>;
};

export const isFeatured = (p: Project): p is FeaturedProject =>
  p.data.tier === "featured";
export const isMini = (p: Project): p is MiniProject =>
  p.data.tier === "mini";

const isVisible = ({ data }: Project) => !data.draft || import.meta.env.DEV;

const byPublishedDesc = (a: Project, b: Project) =>
  b.data.publishedAt.getTime() - a.data.publishedAt.getTime();

const byFeaturedOrder = (a: FeaturedProject, b: FeaturedProject) => {
  const ao = a.data.order ?? Infinity;
  const bo = b.data.order ?? Infinity;
  if (ao !== bo) return ao - bo;
  return byPublishedDesc(a, b);
};

export async function getAllProjects(): Promise<Project[]> {
  const projects = await getCollection("projects", isVisible);
  return projects.sort(byPublishedDesc);
}

export async function getFeaturedProjects(): Promise<FeaturedProject[]> {
  const projects = await getAllProjects();
  return projects.filter(isFeatured).sort(byFeaturedOrder);
}

export async function getMiniProjects(): Promise<MiniProject[]> {
  const projects = await getAllProjects();
  return projects.filter(isMini);
}

export async function getPinnedProjects(): Promise<Project[]> {
  const projects = await getAllProjects();
  return projects.filter((p) => p.data.pinned);
}
