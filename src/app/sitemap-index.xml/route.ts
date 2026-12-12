import { buildSitemapIndexXml, xmlResponse } from "@/lib/sitemaps";

/** SEO tools often request /sitemap-index.xml */
export function GET() {
  return xmlResponse(buildSitemapIndexXml());
}
