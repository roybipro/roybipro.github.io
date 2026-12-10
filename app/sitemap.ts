import type { MetadataRoute } from "next";
import { projects } from "./data";
import { projectUrl, siteUrl } from "./seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: `${siteUrl}/` }, ...projects.map((project) => ({ url: projectUrl(project.slug) }))];
}
