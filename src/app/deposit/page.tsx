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
import { DEPOSIT_EXTRA } from "@/content/guide-expansions";
import { SCREENSHOTS } from "@/lib/images";
import { pageMetadata, webPageSchema } from "@/lib/seo";

const path = "/deposit";
const title =
  "KA777 Deposit Guide — JazzCash, EasyPaisa & USDT (+7%) Pakistan";
const description =
  "Deposit on KA777 with JazzCash / EasyPaisa online (+7%) or USDT TRC20/ERC20 (+7%). Fresh QR every order — never reuse old codes. Min ~Rs 100–Max 50,000.";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path,
  keywords: ["KA777 deposit", "KA777 JazzCash", "KA777 USDT", "KA777 EasyPaisa"],
});

const faqs = [
  {
    question: "What is the minimum online deposit on KA777?",
    answer:
      "When listed, online deposit is typically around Rs 100 minimum and up to about Rs 50,000 maximum per order. Always follow the live on-screen limits.",
  },
  {
    question: "Does JazzCash / EasyPaisa really get +7%?",
    answer:
      "Online tiles often show +7% framing when the promotion is live. Crypto USDT can show +7% too. Confirm the tag on your Deposit screen — promos expire.",
  },
  {
    question: "Why must I generate a new QR every deposit?",
    answer:
      "KA777’s Platform Notice says receiving codes are one-per-payment. Reusing old QRs or sending private transfers outside the matched order can leave funds uncredited.",
  },
  {
    question: "TRC20 or ERC20 for USDT?",
    answer:
      "Both appear under Crypto. Minimums differ (e.g. TRC20 from ~2 USDT when listed). Match the network exactly to the address shown for that order and keep the TxID.",
  },
];

export default function DepositPage() {
  const howTo = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to deposit on KA777 with JazzCash, EasyPaisa or USDT",
    description,
    step: [
      {
        "@type": "HowToStep",
        name: "Open Deposit",
        text: "Log in and open the Deposit tab. Read the Platform Notice about fresh codes.",
      },
      {
        "@type": "HowToStep",
        name: "Choose Online or Crypto",
        text: "Use Online for JazzCash / EasyPaisa, or Crypto for USDT TRC20 / ERC20.",
      },
      {
        "@type": "HowToStep",
        name: "Pay the matched order",
        text: "Enter amount, generate the latest QR or address, pay from your own wallet, wait for credit.",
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
        items={[{ name: "Guides", href: "/guides" }, { name: "Deposit" }]}
      />
      <GuideHero
        title="Deposit with JazzCash, EasyPaisa & USDT"
        description="Online +7% rails and crypto USDT — always generate a fresh QR / address inside the app for each order."
      />

      <article className="prose-guide mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="rounded-lg border border-ka-red/40 bg-ka-red/10 p-4 text-sm text-ka-cream">
          <p className="font-display text-ka-red-bright tracking-wide uppercase text-xs">
            Platform Notice
          </p>
          <p className="mt-2 !mb-0 text-ka-muted">
            Always generate the <strong className="text-ka-cream">latest QR /
            receiving account inside the app</strong> for each deposit. Never save
            or reuse old QR codes. Do not send private transfers outside the matched
            order — uncredited funds are the user’s responsibility. Online tiles show
            JazzCash / EasyPaisa with <strong className="text-ka-cream">+7%</strong>{" "}
            when live; Crypto USDT also shows <strong className="text-ka-cream">+7%</strong>{" "}
            when live.
          </p>
        </div>

        <p className="mt-6">
          Funding <strong>KA777</strong> in Pakistan is built around wallets you
          already use: <strong>JazzCash</strong> and <strong>EasyPaisa</strong> on
          the Online tab, plus <strong>USDT</strong> on TRC20 / ERC20 under Crypto.
          This page mirrors the live screens — Deposit Online chips, first-deposit
          promo lists, and the crypto exchange rate panel.
        </p>
        <AgeNotice className="my-6 rounded-lg border border-ka-border bg-ka-surface/70 p-4" />

        <h2>Online deposit (PKR)</h2>
        <ol>
          <li>
            Log in → tap bottom <strong>Deposit</strong> (sometimes tagged with +7%).
          </li>
          <li>
            Stay on <strong>Online deposit</strong>.
          </li>
          <li>
            Pick <strong>Scan with JazzCash</strong>,{" "}
            <strong>Scan with EasyPaisa</strong>, or the JazzCash / EasyPaisa tiles.
          </li>
          <li>
            Enter amount within the live range (
            <strong>Min ~Rs 100 – Max ~Rs 50,000</strong> when shown) or tap a chip
            such as 300 / 1,000 / 3,000.
          </li>
          <li>
            Complete payment from <strong>your own</strong> wallet → wait for balance
            refresh. Keep the wallet TxID.
          </li>
        </ol>
        <p>
          Prefer a small test top-up first. If credit is slow, open Message Center
          with proof — do not create a second payment to the same old QR.
        </p>

        <h2>Crypto deposit (USDT)</h2>
        <ol>
          <li>
            Open Deposit → switch to <strong>Crypto</strong>.
          </li>
          <li>
            Choose <strong>USDT-TRC20</strong> or <strong>USDT-ERC20</strong>. Minimums
            differ — for example TRC20 may start near ~2 USDT when listed.
          </li>
          <li>
            Check the on-screen <strong>Exchange Rate</strong> (PKR) before you send.
          </li>
          <li>
            Copy only the address shown for <em>that</em> order. Wrong network =
            likely lost funds.
          </li>
          <li>Send a small test first; keep the blockchain TxID for support.</li>
        </ol>

        <div className="my-8 grid gap-4 sm:grid-cols-2">
          {[
            SCREENSHOTS.depositNotice,
            SCREENSHOTS.depositOnline,
            SCREENSHOTS.cryptoUsdt,
            SCREENSHOTS.firstDeposit,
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

        <h2>First deposit promotions (marketing only)</h2>
        <p>
          Deposit screens may list <strong>First Deposit Extra Reward</strong> tiers
          (for example from ≥300 up toward ≥50,000 with bonus ranges). VIP banners
          and timers appear under Deposit promotion lists. Open each tile and read
          wagering / expiry before you chase a percentage. Headline Rs amounts are
          not guaranteed cash — see also the <a href="/bonuses">bonuses guide</a>.
        </p>

        <h2>Mistakes that strand money</h2>
        <ul>
          <li>Reusing yesterday’s QR from a screenshot</li>
          <li>Paying a friend’s personal JazzCash instead of the matched order</li>
          <li>Sending ERC20 to a TRC20 address (or the reverse)</li>
          <li>Depositing while logged into the wrong duplicate account</li>
          <li>Closing the order screen mid-payment and generating a second code</li>
        </ul>

        <h2>After the balance updates</h2>
        <p>
          Play only what you can afford to lose. When you want to cash out, set a{" "}
          <a href="/withdraw">Withdrawal Password</a>, add JazzCash / EasyPaisa under
          Receiving account, then try a small Normal withdrawal first.
        </p>

        <div className="my-8 flex justify-center">
          <DownloadButton />
        </div>

        <ScreenshotStrip
          shots={[
            SCREENSHOTS.depositPromos,
            SCREENSHOTS.cryptoVip,
            SCREENSHOTS.cryptoErc20,
            SCREENSHOTS.support,
          ]}
          title="More deposit screens"
          subtitle="Promo lists, VIP crypto tiers, ERC20 and support."
        />

        <GuideExtras sections={DEPOSIT_EXTRA} />

        <Faq items={faqs} />
        <RelatedGuides currentHref={path} />
      </article>
    </>
  );
}
