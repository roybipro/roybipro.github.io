import { projects, publications, type PortfolioProject } from "./data";

export const siteUrl = "https://roybipro.github.io";
export const personName = "Roy Bipro";
export const alternateName = "Bipro Roy";

const personId = `${siteUrl}/#person`;
const websiteId = `${siteUrl}/#website`;

export const profileDescription =
  "Roy Bipro, also known as Bipro Roy, is a full-stack developer and AI/ML researcher from Bangladesh, studying Computer Science at AIUB. Creator of DaamKhoj, CareerLab and ScholarRAG.";

export const projectUrl = (slug: string) => `${siteUrl}/projects/${slug}`;

export const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: `${siteUrl}/`,
      name: personName,
      alternateName: [alternateName, "roybipro"],
      inLanguage: "en",
      publisher: { "@id": personId },
    },
    {
      "@type": "ProfilePage",
      "@id": `${siteUrl}/#profile`,
      url: `${siteUrl}/`,
      name: `${personName} (${alternateName})`,
      isPartOf: { "@id": websiteId },
      mainEntity: { "@id": personId },
    },
    {
      "@type": "Person",
      "@id": personId,
      name: personName,
      alternateName: [alternateName, "roybipro"],
      url: `${siteUrl}/`,
      image: `${siteUrl}/images/my-photo.jpg`,
      description: profileDescription,
      jobTitle: "Full-Stack Developer & AI/ML Researcher",
      homeLocation: { "@type": "Country", name: "Bangladesh" },
      affiliation: {
        "@type": "CollegeOrUniversity",
        name: "American International University-Bangladesh",
        alternateName: "AIUB",
        url: "https://www.aiub.edu/",
      },
      knowsAbout: [
        "Full-stack web development",
        "Machine learning",
        "Natural language processing",
        "Retrieval-augmented generation",
        "LLM evaluation",
      ],
      sameAs: [
        "https://github.com/roybipro",
        "https://scholar.google.com/citations?user=2-tDnpEAAAAJ",
        "https://www.researchgate.net/profile/Bipro-Roy-2",
        "https://www.linkedin.com/in/roy-bipro/",
        "https://dev.to/roybipro",
        "https://www.instagram.com/bipro.raw/",
        "https://x.com/roy_bipro_",
        "https://roybipro.blogspot.com/",
        "https://www.kaggle.com/roybipro",
        "https://stackoverflow.com/users/23432146/bipro-roy",
        "https://www.youtube.com/@bipro_raw",
        "https://www.youtube.com/@bi.pro.w",
      ],
    },
    ...publications.map((publication) => ({
      "@type": "ScholarlyArticle",
      headline: publication.title,
      url: publication.url,
      author: { "@type": "Person", "@id": personId, name: publication.authorName },
    })),
    ...projects.map((project) => ({
      "@type": "CreativeWork",
      name: project.name,
      url: projectUrl(project.slug),
      creator: { "@id": personId },
    })),
  ],
};

export const projectJsonLd = (project: PortfolioProject) => ({
  "@context": "https://schema.org",
  "@type": "SoftwareSourceCode",
  name: project.name,
  description: project.description,
  url: projectUrl(project.slug),
  codeRepository: project.github,
  keywords: project.tags.join(", "),
  ...(project.demo
    ? { targetProduct: { "@type": "WebApplication", name: project.name, url: project.demo } }
    : {}),
  author: {
    "@type": "Person",
    "@id": personId,
    name: personName,
    alternateName,
    url: `${siteUrl}/`,
  },
});
