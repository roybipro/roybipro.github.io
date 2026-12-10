import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "../../components/JsonLd";
import SavedTheme from "../../components/SavedTheme";
import { projects } from "../../data";
import { alternateName, personName, projectJsonLd, projectUrl, siteUrl } from "../../seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};
  const title = `${project.name} by ${personName} (${alternateName})`;
  const image = `${siteUrl}/images/my-photo.jpg`;
  return {
    title,
    description: project.description,
    alternates: { canonical: projectUrl(slug) },
    openGraph: { title, description: project.description, type: "article", url: projectUrl(slug), images: [image] },
    twitter: { card: "summary", title, description: project.description, images: [image] },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <main className="project-page">
      <SavedTheme />
      <JsonLd data={projectJsonLd(project)} />
      <nav aria-label="Breadcrumb"><Link href="/">{personName}</Link> / <Link href="/#projects">Projects</Link></nav>
      <h1>{project.name}</h1>
      <p className="project-page-subtitle">{project.subtitle}</p>
      <p>Built by <Link href="/">{personName}</Link> (also known as {alternateName}){project.status && ` · ${project.status}`}</p>
      <p>{project.description}</p>
      <h2>What it includes</h2>
      <ul>{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
      <h2>Tech stack</h2>
      <p>{project.stack.join(" · ")}</p>
      <div className="project-page-links">
        {project.demo && <a className="btn" href={project.demo}>Open {project.name}</a>}
        <a className="btn btn-outline" href={project.github}>View source on GitHub</a>
      </div>
    </main>
  );
}
