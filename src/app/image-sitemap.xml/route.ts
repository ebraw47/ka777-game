import { buildImageSitemapXml, xmlResponse } from "@/lib/sitemaps";

/** Google Image sitemap for logos, OG cover, and guide screenshots */
export function GET() {
  return xmlResponse(buildImageSitemapXml());
}
