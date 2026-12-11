import type { Metadata } from "next";
import GuideHero from "@/components/GuideHero";
import { OG_IMAGE } from "@/lib/images";
import { SITE_DOMAIN, SUPPORT_EMAIL, absoluteUrl } from "@/lib/site";

const path = "/dmca";
const title = "DMCA / Copyright — KA777 Guide Site";
const description =
  "DMCA-style copyright notice process for ka777app.com.pk. Report alleged infringement to our editorial email with required details.";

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

export default function DmcaPage() {
  return (
    <>
      <GuideHero
        title="DMCA & copyright"
        description="How to send a copyright notice about content on this guide site."
        showDownload={false}
      />
      <article className="prose-guide mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
        <p>
          {SITE_DOMAIN} respects intellectual property. App screenshots are used to
          illustrate independent how-to guides. Brand names belong to their
          respective owners.
        </p>
        <h2>Send a notice</h2>
        <p>
          Email <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> with:
        </p>
        <ul>
          <li>Your contact name, address and email</li>
          <li>Description of the copyrighted work</li>
          <li>Exact URL(s) on {SITE_DOMAIN} you believe infringe</li>
          <li>A statement of good-faith belief that use is not authorised</li>
          <li>
            A statement under penalty of perjury that the information is accurate and
            you are authorised to act
          </li>
          <li>Physical or electronic signature</li>
        </ul>
        <p>
          We will review complete notices and may remove or revise material where
          appropriate. This page is informational and not legal advice.
        </p>
      </article>
    </>
  );
}
