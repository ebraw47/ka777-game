import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import AgeNotice from "@/components/AgeNotice";
import DownloadButton from "@/components/DownloadButton";
import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import ScreenshotStrip from "@/components/ScreenshotStrip";
import { getAllPosts } from "@/content/blog-posts";
import { HOME_LONGFORM } from "@/content/home-copy";
import { HOME_SHOTS, LOGO, OG_IMAGE } from "@/lib/images";
import { webPageSchema } from "@/lib/seo";
import { GUIDE_LINKS, SITE_NAME, SITE_URL, absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute:
      "KA777 Game APK Download Pakistan 2026 | JazzCash, EasyPaisa & USDT",
  },
  description:
    "Complete KA777 Game guide for Pakistan: APK download, +92 register, JazzCash/EasyPaisa/USDT deposits, withdraw, bonuses, Aviator & slots, wagering explainers. Adults 18+.",
  keywords: [
    "KA777",
    "KA777 Game",
    "KA777 APK",
    "KA 777 download",
    "KA777 Pakistan",
    "KA777 JazzCash",
    "KA777 EasyPaisa",
    "KA777 USDT",
    "ka777app.com.pk",
  ],
  alternates: { canonical: SITE_URL },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "KA777 Game APK Download Pakistan 2026",
    description:
      "Full KA777 walkthrough — download, banking, games, bonuses and safer play. JazzCash, EasyPaisa & USDT.",
    url: SITE_URL,
    images: [{ url: absoluteUrl(OG_IMAGE.src), alt: OG_IMAGE.alt }],
  },
};

const features = [
  {
    title: "Hot lobby & Aviator",
    body: "Featured crash and instant titles when listed — learn cash-out timing before staking large.",
  },
  {
    title: "Mini Games / Slot / Cards",
    body: "Separate shelves for quick games, JILI/PG-style slots when listed, and card tables.",
  },
  {
    title: "JazzCash & EasyPaisa +7%",
    body: "Online deposit scan/tiles. Typical range ~Rs 100–50,000 when shown. Fresh QR every order.",
  },
  {
    title: "USDT TRC20 / ERC20",
    body: "Crypto tab with live PKR rate and +7% framing when live. Match network to address exactly.",
  },
  {
    title: "First deposit tiers",
    body: "Extra reward tables from lower brackets up toward high tiers — always read wagering first.",
  },
  {
    title: "Invite & missions",
    body: "Rs 500–10,000 invite framing, Lucky Draw and Daily Mission — marketing caps, not salary.",
  },
  {
    title: "Withdrawal password",
    body: "Separate 6-digit PIN plus JazzCash/EasyPaisa receiving accounts before Normal withdrawal.",
  },
  {
    title: "Message & Security Center",
    body: "In-app support chat, mail, and optional Google Authenticator — never share OTP with agents.",
  },
];

const journey = [
  {
    step: "01",
    title: "Download",
    href: "/download",
    body: "Use only this site’s APK CTA. Allow Install unknown apps for that browser if needed, then launch.",
  },
  {
    step: "02",
    title: "Register",
    href: "/register",
    body: "+92 phone, password or code register, optional referral, tick 18+. Skip “8888” as guaranteed cash.",
  },
  {
    step: "03",
    title: "Deposit small",
    href: "/deposit",
    body: "Online JazzCash/EasyPaisa or USDT. Generate a fresh QR/address every time. Keep TxIDs.",
  },
  {
    step: "04",
    title: "Learn the lobby",
    href: "/blog/ka777-aviator-game-guide",
    body: "Browse Hot, Slot, Cards and Mini Games with a session budget. Read paytables before max bet.",
  },
  {
    step: "05",
    title: "Read promos",
    href: "/blog/ka777-wagering-requirements-explained",
    body: "Open Promo tiles for wagering, expiry and max bet. Invite ranges are not promised income.",
  },
  {
    step: "06",
    title: "Withdraw test",
    href: "/withdraw",
    body: "Set withdrawal password, add receiving account, cash out a small Normal withdrawal first.",
  },
];

const faqs = [
  {
    question: "Is KA777 Game available as an Android APK in Pakistan?",
    answer:
      "Yes. Use the Download KA777 Game APK button on this site for the trusted referral path. Enable Install unknown apps only for that browser if an APK file downloads. Some links open a mobile web lobby instead — still register with +92.",
  },
  {
    question: "Which payments does KA777 support?",
    answer:
      "Online deposit lists JazzCash and EasyPaisa (often +7%). The Crypto tab offers USDT on TRC20 and ERC20 with +7% when live. Always generate a fresh code per order.",
  },
  {
    question: "Do I need a fresh QR for every deposit?",
    answer:
      "Yes. KA777’s Platform Notice says generate the latest QR or receiving account inside the app for each order. Never reuse old codes or send private transfers outside the matched order.",
  },
  {
    question: "Are invite rewards and “8888” banners guaranteed?",
    answer:
      "No. Those are promotional creatives with wagering, task and expiry rules. Open Promo / Invite for live terms before chasing any number.",
  },
  {
    question: "What is wagering or playthrough on KA777 bonuses?",
    answer:
      "It is the stake volume you must complete on eligible games before bonus funds become withdrawable under the promo rules. See our wagering explainer blog post for plain-language examples.",
  },
  {
    question: "How do I withdraw to JazzCash or EasyPaisa?",
    answer:
      "Set a 6-digit Withdrawal Password in Security Center, add JazzCash or EasyPaisa under Receiving account, then submit a Normal withdrawal and confirm with the PIN.",
  },
  {
    question: "Is this website the KA777 operator?",
    answer:
      "No. ka777app.com.pk is an independent guide and referral information site. We do not hold player funds or approve cash-outs.",
  },
  {
    question: "Who should not use KA777?",
    answer:
      "Anyone under 18, anyone for whom online gambling is illegal in their situation, and anyone funding play with money needed for essentials. Read our responsible gaming article before depositing.",
  },
  {
    question: "What is the difference between Online and Crypto deposit on KA777?",
    answer:
      "Online uses JazzCash/EasyPaisa in PKR with scan or wallet tiles. Crypto uses USDT on TRC20 or ERC20 with an on-screen PKR rate. Both may show +7% when live, and both require a fresh order code.",
  },
  {
    question: "Does ka777app.com.pk index guides and blog posts separately?",
    answer:
      "Yes. Each how-to guide and each blog article has its own URL, unique title, canonical tag and sitemap entry so Google can index them directly.",
  },
];

function LongformBlock({
  id,
  heading,
  paragraphs,
}: {
  id: string;
  heading: string;
  paragraphs: readonly string[];
}) {
  return (
    <section
      id={id}
      className="scroll-mt-24 border-t border-ka-border px-4 py-12 sm:px-6"
    >
      <div className="mx-auto max-w-3xl text-left">
        <h2 className="font-display text-2xl tracking-wide text-ka-gold-bright sm:text-3xl">
          {heading}
        </h2>
        {paragraphs.map((p) => (
          <p
            key={p.slice(0, 40)}
            className="mt-4 text-left text-ka-muted leading-relaxed"
          >
            {p}
          </p>
        ))}
      </div>
    </section>
  );
}

export default function HomePage() {
  const posts = getAllPosts();

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  const homeSchema = webPageSchema({
    name: "KA777 Game APK Download Pakistan 2026",
    description:
      "Complete KA777 Game guide for Pakistan with download, banking, bonuses and safer play.",
    path: "/",
  });

  return (
    <>
      <JsonLd data={[homeSchema, faqSchema]} />

      {/* Hero — GoGame-style: copy left, brand card right */}
      <section className="hero-atmosphere relative overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-50"
          style={{
            backgroundImage:
              "linear-gradient(rgba(212,175,55,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.04) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            maskImage:
              "radial-gradient(ellipse 70% 60% at 70% 40%, black 20%, transparent 70%)",
          }}
        />
        <div className="relative mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:py-16">
          <div className="flex flex-col items-center gap-10 lg:flex-row lg:items-center lg:gap-14">
            <div className="w-full flex-1 text-center lg:max-w-none lg:text-left">
              <p className="text-xs font-semibold tracking-[0.2em] text-ka-gold uppercase sm:text-sm">
                — Official APK guide · Pakistan
              </p>
              <h1 className="mt-3 font-display text-4xl leading-tight tracking-wide text-ka-cream sm:text-5xl lg:text-6xl">
                <span className="gold-text">KA777</span> fun on Android.
              </h1>
              <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-ka-muted sm:text-lg lg:mx-0">
                Aviator, slots & cards with JazzCash, EasyPaisa and USDT — download
                only from the trusted button on ka777app.com.pk.
              </p>
              <div className="mt-7 flex justify-center lg:justify-start">
                <DownloadButton label="DOWNLOAD KA777" />
              </div>
              <p className="mt-3 text-xs text-ka-muted">
                Adults 18+ · Real-money risk · No guaranteed wins
              </p>
            </div>

            <div className="relative mx-auto shrink-0 lg:mx-0">
              <div
                aria-hidden
                className="absolute -inset-6 rounded-[2rem] bg-ka-gold/20 blur-2xl"
              />
              <div className="relative flex h-[280px] w-[280px] items-center justify-center rounded-3xl border border-ka-border bg-gradient-to-b from-ka-elevated to-ka-black shadow-[0_0_60px_rgba(212,175,55,0.25)] sm:h-[320px] sm:w-[320px]">
                <Image
                  src={LOGO.src}
                  alt={LOGO.alt}
                  width={240}
                  height={240}
                  priority
                  className="h-[70%] w-[70%] object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Download info strip — GoGame-style fact grid */}
      <section
        aria-labelledby="download-info-heading"
        className="border-y border-ka-border bg-ka-charcoal/90"
      >
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
          <div className="mb-6 flex flex-col items-center gap-4 text-center md:flex-row md:items-center md:justify-between md:text-left">
            <h2
              id="download-info-heading"
              className="font-display text-xl tracking-wide text-ka-cream sm:text-2xl"
            >
              KA777 download info
            </h2>
            <DownloadButton size="md" label="DOWNLOAD KA777 APK" />
          </div>
          <dl className="grid grid-cols-2 overflow-hidden rounded-xl border border-ka-border divide-x divide-y divide-ka-border lg:grid-cols-5 lg:divide-y-0">
            {[
              { label: "Size", value: "~8 MB" },
              { label: "Required OS", value: "Android 5.0+" },
              { label: "Payments", value: "JazzCash, EasyPaisa, USDT" },
              {
                label: "First deposit",
                value: "Extra reward tiers (+7% when live)",
              },
              { label: "Price", value: "Free" },
            ].map((item) => (
              <div
                key={item.label}
                className="bg-ka-black/50 px-3 py-4 text-center sm:px-4 lg:min-h-[5.5rem] lg:text-left"
              >
                <dt className="text-[11px] font-semibold tracking-[0.14em] text-ka-gold uppercase">
                  {item.label}
                </dt>
                <dd className="mt-1.5 text-sm font-medium text-ka-cream sm:text-base">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* What is — expanded (starts on first viewport after shorter hero) */}
      <section
        id="what-is"
        className="section-glow scroll-mt-24 border-t border-ka-border px-4 py-10 sm:px-6 sm:py-12"
      >
        <div className="mx-auto max-w-3xl text-left">
          <details className="mb-8 rounded-lg border border-ka-border bg-ka-surface/50 text-left open:bg-ka-elevated/80">
            <summary className="cursor-pointer list-none px-4 py-3 text-left font-display text-sm tracking-wide text-ka-gold-bright marker:content-none [&::-webkit-details-marker]:hidden">
              <span className="flex items-center justify-between gap-3">
                On this page
                <span aria-hidden className="text-ka-muted">
                  ▾
                </span>
              </span>
            </summary>
            <nav aria-label="On this page" className="border-t border-ka-border px-4 py-3 text-left">
              <ol className="grid gap-1.5 text-left text-sm sm:grid-cols-2">
                {[
                  ["#what-is", "What is KA777"],
                  ["#who-for", "Who it’s for"],
                  ["#apk-download", "APK download"],
                  ["#register-login", "Register & login"],
                  ["#journey", "Player journey"],
                  ["#lobby", "Lobby & games"],
                  ["#banking", "Banking"],
                  ["#bonuses", "Bonuses"],
                  ["#safety", "Safety"],
                  ["#guides", "How-to guides"],
                  ["#blog", "Blog"],
                  ["#faq", "FAQ"],
                ].map(([href, label], i) => (
                  <li key={href}>
                    <a
                      href={href}
                      className="text-ka-muted transition hover:text-ka-gold"
                    >
                      <span className="mr-2 text-ka-red-bright/80">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {label}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </details>

          <h2 className="font-display text-2xl tracking-wide text-ka-gold-bright sm:text-3xl">
            What is KA777 Game?
          </h2>
          <p className="mt-4 text-ka-muted leading-relaxed">
            <strong className="text-ka-cream">KA777</strong> (also searched as KA
            777, KA777 Game, ka777app.com.pk) is a Pakistan-focused casino-style
            application with a black–gold lobby, rupee balances, and bottom navigation
            for{" "}
            <strong className="text-ka-cream">
              Home / Promo / Invite / Deposit / Profile
            </strong>
            . The home shelves usually read{" "}
            <strong className="text-ka-cream">
              Hot / Mini Games / Slot / Cards
            </strong>
            — covering Aviator-style crash titles when listed, quick mini games,
            provider slots (for example JILI / PG when available), and card tables.
          </p>
          <p className="mt-3 text-ka-muted leading-relaxed">
            Players land here looking for a safe{" "}
            <Link href="/download" className="text-ka-gold hover:underline">
              APK download path
            </Link>
            , a clear{" "}
            <Link href="/register" className="text-ka-gold hover:underline">
              +92 register flow
            </Link>
            , and honest notes on{" "}
            <Link href="/deposit" className="text-ka-gold hover:underline">
              JazzCash, EasyPaisa and USDT
            </Link>{" "}
            deposits — including the Platform Notice to generate a{" "}
            <strong className="text-ka-cream">fresh QR every deposit</strong>. This
            website is an independent guide and referral information resource. We are
            not the game operator, we do not process your wallet payments, and we
            never promise guaranteed wins or invite “salary.”
          </p>
          <p className="mt-3 text-ka-muted leading-relaxed">
            Use only the download button on this page for the trusted referral CTA.
            Skip Telegram “unlimited money” mods. After install, learn the lobby with
            a small bankroll, read Promo terms before claiming, and test a small{" "}
            <Link href="/withdraw" className="text-ka-gold hover:underline">
              withdrawal
            </Link>{" "}
            before keeping large balances in-app. Below you will find the full player
            journey, banking rules, bonus/wagering literacy, screenshots, how-to
            guides, indexable blog posts and an extended FAQ — scroll or open the
            “On this page” contents menu at the top of this section.
          </p>
          <AgeNotice className="mt-6 rounded-lg border border-ka-border/80 bg-ka-surface/70 p-4 text-left" />

          <div className="mt-8 grid gap-3 text-left sm:grid-cols-3">
            {[
              {
                href: "/download",
                title: "1. Download APK",
                body: "Trusted Android install path for Pakistan.",
              },
              {
                href: "/deposit",
                title: "2. Deposit guide",
                body: "JazzCash, EasyPaisa, USDT + fresh QR rules.",
              },
              {
                href: "/blog",
                title: "3. Read the blog",
                body: "Wagering, games, glossary & safer play.",
              },
            ].map((card) => (
              <Link
                key={card.href}
                href={card.href}
                className="rounded-lg border border-ka-border bg-ka-surface/60 p-4 text-left transition hover:border-ka-gold/50"
              >
                <span className="font-display text-ka-gold-bright">{card.title}</span>
                <span className="mt-1 block text-sm text-ka-muted">{card.body}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <LongformBlock
        id="who-for"
        heading={HOME_LONGFORM.whoFor.heading}
        paragraphs={HOME_LONGFORM.whoFor.paragraphs}
      />
      <LongformBlock
        id="apk-download"
        heading={HOME_LONGFORM.downloadDeep.heading}
        paragraphs={HOME_LONGFORM.downloadDeep.paragraphs}
      />
      <LongformBlock
        id="register-login"
        heading={HOME_LONGFORM.registerDeep.heading}
        paragraphs={HOME_LONGFORM.registerDeep.paragraphs}
      />

      {/* Journey */}
      <section
        id="journey"
        className="scroll-mt-24 border-t border-ka-border px-4 py-14 sm:px-6"
      >
        <div className="mx-auto max-w-6xl text-left">
          <h2 className="font-display text-2xl tracking-wide text-ka-gold-bright sm:text-3xl">
            Full player journey (start to first cash-out)
          </h2>
          <p className="mt-2 max-w-2xl text-left text-ka-muted">
            Six stages cover everything new Pakistani users usually need — each step
            links to a deep guide or educational blog post.
          </p>
          <ol className="mt-8 grid gap-5 text-left sm:grid-cols-2 lg:grid-cols-3">
            {journey.map((j) => (
              <li
                key={j.step}
                className="rounded-lg border border-ka-border bg-ka-surface/40 p-5 text-left"
              >
                <span className="font-display text-sm tracking-widest text-ka-red-bright">
                  {j.step}
                </span>
                <h3 className="mt-1 font-display text-xl text-ka-cream">
                  <Link href={j.href} className="hover:text-ka-gold">
                    {j.title}
                  </Link>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ka-muted">
                  {j.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Features */}
      <section
        id="lobby"
        className="scroll-mt-24 border-t border-ka-border bg-ka-charcoal/40 px-4 py-14 sm:px-6"
      >
        <div className="mx-auto max-w-6xl text-left">
          <h2 className="font-display text-2xl tracking-wide text-ka-gold-bright sm:text-3xl">
            Lobby, games & account features
          </h2>
          <p className="mt-2 max-w-2xl text-left text-ka-muted">
            Everything visible in the live black–gold UI — confirm labels inside your
            build because catalogues and percentages change.
          </p>
          <ul className="mt-8 grid gap-6 text-left sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => (
              <li key={f.title} className="border-l-2 border-ka-gold/60 pl-4 text-left">
                <h3 className="font-display text-lg text-ka-cream">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ka-muted">
                  {f.body}
                </p>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-ka-muted">
            Deep dives:{" "}
            <Link
              href="/blog/ka777-aviator-game-guide"
              className="text-ka-gold hover:underline"
            >
              Aviator guide
            </Link>
            ,{" "}
            <Link
              href="/blog/ka777-slots-guide-pakistan"
              className="text-ka-gold hover:underline"
            >
              slots guide
            </Link>
            ,{" "}
            <Link
              href="/blog/ka777-cards-and-mini-games-guide"
              className="text-ka-gold hover:underline"
            >
              cards & mini games
            </Link>
            .
          </p>
        </div>
      </section>

      <LongformBlock
        id="games-deep"
        heading={HOME_LONGFORM.gamesDeep.heading}
        paragraphs={HOME_LONGFORM.gamesDeep.paragraphs}
      />
      <LongformBlock
        id="banking"
        heading={HOME_LONGFORM.bankingDeep.heading}
        paragraphs={HOME_LONGFORM.bankingDeep.paragraphs}
      />
      <LongformBlock
        id="bonuses"
        heading={HOME_LONGFORM.bonusDeep.heading}
        paragraphs={HOME_LONGFORM.bonusDeep.paragraphs}
      />
      <p className="mx-auto max-w-3xl px-4 pb-4 text-left text-sm text-ka-muted sm:px-6">
        Keep reading:{" "}
        <Link
          href="/blog/ka777-wagering-requirements-explained"
          className="text-ka-gold hover:underline"
        >
          wagering explained
        </Link>
        ,{" "}
        <Link
          href="/blog/how-to-read-casino-promo-terms"
          className="text-ka-gold hover:underline"
        >
          promo terms
        </Link>
        ,{" "}
        <Link
          href="/blog/first-deposit-vs-invite-bonus-ka777"
          className="text-ka-gold hover:underline"
        >
          first deposit vs invite
        </Link>
        ,{" "}
        <Link href="/bonuses" className="text-ka-gold hover:underline">
          bonuses how-to
        </Link>
        ,{" "}
        <Link href="/deposit" className="text-ka-gold hover:underline">
          deposit
        </Link>
        ,{" "}
        <Link href="/withdraw" className="text-ka-gold hover:underline">
          withdraw
        </Link>
        .
      </p>

      {/* Screenshots */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <ScreenshotStrip shots={HOME_SHOTS} />
      </div>

      {/* Pros / cons */}
      <section className="border-t border-ka-border px-4 py-14 sm:px-6">
        <div className="mx-auto grid max-w-6xl gap-10 text-left md:grid-cols-2">
          <div className="text-left">
            <h2 className="font-display text-2xl text-ka-gold-bright">Pros</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-ka-muted sm:text-base">
              <li>Familiar Pakistan wallets: JazzCash & EasyPaisa Online</li>
              <li>USDT crypto path with visible exchange rate</li>
              <li>Clear lobby shelves including Aviator when listed</li>
              <li>Withdrawal password + receiving account structure</li>
              <li>Promo, invite and mission surfaces documented in-app</li>
            </ul>
          </div>
          <div>
            <h2 className="font-display text-2xl text-ka-gold-bright">Cons & risks</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-ka-muted sm:text-base">
              <li>Not on Google Play — sideload / web path only</li>
              <li>Bonus and invite rules can lock withdrawals</li>
              <li>Busy overlays can distract from bankroll discipline</li>
              <li>Real-money play can become harmful — set hard limits</li>
              <li>You must judge local legality yourself</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Guides */}
      <section
        id="guides"
        className="scroll-mt-24 mx-auto max-w-6xl px-4 py-14 text-left sm:px-6"
      >
        <h2 className="font-display text-2xl tracking-wide text-ka-gold-bright sm:text-3xl">
          Step-by-step how-to guides
        </h2>
        <p className="mt-2 text-left text-ka-muted">
          Procedural pages for install, account, money in, money out and promos —
          each with FAQ and internal links.
        </p>
        <ul className="mt-8 grid gap-4 text-left md:grid-cols-2 lg:grid-cols-3">
          {GUIDE_LINKS.map((g) => (
            <li key={g.href}>
              <Link
                href={g.href}
                className="flex h-full flex-col rounded-lg border border-ka-border bg-ka-surface/50 p-5 text-left transition hover:border-ka-gold/55 hover:bg-ka-elevated"
              >
                <span className="font-display text-lg text-ka-gold-bright">
                  {g.title}
                </span>
                <span className="mt-2 flex-1 text-sm text-ka-muted">
                  {g.description}
                </span>
                <span className="mt-4 text-sm font-medium text-ka-gold">
                  Read guide →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Blog */}
      <section
        id="blog"
        className="scroll-mt-24 border-t border-ka-border bg-ka-charcoal/50 px-4 py-14 sm:px-6"
      >
        <div className="mx-auto max-w-6xl text-left">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="text-left">
              <h2 className="font-display text-2xl tracking-wide text-ka-gold-bright sm:text-3xl">
                Blog — indexable education posts
              </h2>
              <p className="mt-2 max-w-2xl text-left text-ka-muted">
                High-impact topics players search before signing up: wagering,
                games, payments, comparisons, glossary and safer play. Each URL is a
                full article with canonical tags for Google.
              </p>
            </div>
            <Link
              href="/blog"
              className="shrink-0 text-left text-sm font-medium text-ka-gold hover:underline sm:text-right"
            >
              View all posts →
            </Link>
          </div>
          <ul className="mt-8 grid gap-4 text-left md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <li key={post.slug}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="flex h-full flex-col rounded-lg border border-ka-border bg-ka-black/40 p-5 text-left transition hover:border-ka-gold/50"
                >
                  <span className="text-xs tracking-wider text-ka-red-bright uppercase">
                    {post.category}
                  </span>
                  <span className="mt-2 font-display text-lg text-ka-cream">
                    {post.title}
                  </span>
                  <span className="mt-2 flex-1 text-sm text-ka-muted">
                    {post.description}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <LongformBlock
        id="safety"
        heading={HOME_LONGFORM.safetyDeep.heading}
        paragraphs={HOME_LONGFORM.safetyDeep.paragraphs}
      />
      <LongformBlock
        id="why-this-site"
        heading={HOME_LONGFORM.whyThisSite.heading}
        paragraphs={HOME_LONGFORM.whyThisSite.paragraphs}
      />
      <LongformBlock
        id="start-small"
        heading={HOME_LONGFORM.closing.heading}
        paragraphs={HOME_LONGFORM.closing.paragraphs}
      />

      {/* Trust checklist */}
      <section className="border-t border-ka-border px-4 py-12 sm:px-6">
        <div className="mx-auto max-w-3xl text-left">
          <h2 className="font-display text-2xl text-ka-gold-bright">
            Quick trust checklist
          </h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-left text-sm text-ka-muted sm:text-base">
            <li>
              Adults <strong className="text-ka-cream">18+</strong> only on every
              money page.
            </li>
            <li>
              Fresh <strong className="text-ka-cream">QR / address</strong> every
              deposit — never reuse old codes.
            </li>
            <li>Small test deposit and small test cash-out first; keep TxIDs.</li>
            <li>
              Never share OTP, login password or withdrawal PIN with private agents.
            </li>
            <li>
              {SITE_NAME} on {SITE_URL.replace("https://", "")} does not operate the
              casino or hold player funds.
            </li>
            <li>
              Read{" "}
              <Link
                href="/blog/responsible-gaming-pakistan-ka777"
                className="text-ka-gold hover:underline"
              >
                responsible gaming
              </Link>
              ,{" "}
              <Link href="/disclaimer" className="text-ka-gold hover:underline">
                disclaimer
              </Link>{" "}
              and{" "}
              <Link
                href="/blog/casino-glossary-rtp-wagering-playthrough"
                className="text-ka-gold hover:underline"
              >
                glossary
              </Link>
              .
            </li>
          </ul>
          <div className="mt-8 text-center">
            <DownloadButton />
          </div>
        </div>
      </section>

      <div
        id="faq"
        className="mx-auto max-w-3xl scroll-mt-24 px-4 pb-16 text-left sm:px-6"
      >
        <Faq items={faqs} />
      </div>
    </>
  );
}
