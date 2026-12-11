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
import { DOWNLOAD_EXTRA } from "@/content/guide-expansions";
import { SCREENSHOTS } from "@/lib/images";
import { pageMetadata, webPageSchema } from "@/lib/seo";
import { SITE_DOMAIN } from "@/lib/site";

const path = "/download";
const title = "Download & Install KA777 Game APK for Android Pakistan";
const description =
  "Step-by-step KA777 Game APK download and install guide for Pakistan Android phones. Trusted referral link, unknown apps tip, launch checklist. Adults 18+.";

export const metadata: Metadata = pageMetadata({ title, description, path, keywords: ["KA777 APK", "KA777 download", "KA 777 APK Pakistan"] });

const faqs = [
  {
    question: "Where should I download the KA777 APK from?",
    answer:
      "Only use the Download KA777 Game APK button on ka777app.com.pk. It opens the trusted referral path. Avoid random Telegram/WhatsApp “mod” files promising unlimited money.",
  },
  {
    question: "What Android version do I need?",
    answer:
      "Android 5.0 or newer with stable mobile data or Wi-Fi. The package is typically a lightweight APK or mobile-web lobby entry (~8 MB class when an APK downloads).",
  },
  {
    question: "Why does Android block the install?",
    answer:
      "Sideloaded APKs require Install unknown apps permission for that browser or file manager only. Enable it temporarily, install, then you can disable the permission again.",
  },
  {
    question: "Can I play KA777 without installing an APK?",
    answer:
      "Sometimes the referral link opens a mobile web lobby or register screen in the browser. Follow on-screen prompts either way — still register with +92 and keep the same account.",
  },
];

export default function DownloadPage() {
  const howTo = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to download and install KA777 Game APK",
    description,
    totalTime: "PT10M",
    step: [
      {
        "@type": "HowToStep",
        name: "Open the trusted download link",
        text: "Tap Download KA777 Game APK on ka777app.com.pk to open the referral URL.",
      },
      {
        "@type": "HowToStep",
        name: "Allow install if needed",
        text: "If an APK downloads, allow Install unknown apps only for that browser or file manager.",
      },
      {
        "@type": "HowToStep",
        name: "Install and launch",
        text: "Open the file from Downloads, tap Install, then Launch KA777.",
      },
      {
        "@type": "HowToStep",
        name: "Register carefully",
        text: "Create a +92 account, set a strong password, and continue to the lobby.",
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
      <JsonLd
        data={[
          webPageSchema({ name: title, description, path }),
          howTo,
          faqSchema,
        ]}
      />
      <Breadcrumbs
        currentPath={path}
        items={[{ name: "Guides", href: "/guides" }, { name: "Download" }]}
      />
      <GuideHero
        title="Download & install KA777 Game APK"
        description="Trusted Android path for Pakistan players — one referral CTA, clear install steps, and what to skip."
      />

      <article className="prose-guide mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
        <p>
          Searching for the <strong>KA777 Game APK</strong> usually means you want a
          clean install, not another fake “hack” file. This page is the install
          guide for <strong>KA777</strong> on Android in Pakistan. Use only the
          download button on this site — that is the single trusted referral CTA.
        </p>
        <AgeNotice className="my-6 rounded-lg border border-ka-border bg-ka-surface/70 p-4" />

        <h2>Before you download</h2>
        <p>
          KA777 is a real-money style lobby with JazzCash / EasyPaisa deposits and
          USDT crypto. That means you should treat the install like banking software:
          stable network, enough storage, and a phone number you control. Online
          gaming rules in Pakistan are strict — confirm legality for your situation
          before you fund an account.
        </p>
        <ul>
          <li>Android 5.0+ recommended</li>
          <li>Stable 4G / Wi-Fi</li>
          <li>A +92 mobile you can receive OTPs on</li>
          <li>Adults 18+ only</li>
        </ul>

        <h2>How to download and install (step by step)</h2>
        <ol>
          <li>
            Tap <strong>Download KA777 Game APK</strong> on this page. That is the
            only outbound download CTA we publish.
          </li>
          <li>
            If the link serves an APK, save it to Downloads. If it opens a mobile web
            lobby or register screen, you can continue in-browser — skip the APK
            steps and go straight to register.
          </li>
          <li>
            When Android warns about unknown sources, open Settings → allow{" "}
            <strong>Install unknown apps</strong> for that browser or Files app
            only.
          </li>
          <li>
            Open the APK → <strong>Install</strong> → wait for completion →{" "}
            <strong>Open</strong> / Launch.
          </li>
          <li>
            On first launch, choose English or Urdu if offered, then open{" "}
            <strong>Register</strong> or <strong>Login</strong>.
          </li>
        </ol>

        <div className="my-8 flex justify-center">
          <DownloadButton />
        </div>

        <figure className="my-8">
          <div className="mx-auto max-w-[220px] overflow-hidden rounded-xl border border-ka-border">
            <Image
              src={SCREENSHOTS.lobby.src}
              alt={SCREENSHOTS.lobby.alt}
              width={720}
              height={1280}
              loading="lazy"
              className="h-auto w-full"
            />
          </div>
          <figcaption className="mt-2 text-center text-sm text-ka-muted">
            After install you should land in (or near) the black–gold home lobby.
          </figcaption>
        </figure>

        <h2>What a good first session looks like</h2>
        <p>
          After launch, the lobby tabs usually read{" "}
          <strong>Hot / Mini Games / Slot / Cards</strong>, with bottom navigation
          for Home, Promo, Invite, Deposit and Profile. Browse without depositing
          first if you want — learn where Message Center and Security Center live.
          When you are ready to fund, open our{" "}
          <a href="/deposit">deposit guide</a> and generate a{" "}
          <strong>fresh QR every time</strong>.
        </p>
        <p>
          New accounts often see a Registration Successful screen with a{" "}
          <strong>Deposit Now</strong> button and “up to 8888” style framing. Treat
          that as marketing creative, not a promised balance. Promo rules, wagering
          and expiry sit inside the Promo tab.
        </p>

        <h2>Files and sources you should refuse</h2>
        <p>
          Skip APKs labeled “unlimited money,” “mod menu,” or “working cash hack.”
          Those packages are the fastest way to lose a device login or wallet OTP.
          Also skip mirror sites that reshuffle the KA777 name with extra numbers —
          this guide site is <strong>{SITE_DOMAIN}</strong> and
          the brand is KA777 only.
        </p>
        <p>
          If a friend sends a download from a private chat, compare it against this
          page’s button. One trusted CTA beats ten forwarded links.
        </p>

        <h2>After install: register, then small test</h2>
        <p>
          Install is only half the job. Follow the{" "}
          <a href="/register">register & login guide</a> with country code{" "}
          <strong>+92</strong>, a password that is not your JazzCash PIN, and an
          optional referral code. Then deposit a small amount using the{" "}
          <a href="/deposit">JazzCash / EasyPaisa / USDT steps</a>, keep the TxID,
          and only later attempt a small <a href="/withdraw">withdrawal</a> to
          confirm the receiving account path.
        </p>
        <p>
          Bonus and invite numbers (including Rs 500–10,000 framing) are covered on
          the <a href="/bonuses">bonuses page</a>. Nothing there is guaranteed
          income.
        </p>

        <h2>Troubleshooting install problems</h2>
        <ul>
          <li>
            <strong>Parse error / incomplete download:</strong> delete the file,
            clear browser cache, download again on Wi-Fi.
          </li>
          <li>
            <strong>Blocked by Play Protect:</strong> sideloaded casino APKs may
            trigger warnings. Confirm you used this site’s button; then install
            carefully or use the mobile web path if offered.
          </li>
          <li>
            <strong>App won’t open:</strong> free RAM, update WebView / Chrome, retry
            on a newer Android device.
          </li>
          <li>
            <strong>Wrong language:</strong> open the side menu → language settings
            (English / Urdu when listed).
          </li>
        </ul>

        <ScreenshotStrip
          shots={[
            SCREENSHOTS.lobby,
            SCREENSHOTS.menu,
            SCREENSHOTS.register,
            SCREENSHOTS.nightMode,
          ]}
          title="Install → lobby screens"
          subtitle="What you should recognize after a clean install."
        />

        <GuideExtras sections={DOWNLOAD_EXTRA} />

        <Faq items={faqs} />
        <RelatedGuides currentHref={path} />

        <div className="mt-12 text-center">
          <DownloadButton />
          <p className="mt-3 text-sm text-ka-muted">
            Ready when your phone is. 18+ only.
          </p>
        </div>
      </article>
    </>
  );
}
