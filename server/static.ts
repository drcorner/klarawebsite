import express, { type Express } from "express";
import fs from "fs";
import path from "path";

const NOT_FOUND = "/404";

// Serves the built site. script/prerender.ts writes one finished HTML file per
// page; an address without one gets a real 404.
export function serveStatic(app: Express, distDir = __dirname) {
  const pagesDir = path.resolve(distDir, "pages");
  const manifest = path.join(pagesDir, "pages.json");
  if (!fs.existsSync(manifest)) {
    throw new Error(`Could not find the built pages: ${manifest}, make sure to build the client first`);
  }
  const files: Record<string, string> = JSON.parse(fs.readFileSync(manifest, "utf-8"));
  const pages = new Map(
    Object.entries(files).map(([page, file]) => [page, fs.readFileSync(path.join(pagesDir, file), "utf-8")]),
  );

  app.use(
    express.static(path.resolve(distDir, "public"), {
      index: false,
      redirect: false,
      setHeaders(res, file) {
        // Names in /assets change whenever the contents do.
        if (path.basename(path.dirname(file)) === "assets") {
          res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
        }
      },
    }),
  );

  app.use("/api", (_req, res) => {
    res.status(404).json({ error: "Not found" });
  });

  app.use((req, res) => {
    // Each page has one address: lowercase, with no trailing slash or index.html.
    const page = req.path.toLowerCase().replace(/\/index\.html$/, "/").replace(/\/+$/, "") || "/";
    const found = page !== NOT_FOUND && pages.has(page);
    if (found && page !== req.path && (req.method === "GET" || req.method === "HEAD")) {
      const query = req.originalUrl.indexOf("?");
      return res.redirect(301, page + (query < 0 ? "" : req.originalUrl.slice(query)));
    }
    res
      .status(found ? 200 : 404)
      .set("Cache-Control", "no-cache")
      .type("html")
      .send(pages.get(found ? page : NOT_FOUND));
  });
}
