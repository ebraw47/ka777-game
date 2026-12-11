import type { Metadata } from "next";
import GuideHero from "@/components/GuideHero";
import { OG_IMAGE } from "@/lib/images";
import { SITE_DOMAIN, SUPPORT_EMAIL, absoluteUrl } from "@/lib/site";

const path = "/privacy";
const title = "Privacy Policy — KA777 Guide Site";
const description =
  "Privacy policy for ka777app.com.pk: what limited data this KA777 guide site may process, cookies, and contact for privacy requests.";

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

export default function PrivacyPage() {
  return (
    <>
      <GuideHero
        title="Privacy policy"
        description="How this informational guide site handles limited visitor data."
        showDownload={false}
      />
      <article className="prose-guide mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
        <p>
          This Privacy Policy applies to the website {SITE_DOMAIN}. We publish
          informational guides about KA777 Game. We do not operate the KA777
          platform and we do not receive your JazzCash, EasyPaisa or USDT payments.
        </p>
        <h2>Information we may process</h2>
        <ul>
          <li>
            Standard server / CDN logs (IP, user agent, referring URL) for security
            and performance
          </li>
          <li>
            Optional analytics aggregates if a privacy-respecting analytics tool is
            enabled later
          </li>
          <li>
            Email contents you send to {SUPPORT_EMAIL}
          </li>
        </ul>
        <h2>What we do not collect by default</h2>
        <ul>
          <li>KA777 login passwords or withdrawal PINs</li>
          <li>Wallet OTPs or CNIC scans</li>
          <li>Payment card numbers on this site (we do not take deposits)</li>
        </ul>
        <h2>Cookies</h2>
        <p>
          Essential cookies may be set by the hosting platform (e.g. Vercel) for
          routing and security. We do not use invasive ad trackers on the core guide
          pages as shipped.
        </p>
        <h2>Outbound links</h2>
        <p>
          The primary download CTA leaves this site for the referral destination.
          Their privacy practices are separate — review them before installing or
          registering.
        </p>
        <h2>Contact</h2>
        <p>
          Privacy requests: <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
        </p>
        <p className="text-sm">Last updated: 12 December 2026.</p>
      </article>
    </>
  );
}
