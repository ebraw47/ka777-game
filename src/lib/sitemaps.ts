import { HOME_SHOTS, LOGO, OG_IMAGE, SCREENSHOTS, type Shot } from "@/lib/images";
import { LAST_MODIFIED, SITE_URL, absoluteUrl } from "@/lib/site";

export const SITEMAP_LASTMOD = new Date(LAST_MODIFIED).toISOString();

const XML_HEADERS = {
  "Content-Type": "application/xml; charset=utf-8",
  "Cache-Control": "public, max-age=3600, s-maxage=3600",
} as const;

export function xmlResponse(body: string) {
  return new Response(body, { headers: XML_HEADERS });
}

export function escapeXml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

type ImageEntry = { loc: string; title: string; caption?: string };

function shotEntry(shot: Shot): ImageEntry {
  return {
    loc: absoluteUrl(shot.src),
    title: shot.alt,
    caption: shot.caption,
  };
}

/** Pages with the images that appear on them (for Google Image sitemap). */
export const IMAGE_SITEMAP_PAGES: { path: string; images: ImageEntry[] }[] = [
  {
    path: "/",
    images: [
      {
        loc: absoluteUrl(LOGO.src),
        title: LOGO.alt,
        caption: "KA777 Game crest logo",
      },
      {
        loc: absoluteUrl(OG_IMAGE.src),
        title: OG_IMAGE.alt,
        caption: "KA777 Open Graph cover",
      },
      ...HOME_SHOTS.map(shotEntry),
    ],
  },
  {
    path: "/download",
    images: [
      SCREENSHOTS.lobby,
      SCREENSHOTS.menu,
      SCREENSHOTS.register,
      SCREENSHOTS.nightMode,
    ].map(shotEntry),
  },
  {
    path: "/register",
    images: [
      SCREENSHOTS.register,
      SCREENSHOTS.login,
      SCREENSHOTS.registerSuccess,
      SCREENSHOTS.lobby,
      SCREENSHOTS.menu,
      SCREENSHOTS.support,
    ].map(shotEntry),
  },
  {
    path: "/deposit",
    images: [
      SCREENSHOTS.depositNotice,
      SCREENSHOTS.depositOnline,
      SCREENSHOTS.cryptoUsdt,
      SCREENSHOTS.firstDeposit,
      SCREENSHOTS.depositPromos,
      SCREENSHOTS.cryptoVip,
      SCREENSHOTS.cryptoErc20,
      SCREENSHOTS.support,
    ].map(shotEntry),
  },
  {
    path: "/withdraw",
    images: [
      SCREENSHOTS.withdrawPassword,
      SCREENSHOTS.receiving,
      SCREENSHOTS.withdraw,
      SCREENSHOTS.security,
      SCREENSHOTS.support,
      SCREENSHOTS.lobby,
    ].map(shotEntry),
  },
  {
    path: "/bonuses",
    images: [
      SCREENSHOTS.firstDeposit,
      SCREENSHOTS.luckyDraw,
      SCREENSHOTS.dailyMission,
      SCREENSHOTS.bonusSpin,
      SCREENSHOTS.depositPromos,
      SCREENSHOTS.registerSuccess,
    ].map(shotEntry),
  },
];

export function buildSitemapIndexXml() {
  const children = [
    `${SITE_URL}/sitemap.xml`,
    `${SITE_URL}/image-sitemap.xml`,
  ];

  const entries = children
    .map(
      (loc) => `  <sitemap>
    <loc>${escapeXml(loc)}</loc>
    <lastmod>${SITEMAP_LASTMOD}</lastmod>
  </sitemap>`,
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</sitemapindex>`;
}

export function buildImageSitemapXml() {
  const urls = IMAGE_SITEMAP_PAGES.map((page) => {
    const images = page.images
      .map((img) => {
        const caption = img.caption
          ? `\n      <image:caption>${escapeXml(img.caption)}</image:caption>`
          : "";
        return `    <image:image>
      <image:loc>${escapeXml(img.loc)}</image:loc>
      <image:title>${escapeXml(img.title)}</image:title>${caption}
    </image:image>`;
      })
      .join("\n");

    return `  <url>
    <loc>${escapeXml(absoluteUrl(page.path))}</loc>
${images}
  </url>`;
  }).join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls}
</urlset>`;
}
