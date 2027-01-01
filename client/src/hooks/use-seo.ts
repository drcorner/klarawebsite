import { useEffect } from "react";
import { useLocation } from "wouter";
import { issues } from "@/content/clarity";
import { issueSeo, notFoundSeo, pageUrl, sitePages, type PageSeo } from "@/lib/seo";

export const allPages: PageSeo[] = [...sitePages, ...issues.map(issueSeo)];

function setTag(selector: string, create: () => HTMLElement, attribute: string, value?: string) {
  const existing = document.head.querySelector<HTMLElement>(selector);
  if (value === undefined) {
    existing?.remove();
    return;
  }
  const tag = existing ?? document.head.appendChild(create());
  tag.setAttribute(attribute, value);
}

function setMeta(attribute: "name" | "property", key: string, content?: string) {
  const create = () => {
    const tag = document.createElement("meta");
    tag.setAttribute(attribute, key);
    return tag;
  };
  setTag(`meta[${attribute}="${key}"]`, create, "content", content);
}

// Keeps the title, description and address right as a visitor changes pages.
export function useSeo() {
  const [location] = useLocation();

  useEffect(() => {
    const page = allPages.find(({ path }) => path === location) ?? notFoundSeo;
    const canonical = () => {
      const tag = document.createElement("link");
      tag.setAttribute("rel", "canonical");
      return tag;
    };
    document.title = page.title;
    setMeta("name", "description", page.description);
    setMeta("name", "robots", page.noindex ? "noindex" : undefined);
    setMeta("property", "og:title", page.title);
    setMeta("property", "og:description", page.description);
    setMeta("property", "og:url", pageUrl(page.path));
    setTag('link[rel="canonical"]', canonical, "href", page.noindex ? undefined : pageUrl(page.path));
  }, [location]);
}
