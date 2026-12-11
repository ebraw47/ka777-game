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
import { BONUSES_EXTRA } from "@/content/guide-expansions";
import { SCREENSHOTS } from "@/lib/images";
import { pageMetadata, webPageSchema } from "@/lib/seo";

const path = "/bonuses";
const title =
  "KA777 Bonuses & Invite Guide — First Deposit, Lucky Draw, Rs 500–10,000";
const description =
  "KA777 first deposit extra reward tiers, invite Rs 500–10,000 framing, lucky draw and daily missions. Marketing caps only — no guaranteed earnings. 18+.";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path,
  keywords: ["KA777 bonus", "KA777 invite", "KA777 wagering", "KA777 lucky draw"],
});

const faqs = [
  {
    question: "Is the KA777 invite Rs 500–10,000 guaranteed?",
    answer:
      "No. It is promotional framing tied to invite tasks, first deposits of friends, lucky draw entries and other conditions. Read live terms before chasing invites.",
  },
  {
    question: "What is First Deposit Extra Reward?",
    answer:
      "A tier table that may start around ≥300 and scale toward higher deposits (e.g. ≥50,000) with bonus ranges. Amounts and wagering change — confirm inside Promo / Deposit.",
  },
  {
    question: "Do lucky draw and daily mission pay cash salary?",
    answer:
      "No. They are engagement promos. Outcomes vary, entries can expire, and rewards may be bonus funds with playthrough — never treat them as income.",
  },
  {
    question: "Where do I claim KA777 promos?",
    answer:
      "Usually under the Promo tab, Deposit promotion lists, Invite, Lucky Draw or Daily Mission tiles. Claim buttons appear only when you meet the live rule set.",
  },
];

export default function BonusesPage() {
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
      <JsonLd data={[webPageSchema({ name: title, description, path }), faqSchema]} />
      <Breadcrumbs
        currentPath={path}
        items={[{ name: "Guides", href: "/guides" }, { name: "Bonuses" }]}
      />
      <GuideHero
        title="Bonuses, invite & lucky draw"
        description="First deposit tiers, invite creatives Rs 500–10,000, daily missions — all marketing. No guaranteed wins or income."
      />

      <article className="prose-guide mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
        <p>
          <strong>KA777</strong> layers several promo creatives on the black–gold
          lobby: first deposit tables, VIP deposit percentages, Invite banners, Lucky
          Draw wheels and Daily Mission checklists. This page explains how those
          screens read — and why none of them are a wage.
        </p>
        <AgeNotice className="my-6 rounded-lg border border-ka-border bg-ka-surface/70 p-4" />

        <h2>First Deposit Extra Reward</h2>
        <p>
          After you <a href="/register">register</a>, Deposit may open a{" "}
          <strong>First Deposit Extra Reward</strong> table. Tiers commonly start at
          deposits ≥300 and scale through higher brackets (up toward ≥50,000 when
          listed), each with a bonus range. Open the tile, note wagering, game
          contribution and expiry, then decide if the playthrough fits your bankroll.
        </p>
        <p>
          Separate Deposit promotion lists can stack timers and VIP % banners. If two
          offers conflict, the in-app rule wins — not a screenshot from a friend.
        </p>

        <h2>Invite framing: Rs 500 – Rs 10,000</h2>
        <p>
          Register and Invite creatives often show{" "}
          <strong>Rs 500 – Rs 10,000</strong> as a reward band for inviting friends.
          That band is a marketing ceiling, not a promise that every referral pays
          the top number. Typical gates include: friend registers with your code,
          friend makes a first deposit, and you claim via Invite / Lucky Draw / Daily
          Mission.
        </p>
        <p>
          Share only your official invite link or code from inside the app. Do not
          promise friends “guaranteed profit” — that misleads them and can violate
          promo rules.
        </p>

        <h2>Lucky Draw</h2>
        <p>
          The <strong>Lucky Draw</strong> screen pairs Invite friend / Win bonus
          messaging with free draw entries when live. Spins and draws are chance
          mechanics plus task unlocks. Record what each entry costs in time or
          deposit requirements before grinding.
        </p>

        <h2>Daily Mission</h2>
        <p>
          <strong>Daily Mission</strong> checklists may ask you to invite friends,
          complete a first deposit task, or hit other daily goals. Completing a row
          unlocks a listed reward subject to the same wagering honesty as every
          other promo. Missing a day usually resets progress — check the timer.
        </p>

        <div className="my-8 grid gap-4 sm:grid-cols-3">
          {[
            SCREENSHOTS.firstDeposit,
            SCREENSHOTS.luckyDraw,
            SCREENSHOTS.dailyMission,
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

        <h2>Bonus spin / wheel promos</h2>
        <p>
          Occasional wheel or chest overlays appear over the lobby. Tap through to
          read eligibility. If a wheel requires a deposit, treat that deposit under
          the same <a href="/deposit">fresh QR rules</a> as any other top-up.
        </p>

        <h2>How bonuses affect withdrawals</h2>
        <p>
          Bonus funds often lock or reduce withdrawable cash until wagering clears.
          Before you <a href="/withdraw">request a withdrawal</a>, check whether
          active promos still block Normal withdrawal. Cancelling a bonus (when the
          app allows) may forfeit remaining reward balance.
        </p>

        <h2>Responsible promo habits</h2>
        <ul>
          <li>Never deposit solely because a banner shows a huge Rs number</li>
          <li>Screenshot terms dated for your own records if you claim a large tier</li>
          <li>Cap invite spam — friends deserve the same 18+ risk warning</li>
          <li>Assume every “free” spin has conditions until proven otherwise</li>
        </ul>

        <div className="my-8 flex justify-center">
          <DownloadButton />
        </div>

        <ScreenshotStrip
          shots={[
            SCREENSHOTS.bonusSpin,
            SCREENSHOTS.depositPromos,
            SCREENSHOTS.registerSuccess,
          ]}
          title="More promo surfaces"
          subtitle="Wheels, deposit promo lists and post-register Deposit Now creatives."
        />

        <GuideExtras sections={BONUSES_EXTRA} />

        <Faq items={faqs} />
        <RelatedGuides currentHref={path} />
      </article>
    </>
  );
}
