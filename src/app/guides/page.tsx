import Link from "next/link";
import type { Metadata } from "next";
import GuideHero from "@/components/GuideHero";
import { GUIDE_LINKS, absoluteUrl } from "@/lib/site";
import { OG_IMAGE } from "@/lib/images";

const path = "/guides";
const title = "KA777 Guides Hub — Download, Deposit, Withdraw & Bonuses";
const description =
  "All KA777 Game guides in one place: APK download, register, JazzCash/EasyPaisa deposit, withdraw, invite bonuses. Pakistan 18+ walkthroughs.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: absoluteUrl(path) },
  openGraph: {
    title,
    description,
    url: absoluteUrl(path),
    images: [{ url: absoluteUrl(OG_IMAGE.src), alt: OG_IMAGE.alt }],
  },
};

export default function GuidesPage() {
  return (
    <>
      <GuideHero
        title="KA777 guides hub"
        description="Clean URLs for every major walkthrough — install, account, money in, money out, and promos."
        showDownload
      />
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <ul className="space-y-4">
          {GUIDE_LINKS.map((g, i) => (
            <li key={g.href}>
              <Link
                href={g.href}
                className="block rounded-lg border border-ka-border bg-ka-surface/60 p-5 transition hover:border-ka-gold/50 hover:bg-ka-elevated"
              >
                <span className="text-xs font-medium tracking-widest text-ka-red-bright uppercase">
                  Guide {String(i + 1).padStart(2, "0")}
                </span>
                <span className="mt-1 block font-display text-xl text-ka-gold-bright">
                  {g.title}
                </span>
                <span className="mt-2 block text-sm text-ka-muted">
                  {g.description}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-10 text-sm text-ka-muted">
          Prefer education articles (wagering, games, glossary, safety)? Visit the{" "}
          <Link href="/blog" className="text-ka-gold hover:underline">
            KA777 blog
          </Link>
          . Legal notes:{" "}
          <Link href="/about" className="text-ka-gold hover:underline">
            About
          </Link>
          ,{" "}
          <Link href="/disclaimer" className="text-ka-gold hover:underline">
            Disclaimer
          </Link>{" "}
          and{" "}
          <Link href="/privacy" className="text-ka-gold hover:underline">
            Privacy
          </Link>
          .
        </p>
      </div>
    </>
  );
}
