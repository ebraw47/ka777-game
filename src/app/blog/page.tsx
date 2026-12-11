import Link from "next/link";
import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import GuideHero from "@/components/GuideHero";
import JsonLd from "@/components/JsonLd";
import { getAllPosts } from "@/content/blog-posts";
import { pageMetadata } from "@/lib/seo";
import { SITE_NAME, absoluteUrl } from "@/lib/site";

const path = "/blog";
const title = "KA777 Blog — Bonuses, Games, Payments & Safety Guides";
const description =
  "Indexable KA777 blog for Pakistan: wagering explainers, Aviator & slots guides, JazzCash vs USDT, casino glossary and responsible gaming. Adults 18+.";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path,
  keywords: [
    "KA777 blog",
    "KA777 wagering",
    "KA777 Aviator guide",
    "JazzCash EasyPaisa casino",
  ],
});

const categories = [
  "Bonuses",
  "Games",
  "Payments",
  "Comparisons",
  "Glossary",
  "Safety",
] as const;

export default function BlogIndexPage() {
  const posts = getAllPosts();

  const itemList = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: title,
    description,
    url: absoluteUrl(path),
    isPartOf: { "@type": "WebSite", name: SITE_NAME, url: absoluteUrl("/") },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: posts.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: absoluteUrl(`/blog/${p.slug}`),
        name: p.title,
      })),
    },
  };

  return (
    <>
      <JsonLd data={itemList} />
      <Breadcrumbs currentPath={path} items={[{ name: "Blog" }]} />
      <GuideHero
        title="KA777 blog & education hub"
        description="Plain-language posts on bonuses, games, JazzCash/EasyPaisa/USDT banking, glossaries and safer play — written so Google can index each URL."
        showDownload
      />
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <p className="text-ka-muted leading-relaxed">
          Every article below is a unique, crawlable page with canonical URL,
          Open Graph tags and internal links into our how-to guides. Topics match
          what players search before depositing: wagering, RTP, payment rails and
          responsible limits. No guaranteed income — adults 18+ only.
        </p>

        <div className="mt-8 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <a
              key={cat}
              href={`#cat-${cat.toLowerCase()}`}
              className="rounded-md border border-ka-border px-3 py-1 text-xs text-ka-gold hover:border-ka-gold"
            >
              {cat}
            </a>
          ))}
        </div>

        {categories.map((cat) => {
          const group = posts.filter((p) => p.category === cat);
          if (!group.length) return null;
          return (
            <section
              key={cat}
              id={`cat-${cat.toLowerCase()}`}
              className="mt-12 scroll-mt-24"
            >
              <h2 className="font-display text-2xl text-ka-gold-bright">{cat}</h2>
              <ul className="mt-4 space-y-3">
                {group.map((post) => (
                  <li key={post.slug}>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="block rounded-lg border border-ka-border bg-ka-surface/50 p-4 transition hover:border-ka-gold/50 hover:bg-ka-elevated"
                    >
                      <span className="font-display text-lg text-ka-cream">
                        {post.title}
                      </span>
                      <span className="mt-1 block text-sm text-ka-muted">
                        {post.description}
                      </span>
                      <span className="mt-2 block text-xs text-ka-gold">
                        {post.date} · Read article →
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </>
  );
}
