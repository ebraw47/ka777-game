import { buildSitemapIndexXml, xmlResponse } from "@/lib/sitemaps";

/** Alias some crawlers probe instead of /sitemap-index.xml */
export function GET() {
  return xmlResponse(buildSitemapIndexXml());
}
