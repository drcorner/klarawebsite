import { renderToString } from "react-dom/server";
import App from "./App";

// Used only by the build (script/prerender.ts), never sent to visitors.
export { allPages } from "./hooks/use-seo";
export { headHtml, llmsTxt, notFoundSeo, sitemapXml } from "./lib/seo";

export const render = (path: string) => renderToString(<App ssrPath={path} />);
