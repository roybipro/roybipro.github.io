import type { MetadataRoute } from "next";
import { projects } from "./data";
import { projectUrl, siteUrl } from "./seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  // The site is rebuilt on every push, so the build date is when its pages last changed.
  const lastModified = new Date();
  return [
    { url: `${siteUrl}/`, lastModified },
    ...projects.map((project) => ({ url: projectUrl(project.slug), lastModified })),
  ];
}
