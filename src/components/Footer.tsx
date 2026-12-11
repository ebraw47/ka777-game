import Image from "next/image";
import Link from "next/link";
import DownloadButton from "@/components/DownloadButton";
import { LOGO } from "@/lib/images";
import {
  GUIDE_LINKS,
  LEGAL_LINKS,
  SITE_BRAND,
  SITE_DOMAIN,
  SITE_NAME,
  SUPPORT_EMAIL,
} from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-ka-border bg-ka-charcoal">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <span className="inline-flex overflow-hidden rounded-xl border border-ka-gold/50 bg-ka-black p-0.5">
              <Image
                src={LOGO.src}
                alt={LOGO.alt}
                width={48}
                height={48}
                className="h-11 w-11 rounded-lg object-contain"
              />
            </span>
            <div>
              <p className="font-display text-xl tracking-wide text-ka-gold-bright">
                {SITE_BRAND}
              </p>
              <p className="text-xs text-ka-muted">{SITE_DOMAIN}</p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-ka-muted">
            Independent Pakistan-focused guide for the {SITE_NAME} APK — download,
            JazzCash / EasyPaisa deposits, USDT, withdraw and bonuses. Not the game
            operator.
          </p>
          <div className="mt-5">
            <DownloadButton size="md" label="Download KA777 APK" />
          </div>
        </div>

        <div>
          <p className="font-display text-sm tracking-[0.12em] text-ka-gold uppercase">
            Guides
          </p>
          <ul className="mt-4 space-y-2">
            {GUIDE_LINKS.map((g) => (
              <li key={g.href}>
                <Link
                  href={g.href}
                  className="text-sm text-ka-muted transition hover:text-ka-gold"
                >
                  {g.title}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/blog"
                className="text-sm text-ka-muted transition hover:text-ka-gold"
              >
                Blog & education posts
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="font-display text-sm tracking-[0.12em] text-ka-gold uppercase">
            Legal & contact
          </p>
          <ul className="mt-4 space-y-2">
            {LEGAL_LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-sm text-ka-muted transition hover:text-ka-gold"
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className="text-sm text-ka-muted transition hover:text-ka-gold"
              >
                {SUPPORT_EMAIL}
              </a>
            </li>
          </ul>
          <p className="mt-6 text-xs leading-relaxed text-ka-muted">
            <span className="font-semibold text-ka-red-bright">18+</span> · Gambling
            risk · No guaranteed wins or income · Play responsibly
          </p>
        </div>
      </div>
      <div className="border-t border-ka-border/50 py-4 text-center text-xs text-ka-muted">
        © {new Date().getFullYear()} {SITE_NAME} guide site · {SITE_DOMAIN}
      </div>
    </footer>
  );
}
