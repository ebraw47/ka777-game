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
import { REGISTER_EXTRA } from "@/content/guide-expansions";
import { SCREENSHOTS } from "@/lib/images";
import { pageMetadata, webPageSchema } from "@/lib/seo";

const path = "/register";
const title = "KA777 Register & Login Guide (+92 Phone, Password, Referral)";
const description =
  "How to register and log in to KA777 Game with +92 phone, password or code register, referral field and 18+ agreement. Pakistan login walkthrough.";

export const metadata: Metadata = pageMetadata({
  title,
  description,
  path,
  keywords: ["KA777 register", "KA777 login", "KA777 +92"],
});

const faqs = [
  {
    question: "Which country code does KA777 registration use?",
    answer:
      "Phone number Register is set up for +92 Pakistan mobiles. Use a number you control for OTP / recovery.",
  },
  {
    question: "What is the difference between Password registration and Code register?",
    answer:
      "Password registration lets you set a login password immediately. Code register uses a verification code flow when offered. Both still require the 18+ / User Agreement tick.",
  },
  {
    question: "Is the referral / invite code required?",
    answer:
      "Usually optional. Paste a code if you have one from an invite creatives campaign; leave blank if not. Invite rewards still follow Promo / Lucky Draw / Daily Mission rules.",
  },
  {
    question: "What does Registration Successful with “up to 8888” mean?",
    answer:
      "It is a promo creative pushing Deposit Now — not guaranteed cash credited to your balance. Read live terms under Promo before depositing for a bonus.",
  },
];

export default function RegisterPage() {
  const howTo = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: "How to register on KA777 Game",
    description,
    step: [
      {
        "@type": "HowToStep",
        name: "Open Register",
        text: "Launch KA777 and tap Register. Keep Phone number Register with +92.",
      },
      {
        "@type": "HowToStep",
        name: "Choose password or code",
        text: "Select Password registration or Code register and enter a strong password.",
      },
      {
        "@type": "HowToStep",
        name: "Optional referral",
        text: "Paste a referral code if you have one, tick 18+ / User Agreement, then Register.",
      },
      {
        "@type": "HowToStep",
        name: "Log in next time",
        text: "Use the same +92 number and password on Login. Enable Remember if offered.",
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
        items={[{ name: "Guides", href: "/guides" }, { name: "Register" }]}
      />
      <GuideHero
        title="Register & login on KA777"
        description="Create a +92 account with password or code register, optional referral, then log back in safely."
      />

      <article className="prose-guide mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
        <p>
          A clean <strong>KA777</strong> account starts with a Pakistani mobile
          number and a password you do not reuse on JazzCash or EasyPaisa. This
          guide walks through Phone number Register, the referral field, the 18+
          checkbox, and how Login works when you switch phones.
        </p>
        <AgeNotice className="my-6 rounded-lg border border-ka-border bg-ka-surface/70 p-4" />

        <h2>Register (new users)</h2>
        <ol>
          <li>
            Open KA777 from the <a href="/download">download / install path</a> →
            tap <strong>Register</strong>.
          </li>
          <li>
            Keep <strong>Phone number Register</strong> with country code{" "}
            <strong>+92</strong>.
          </li>
          <li>
            Choose <strong>Password registration</strong> or{" "}
            <strong>Code register</strong> when both tabs appear.
          </li>
          <li>
            Enter a strong password — not your JazzCash PIN, EasyPaisa PIN, or email
            password.
          </li>
          <li>
            Paste a <strong>referral / invite code</strong> if you have one. Leave
            empty if you do not.
          </li>
          <li>
            Tick <strong>18+ / User Agreement</strong> → tap the gold{" "}
            <strong>Register</strong> button.
          </li>
          <li>
            Optional: use <strong>Binding registration</strong> with Google when the
            screen offers it — still keep phone recovery available.
          </li>
        </ol>

        <p>
          After success you may see <strong>Registration Successful!</strong> with{" "}
          <strong>Deposit Now</strong> and “up to 8888 rewards” framing. That banner
          is marketing. Your real balance starts at zero until a deposit credits —
          follow the <a href="/deposit">deposit guide</a> and generate a fresh QR
          for every order.
        </p>

        <div className="my-8 grid gap-4 sm:grid-cols-3">
          {[SCREENSHOTS.register, SCREENSHOTS.login, SCREENSHOTS.registerSuccess].map(
            (shot) => (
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
            ),
          )}
        </div>

        <h2>Log in (returning users)</h2>
        <ol>
          <li>
            Open <strong>Login</strong> from the welcome screen.
          </li>
          <li>
            Enter the same <strong>+92</strong> phone and password.
          </li>
          <li>
            Enable <strong>Remember</strong> if you trust the device — skip it on
            shared phones.
          </li>
          <li>Continue into the lobby (Home / Promo / Invite / Deposit / Profile).</li>
        </ol>
        <p>
          Recover access only through in-app Customer Service / Message Center flows.
          Never share OTP codes with people claiming to be “KA777 agents” on
          WhatsApp.
        </p>

        <h2>Password hygiene for casino apps</h2>
        <p>
          Real-money lobbies attract phishing. Use a unique password, change it if
          you ever typed it into a lookalike site, and set a separate{" "}
          <strong>Withdrawal Password</strong> (6 digits) before cashing out — see
          the <a href="/withdraw">withdraw guide</a>. Security Center may also offer
          Google Authenticator binding when listed.
        </p>
        <p>
          If invite creatives show <strong>Rs 500 – Rs 10,000</strong> near the
          register banner, read the <a href="/bonuses">bonuses & invite page</a>.
          Those figures are task-gated marketing caps, not a salary.
        </p>

        <h2>Common registration mistakes</h2>
        <ul>
          <li>Using a virtual / foreign number instead of +92</li>
          <li>Reusing the JazzCash PIN as the lobby password</li>
          <li>Creating duplicate accounts that fail KYC or bonus checks later</li>
          <li>Skipping the 18+ checkbox and wondering why Register stays grey</li>
          <li>Depositing before confirming you can log back in on the same number</li>
        </ul>

        <h2>After login: orient yourself</h2>
        <p>
          Spend two minutes in the side menu (language, night mode, settings) and
          Message Center before funding. Know where Deposit and Receiving account
          live. When you are ready, start with a small JazzCash or EasyPaisa test —
          never reuse an old QR from a screenshot chat.
        </p>

        <div className="my-8 flex justify-center">
          <DownloadButton label="Open KA777 to register" />
        </div>

        <ScreenshotStrip
          shots={[SCREENSHOTS.lobby, SCREENSHOTS.menu, SCREENSHOTS.support]}
          title="After you are in"
          subtitle="Lobby, menu and support screens new accounts should recognise."
        />

        <GuideExtras sections={REGISTER_EXTRA} />

        <Faq items={faqs} />
        <RelatedGuides currentHref={path} />
      </article>
    </>
  );
}
