import { test } from "node:test";
import assert from "node:assert/strict";
import { headHtml, issueSeo, llmsTxt, notFoundSeo, sitemapXml, sitePages } from "../client/src/lib/seo";

const issue = issueSeo({ slug: "may-2027", date: "2027-05-01", subject: 'AI & "truth" </script>', preview: "A <b>preview</b>." });
const pages = [...sitePages, issue];

test("every page has its own title, description and address", () => {
  for (const key of ["path", "title", "description"] as const) {
    assert.equal(new Set(pages.map((page) => page[key])).size, pages.length, key);
  }
  for (const { path, description } of sitePages) {
    assert.ok(description.length <= 165, `${path} description will be cut off in search results`);
  }
});

test("the page head names its own address, or asks to stay out of search", () => {
  const about = headHtml(sitePages.find(({ path }) => path === "/about")!);
  assert.match(about, /<link rel="canonical" href="https:\/\/klaraproject\.org\/about" \/>/);
  assert.doesNotMatch(about, /noindex/);
  const missing = headHtml(notFoundSeo);
  assert.match(missing, /noindex/);
  assert.doesNotMatch(missing, /canonical|ld\+json/);
});

test("text in the head is escaped and the structured data still parses", () => {
  const head = headHtml(issue);
  assert.match(head, /AI &amp; &quot;truth&quot; &lt;\/script&gt;/);
  const json = head.match(/<script type="application\/ld\+json">(.*?)<\/script>/)![1];
  const article = JSON.parse(json)["@graph"].find((item: any) => item["@type"] === "Article");
  assert.equal(article.headline, 'AI & "truth" </script>');
  assert.equal(article.datePublished, "2027-05-01");
});

test("the site map and llms.txt list public pages only", () => {
  for (const text of [sitemapXml(pages), llmsTxt(pages)]) {
    assert.ok(text.includes("https://klaraproject.org/clarity/may-2027"));
    assert.ok(!text.includes("manage-donation") && !text.includes("thank-you"));
  }
});
