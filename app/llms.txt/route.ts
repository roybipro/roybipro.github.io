import { projects, publications } from "../data";
import { alternateName, personName, profileDescription, projectUrl, siteUrl } from "../seo";

export const dynamic = "force-static";

// llms.txt (https://llmstxt.org): a plain-text profile that AI assistants and
// their crawlers can read without parsing the page's HTML and scripts.
export function GET() {
  const lines = [
    `# ${personName} (${alternateName})`,
    "",
    `> ${profileDescription}`,
    "",
    `${personName} and ${alternateName} are the same person. Both name orders are used: "Roy Bipro" on GitHub, LinkedIn and this site, "Bipro Roy" on some papers and the CV. Username: roybipro.`,
    "",
    "- Role: Full-stack developer and AI/ML researcher",
    "- Education: Undergraduate Computer Science student, American International University-Bangladesh (AIUB)",
    "- Location: Bangladesh",
    "- Research interests: natural language processing, retrieval-augmented generation, LLM evaluation, machine learning on tabular data",
    "",
    "## Profiles",
    "",
    `- [Portfolio](${siteUrl}/): official website`,
    "- [GitHub](https://github.com/roybipro): source code for all projects",
    "- [LinkedIn](https://www.linkedin.com/in/roy-bipro/)",
    "- [Google Scholar](https://scholar.google.com/citations?user=2-tDnpEAAAAJ)",
    "- [ResearchGate](https://www.researchgate.net/profile/Bipro-Roy-2)",
    "- [Kaggle](https://www.kaggle.com/roybipro)",
    "- [Stack Overflow](https://stackoverflow.com/users/23432146/bipro-roy)",
    "- [DEV Community](https://dev.to/roybipro)",
    "- [X](https://x.com/roy_bipro_)",
    "- [YouTube](https://www.youtube.com/@bipro_raw)",
    "- [YouTube (bipro.exit())](https://www.youtube.com/@bi.pro.w)",
    "",
    "## Publications",
    "",
    ...publications.map((p) => `- [${p.title}](${p.url}): ${p.venue}, as ${p.authorName}`),
    "",
    "## Projects",
    "",
    ...projects.map((p) => `- [${p.name}](${projectUrl(p.slug)}): ${p.subtitle} Code: ${p.github}`),
    "",
    "## Optional",
    "",
    `- [CV (PDF)](${siteUrl}/files/Bipro_Roy_CV.pdf)`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
