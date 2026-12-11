import type { Metadata } from "next";
import GuideHero from "@/components/GuideHero";
import { OG_IMAGE } from "@/lib/images";
import { SITE_DOMAIN, SUPPORT_EMAIL, absoluteUrl } from "@/lib/site";

const path = "/contact";
const title = "Contact KA777 Guide Site";
const description =
  "Contact the ka777app.com.pk editorial team for guide corrections, DMCA or partnership notes. We do not process deposits or withdrawals.";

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

export default function ContactPage() {
  return (
    <>
      <GuideHero
        title="Contact"
        description="Reach the guide editors — not in-app Customer Service for your KA777 balance."
        showDownload={false}
      />
      <article className="prose-guide mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
        <p>
          For corrections on {SITE_DOMAIN}, broken images, or legal notices, email{" "}
          <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
        </p>
        <h2>We can help with</h2>
        <ul>
          <li>Guide accuracy feedback</li>
          <li>DMCA / copyright notices (see <a href="/dmca">DMCA</a>)</li>
          <li>General questions about this website</li>
        </ul>
        <h2>We cannot help with</h2>
        <ul>
          <li>Deposit or withdrawal disputes inside KA777</li>
          <li>Password resets or OTP recovery</li>
          <li>Bonus claim decisions by the operator</li>
        </ul>
        <p>
          For account money issues, use Message Center inside the KA777 app after you{" "}
          <a href="/download">download</a> and log in. Never send passwords to this
          inbox.
        </p>
      </article>
    </>
  );
}
