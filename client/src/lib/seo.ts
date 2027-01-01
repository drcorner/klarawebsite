// What search engines, AI assistants and link previews are told about each page.
// The build writes these into the finished HTML (script/prerender.ts), and the
// browser keeps them current as a visitor moves between pages (hooks/use-seo.ts).

export const SITE_URL = "https://klaraproject.org";
export const SITE_NAME = "Klara Project";

export const ORGANIZATION_SUMMARY =
  "The Klara Project is a Christian nonprofit that helps churches respond to artificial intelligence. It is building curriculum for pastors, guides for parents, and programs for the next generation of Christian leaders.";

const SHARE_IMAGE = {
  url: `${SITE_URL}/klara-share.jpg`,
  width: 1200,
  height: 630,
  alt: "AI is here. Help the church respond. Women of different ages talk and laugh together.",
};

export interface PageSeo {
  path: string;
  title: string;
  description: string;
  // Private or after-the-fact pages stay out of search results.
  noindex?: boolean;
  // Set for newsletter issues only.
  article?: { headline: string; date: string };
}

export const sitePages: PageSeo[] = [
  {
    path: "/",
    title: "Klara Project | Christian Clarity for the AI Age",
    description:
      "AI is here. The Klara Project is building curriculum for pastors, guides for parents, and programs for young leaders, so the church can respond.",
  },
  {
    path: "/about",
    title: "About the Klara Project | A Christian Nonprofit on AI",
    description:
      "Why the Klara Project starts with ordinary congregations, what Christians bring to artificial intelligence, and our mission, approach and statement of faith.",
  },
  {
    path: "/clarity",
    title: "Clarity | AI news for concerned Christians | Klara Project",
    description:
      "A free monthly letter on artificial intelligence for Christians: the month's AI news for churches, a link to every source and one tip you can use.",
  },
  {
    path: "/get-involved",
    title: "Get Involved | Bring Klara to Your Church | Klara Project",
    description:
      "Host a workshop, speaker or pilot program on AI at your church, volunteer your expertise, or share your experience with the Klara Project.",
  },
  {
    path: "/next-generation",
    title: "Investing in the Next Generation | Klara Project",
    description:
      "How AI is shaping Generation Z and Generation Alpha, what the church can offer them, and how the Klara Project plans to develop young Christian leaders.",
  },
  {
    path: "/donate",
    title: "Donate | Klara Project",
    description:
      "Give once or monthly to help churches respond to AI. Klara Project, Inc. is a 501(c)(3) tax-exempt organization.",
  },
  {
    path: "/privacy-policy",
    title: "Privacy Policy | Klara Project",
    description: "How the Klara Project collects, uses and protects your information.",
  },
  {
    path: "/terms-of-service",
    title: "Terms of Service | Klara Project",
    description: "The terms for using the Klara Project website and making donations.",
  },
  {
    path: "/manage-donation",
    title: "Manage Your Giving | Klara Project",
    description: "View your giving history and update your recurring donations.",
    noindex: true,
  },
  {
    path: "/donate/thank-you",
    title: "Thank You | Klara Project",
    description: "Thank you for your gift to the Klara Project.",
    noindex: true,
  },
];

export const notFoundSeo: PageSeo = {
  path: "/404",
  title: "Page not found | Klara Project",
  description: "We can't find that page.",
  noindex: true,
};

export function issueSeo(issue: {
  slug: string;
  date: string;
  subject: string;
  preview: string;
}): PageSeo {
  return {
    path: `/clarity/${issue.slug}`,
    title: `${issue.subject} | Clarity | Klara Project`,
    description: issue.preview,
    article: { headline: issue.subject, date: issue.date },
  };
}

export const pageUrl = (path: string) => `${SITE_URL}${path}`;

const ORGANIZATION_ID = `${SITE_URL}/#organization`;

// Facts already stated on the site, in the schema.org form search engines read.
const organization = {
  "@type": "NGO",
  "@id": ORGANIZATION_ID,
  name: SITE_NAME,
  alternateName: "The Klara Project",
  legalName: "Klara Project, Inc.",
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/klara-icon.png`,
  image: SHARE_IMAGE.url,
  slogan: "Christian Clarity for the AI Age",
  description: ORGANIZATION_SUMMARY,
  email: "info@klaraproject.org",
  taxID: "41-2660092",
  nonprofitStatus: "https://schema.org/Nonprofit501c3",
  address: {
    "@type": "PostalAddress",
    streetAddress: "3300 Monroe Ave, Suite 323",
    addressLocality: "Rochester",
    addressRegion: "NY",
    postalCode: "14618",
    addressCountry: "US",
  },
  founder: {
    "@type": "Person",
    name: "Anthony R. Pisani",
    honorificSuffix: "Ph.D.",
    jobTitle: "Founder",
    description: "Clinical psychologist and founder of SafeSide Prevention.",
  },
};

export function structuredData(page: PageSeo) {
  const url = pageUrl(page.path);
  const graph: object[] = [organization];
  if (page.path === "/") {
    graph.push({
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: SITE_NAME,
      url: `${SITE_URL}/`,
      publisher: { "@id": ORGANIZATION_ID },
    });
  }
  if (page.article) {
    graph.push({
      "@type": "Article",
      headline: page.article.headline,
      description: page.description,
      datePublished: page.article.date,
      image: SHARE_IMAGE.url,
      url,
      mainEntityOfPage: url,
      author: { "@id": ORGANIZATION_ID },
      publisher: { "@id": ORGANIZATION_ID },
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}

const escapeHtml = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function headHtml(page: PageSeo) {
  const meta = (attribute: "name" | "property", key: string, content: string) =>
    `<meta ${attribute}="${key}" content="${escapeHtml(content)}" />`;
  const url = pageUrl(page.path);

  return [
    `<title>${escapeHtml(page.title)}</title>`,
    meta("name", "description", page.description),
    // A page kept out of search has no address worth recommending.
    page.noindex ? meta("name", "robots", "noindex") : `<link rel="canonical" href="${url}" />`,
    meta("property", "og:title", page.title),
    meta("property", "og:description", page.description),
    meta("property", "og:type", page.article ? "article" : "website"),
    meta("property", "og:url", url),
    meta("property", "og:site_name", SITE_NAME),
    meta("property", "og:image", SHARE_IMAGE.url),
    meta("property", "og:image:width", String(SHARE_IMAGE.width)),
    meta("property", "og:image:height", String(SHARE_IMAGE.height)),
    meta("property", "og:image:alt", SHARE_IMAGE.alt),
    ...(page.article ? [meta("property", "article:published_time", page.article.date)] : []),
    meta("name", "twitter:card", "summary_large_image"),
    ...(page.noindex
      ? []
      : [
          `<script type="application/ld+json">${JSON.stringify(structuredData(page)).replace(/</g, "\\u003c")}</script>`,
        ]),
  ].join("\n    ");
}

export function sitemapXml(pages: PageSeo[]) {
  const urls = pages
    .filter((page) => !page.noindex)
    .map((page) => {
      const changed = page.article ? `<lastmod>${page.article.date}</lastmod>` : "";
      return `  <url><loc>${escapeHtml(pageUrl(page.path))}</loc>${changed}</url>`;
    });
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join("\n")}
</urlset>
`;
}

export function llmsTxt(pages: PageSeo[]) {
  const line = (page: PageSeo) =>
    `- [${page.article?.headline ?? page.title.split(" | ")[0]}](${pageUrl(page.path)}): ${page.description}`;
  const listed = pages.filter((page) => !page.noindex);

  return `# Klara Project

> ${ORGANIZATION_SUMMARY}

Klara Project, Inc. is a 501(c)(3) organization in Rochester, New York, founded by Anthony R. Pisani, Ph.D. Its curriculum, guides and student programs are in development. Its monthly newsletter, Clarity, is available now.

## Pages

${listed.filter((page) => !page.article).map(line).join("\n")}

## Clarity newsletter issues

${listed.filter((page) => page.article).map(line).join("\n")}

## White paper

The Klara Project white paper (second edition, January 2027) is available on request at ${pageUrl("/about")}.

## Contact

info@klaraproject.org
`;
}
