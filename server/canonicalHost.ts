import type { Request, Response, NextFunction } from "express";

const CANONICAL_HOST = "klaraproject.org";
const WWW_HOST = `www.${CANONICAL_HOST}`;

// Send visitors on www.klaraproject.org to klaraproject.org so the site has
// one address. GET and HEAD get a permanent 301; other methods get 308, which
// keeps the method and body (a form post or webhook still arrives intact).
export function redirectWwwToApex(req: Request, res: Response, next: NextFunction) {
  const host = (req.headers.host ?? "").split(":")[0].toLowerCase();
  if (host !== WWW_HOST) return next();

  const status = req.method === "GET" || req.method === "HEAD" ? 301 : 308;
  res.redirect(status, `https://${CANONICAL_HOST}${req.originalUrl}`);
}
