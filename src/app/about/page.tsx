import type { Metadata } from "next";
import Link from "next/link";
import GuideHero from "@/components/GuideHero";
import { OG_IMAGE } from "@/lib/images";
import { SITE_DOMAIN, SITE_NAME, SITE_URL, SUPPORT_EMAIL, absoluteUrl } from "@/lib/site";

const path = "/about";
const title = "About KA777 Game Guide Site";
const description =
  "About the independent KA777 Game APK guide on ka777app.com.pk — Pakistan JazzCash/EasyPaisa walkthroughs. Not the casino operator. Adults 18+.";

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

export default function AboutPage() {
  return (
    <>
      <GuideHero
        title="About this KA777 guide"
        description="Independent informational site for KA777 Game downloads and Pakistan payment walkthroughs."
        showDownload={false}
      />
      <article className="prose-guide mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
        <p>
          <strong>{SITE_NAME}</strong> content on{" "}
          <strong>{SITE_DOMAIN}</strong> helps Pakistani adults understand how to
          download the KA777 APK, register with a +92 number, deposit via JazzCash /
          EasyPaisa or USDT, withdraw safely, and read promo screens without treating
          banners as guaranteed income.
        </p>
        <h2>What we are</h2>
        <ul>
          <li>An independent guide / review-style resource</li>
          <li>Focused on one brand only: KA777 / KA 777 / KA777 Game</li>
          <li>Published at {SITE_URL}</li>
        </ul>
        <h2>What we are not</h2>
        <ul>
          <li>Not the KA777 game operator or payment processor</li>
          <li>Not a multi-game APK directory</li>
          <li>Not a financial advisor or “sure win” tipster</li>
        </ul>
        <p>
          Screenshots and UI notes come from the live black–gold lobby (Hot / Mini
          Games / Slot / Cards, bottom nav Home / Promo / Invite / Deposit /
          Profile). Features and percentages can change — always confirm in-app.
        </p>
        <p>
          Questions:{" "}
          <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> or{" "}
          <Link href="/contact">Contact</Link>. Read our{" "}
          <Link href="/disclaimer">Disclaimer</Link> and{" "}
          <Link href="/privacy">Privacy</Link> pages too.
        </p>
      </article>
    </>
  );
}
