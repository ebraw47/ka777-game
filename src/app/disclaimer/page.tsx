import type { Metadata } from "next";
import GuideHero from "@/components/GuideHero";
import { OG_IMAGE } from "@/lib/images";
import { SITE_DOMAIN, SITE_NAME, absoluteUrl } from "@/lib/site";

const path = "/disclaimer";
const title = "Disclaimer — KA777 Game Guide (18+ Risk Notice)";
const description =
  "Legal disclaimer for ka777app.com.pk: 18+ only, gambling risk, no guaranteed wins, not the KA777 operator, Pakistan users must check local law.";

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

export default function DisclaimerPage() {
  return (
    <>
      <GuideHero
        title="Disclaimer"
        description="18+ real-money risk notice for the KA777 informational guide."
        showDownload={false}
      />
      <article className="prose-guide mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
        <h2>Adults 18+ only</h2>
        <p>
          Content on {SITE_DOMAIN} discusses a real-money style casino application.
          You must be at least <strong>18 years old</strong> (or older if your local
          law requires). Do not use KA777 if you are underage.
        </p>
        <h2>No guaranteed wins or income</h2>
        <p>
          Nothing on this site promises profits, salaries, “sure tips,” or guaranteed
          bonus cash. Invite ranges such as Rs 500–10,000 and banners like “up to
          8888” are marketing creatives with conditions.
        </p>
        <h2>Not the operator</h2>
        <p>
          {SITE_NAME} guide pages are independent. We do not accept player deposits,
          process withdrawals, or control lobby odds, KYC, or promo approvals.
        </p>
        <h2>Legal compliance is your responsibility</h2>
        <p>
          Online gaming and payment rules in Pakistan can be restrictive and may
          change. You are responsible for determining whether accessing KA777 is
          lawful for you. When in doubt, do not deposit.
        </p>
        <h2>Financial risk</h2>
        <p>
          You can lose money. Set deposit limits, take breaks, and seek help if
          gambling stops being entertainment. Prefer small test deposits and
          withdrawals; generate a fresh QR every deposit.
        </p>
        <h2>Accuracy</h2>
        <p>
          UI labels, percentages (+7%), limits and provider lists change. We aim for
          careful guides, but the live app always overrides this website.
        </p>
      </article>
    </>
  );
}
