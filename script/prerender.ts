import { build as viteBuild } from "vite";
import { existsSync } from "fs";
import { mkdir, readFile, rm, writeFile } from "fs/promises";
import path from "path";
import { pathToFileURL } from "url";

const PUBLIC_DIR = path.resolve("dist/public");
const PAGES_DIR = path.resolve("dist/pages");
const RENDERER_DIR = path.resolve("dist/renderer");

// Draws every page to finished HTML, so search engines, AI assistants and link
// previews get the full text without running JavaScript. server/static.ts sends
// these files. Any problem stops the build rather than publishing a blank page.
export async function prerender() {
  await viteBuild({
    logLevel: "warn",
    build: { ssr: "src/entry-server.tsx", outDir: RENDERER_DIR, emptyOutDir: true, copyPublicDir: false },
    ssr: { noExternal: true },
  });
  const site: typeof import("../client/src/entry-server") = await import(
    pathToFileURL(path.join(RENDERER_DIR, "entry-server.js")).href
  );

  const templateFile = path.join(PUBLIC_DIR, "index.html");
  const template = await readFile(templateFile, "utf-8");
  const headBlock = /<!--seo-->[\s\S]*<!--\/seo-->/;
  const emptyRoot = '<div id="root"></div>';
  if (!headBlock.test(template) || !template.includes(emptyRoot)) {
    throw new Error("client/index.html is missing the seo block or the empty root");
  }

  const files: Record<string, string> = {};
  await mkdir(PAGES_DIR, { recursive: true });
  for (const page of [...site.allPages, site.notFoundSeo]) {
    const body = site.render(page.path);
    if (!body.includes("<h1")) throw new Error(`${page.path} rendered without a heading`);

    const html = template
      .replace(headBlock, () => site.headHtml(page))
      .replace(emptyRoot, () => `<div id="root">${body}</div>`);
    for (const [asset] of html.matchAll(/\/assets\/[\w.-]+/g)) {
      if (!existsSync(path.join(PUBLIC_DIR, asset))) throw new Error(`${page.path} needs missing ${asset}`);
    }

    const file = `${page.path.slice(1).replace(/\//g, "--") || "home"}.html`;
    await writeFile(path.join(PAGES_DIR, file), html);
    files[page.path] = file;
  }
  await writeFile(path.join(PAGES_DIR, "pages.json"), JSON.stringify(files, null, 2));

  await writeFile(path.join(PUBLIC_DIR, "sitemap.xml"), site.sitemapXml(site.allPages));
  await writeFile(path.join(PUBLIC_DIR, "llms.txt"), site.llmsTxt(site.allPages));

  // The empty template must never be served in place of a finished page.
  await rm(templateFile);
  await rm(RENDERER_DIR, { recursive: true });
  console.log(`wrote ${Object.keys(files).length} pages`);
}
