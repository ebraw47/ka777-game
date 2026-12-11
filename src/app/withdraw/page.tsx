import Image from "next/image";
import type { Metadata } from "next";
import AgeNotice from "@/components/AgeNotice";
import Breadcrumbs from "@/components/Breadcrumbs";
import DownloadButton from "@/components/DownloadButton";
import Faq from "@/components/Faq";
import GuideExtras from "@/components/GuideExtras";
import GuideHero from "@/components/GuideHero";
import JsonLd from "@/components/JsonLd";
import RelatedGuides from "@/components/RelatedGuides";
import ScreenshotStrip from "@/components/ScreenshotStrip";
import { WITHDRAW_EXTRA } from "@/content/guide-expansions";
import { SCREENSHOTS } from "@/lib/images";
import { pageMetadata, webPageSchema } from "@/lib/seo";

const path = "/withdraw";
const title =
  "KA777 Withdraw Guide — JazzCash / EasyPaisa & Withdrawal Password";
const description =
  "How to withdraw from KA777 to JazzCash or EasyPaisa: set 6-digit Withdrawal Password, add Receiving account, submit Normal withdrawal. Adults 18+.";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path,
  keywords: ["KA777 withdraw", "KA777 withdrawal password", "KA777 EasyPaisa withdraw"],
});

const faqs = [
  {
    question: "What is the KA777 Withdrawal Password?",
    answer:
      "A separate 6-digit PIN set in Security Center / Withdrawal Password. It is required to confirm cash-outs and should not match your login password.",
  },
  {
    question: "How do I add JazzCash or EasyPaisa for withdrawals?",
    answer:
      "Open Request withdrawal → Receiving account → Add on JazzCash or EasyPaisa. You can usually store up to 10 receiving accounts.",
  },
  {
    question: "What is Normal withdrawal?",
    answer:
      "The standard cash-out path to your saved receiving wallet. Some screens also show Withdraw to deposit framing with percentage tags — read terms before choosing.",
  },
  {
    question: "Why should I test with a small cash-out first?",
    answer:
      "A small test confirms the receiving account mapping and processing time before you move a larger balance. Keep references for Message Center if status stalls.",
  },
];

export default function WithdrawPage() {
  const howTo = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to withdraw from KA777 to JazzCash or EasyPaisa",
    description,
    step: [
      {
        "@type": "HowToStep",
        name: "Set Withdrawal Password",
        text: "Open Security Center and set a 6-digit Withdrawal Password.",
      },
      {
        "@type": "HowToStep",
        name: "Add receiving account",
        text: "Under Receiving account, Add JazzCash or EasyPaisa details.",
      },
      {
        "@type": "HowToStep",
        name: "Request Normal withdrawal",
        text: "Enter amount, confirm with the withdrawal password, and track status.",
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  return (
    <>
      <JsonLd data={[webPageSchema({ name: title, description, path }), howTo, faqSchema]} />
      <Breadcrumbs
        currentPath={path}
        items={[{ name: "Guides", href: "/guides" }, { name: "Withdraw" }]}
      />
      <GuideHero
        title="Withdraw to JazzCash or EasyPaisa"
        description="Set the 6-digit Withdrawal Password, add a receiving account, then submit a Normal withdrawal — start with a small test."
      />

      <article className="prose-guide mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
        <p>
          Cashing out of <strong>KA777</strong> is a three-part flow:{" "}
          <strong>Withdrawal Password</strong>, <strong>Receiving account</strong>,
          then <strong>Request withdrawal</strong>. Pakistani players typically add
          JazzCash or EasyPaisa wallets that match the name on the account. This
          guide follows the live black–gold screens.
        </p>
        <AgeNotice className="my-6 rounded-lg border border-ka-border bg-ka-surface/70 p-4" />

        <h2>1. Set Withdrawal Password (6 digits)</h2>
        <ol>
          <li>
            Open <strong>Security Center</strong> (also reachable from Profile /
            settings).
          </li>
          <li>
            Tap <strong>Withdrawal Password</strong>.
          </li>
          <li>
            Create a <strong>6-digit PIN</strong> you will remember but will not reuse
            as your login password or JazzCash PIN.
          </li>
          <li>Confirm and store it offline if needed — support will not “guess” it for you.</li>
        </ol>
        <p>
          Some builds also offer Google Authenticator under Security Center. Binding
          2FA is optional but useful on a phone that holds real balances.
        </p>

        <h2>2. Add a Receiving account</h2>
        <ol>
          <li>
            Go to <strong>Request withdrawal</strong> →{" "}
            <strong>Receiving account</strong>.
          </li>
          <li>
            Tap <strong>Add</strong> on <strong>JazzCash</strong> or{" "}
            <strong>EasyPaisa</strong>.
          </li>
          <li>
            Enter the wallet details exactly as your mobile wallet shows them.
          </li>
          <li>
            Save. Platforms often allow up to <strong>10</strong> receiving
            accounts — keep unused ones tidy.
          </li>
        </ol>
        <p>
          Name mismatches and wrong mobile numbers are the top reasons cash-outs
          bounce. Double-check before your first payout.
        </p>

        <h2>3. Request a Normal withdrawal</h2>
        <ol>
          <li>
            Return to <strong>Request withdrawal</strong>.
          </li>
          <li>
            Choose <strong>Normal withdrawal</strong> (or note any “Withdraw to
            deposit +%” framing if shown — that is a different product path).
          </li>
          <li>Select the receiving account you just added.</li>
          <li>Enter the amount → confirm with the Withdrawal Password.</li>
          <li>Track status; keep any reference ID for Message Center.</li>
        </ol>
        <p>
          Prefer a <strong>small test cash-out</strong> after your first{" "}
          <a href="/deposit">deposit</a> so you trust the pipeline before moving
          larger balances.
        </p>

        <div className="my-8 grid gap-4 sm:grid-cols-2">
          {[
            SCREENSHOTS.withdrawPassword,
            SCREENSHOTS.receiving,
            SCREENSHOTS.withdraw,
            SCREENSHOTS.security,
          ].map((shot) => (
            <figure key={shot.src}>
              <div className="overflow-hidden rounded-xl border border-ka-border">
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  width={720}
                  height={1280}
                  loading="lazy"
                  className="h-auto w-full"
                />
              </div>
              <figcaption className="mt-2 text-center text-xs text-ka-muted">
                {shot.caption}
              </figcaption>
            </figure>
          ))}
        </div>

        <h2>Wagering, bonuses and locked balances</h2>
        <p>
          If a withdrawal button stays disabled, check whether a bonus still has
          wagering left. Promo funds are not the same as withdrawable cash. Read
          the <a href="/bonuses">bonuses page</a> before stacking first-deposit
          rewards you cannot clear.
        </p>

        <h2>Support without sharing secrets</h2>
        <p>
          Use in-app <strong>Message Center</strong> / Customer Service only. Never
          give your login password, OTP or Withdrawal Password to private chats —
          even if someone shows a fake “KA777 staff” card.
        </p>

        <div className="my-8 flex justify-center">
          <DownloadButton />
        </div>

        <ScreenshotStrip
          shots={[SCREENSHOTS.support, SCREENSHOTS.lobby]}
          title="Support & lobby context"
        />

        <GuideExtras sections={WITHDRAW_EXTRA} />

        <Faq items={faqs} />
        <RelatedGuides currentHref={path} />
      </article>
    </>
  );
}
