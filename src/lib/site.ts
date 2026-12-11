export const SITE_URL = "https://ka777app.com.pk";
export const SITE_NAME = "KA777 Game";
export const SITE_BRAND = "KA777";
export const SITE_DOMAIN = "ka777app.com.pk";
export const DOWNLOAD_URL = "https://ka777.cool/?dl=3aq5mf";
export const SUPPORT_EMAIL = "support@ka777app.com.pk";
export const LAST_MODIFIED = "2026-12-12";

export function absoluteUrl(path: string = "/") {
  if (!path || path === "/") return SITE_URL;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/download", label: "Download" },
  { href: "/register", label: "Register" },
  { href: "/deposit", label: "Deposit" },
  { href: "/withdraw", label: "Withdraw" },
  { href: "/bonuses", label: "Bonuses" },
  { href: "/blog", label: "Blog" },
  { href: "/guides", label: "Guides" },
] as const;

export const GUIDE_LINKS = [
  {
    href: "/download",
    title: "Download & Install KA777 APK",
    description:
      "Trusted Android install path, unknown-apps tip, and launch checklist for Pakistan.",
  },
  {
    href: "/register",
    title: "Register & Login Guide",
    description:
      "+92 phone register, password or code, referral field, and first login steps.",
  },
  {
    href: "/deposit",
    title: "Deposit with JazzCash, EasyPaisa & USDT",
    description:
      "Online +7% rails, crypto TRC20/ERC20, fresh QR every order — never reuse codes.",
  },
  {
    href: "/withdraw",
    title: "Withdraw to JazzCash or EasyPaisa",
    description:
      "Withdrawal password, receiving accounts, and Normal withdrawal walkthrough.",
  },
  {
    href: "/bonuses",
    title: "Bonuses, Invite & Lucky Draw",
    description:
      "First deposit tiers, invite Rs 500–10,000 framing, daily missions — no guaranteed income.",
  },
] as const;

export const LEGAL_LINKS = [
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy" },
  { href: "/disclaimer", label: "Disclaimer" },
  { href: "/dmca", label: "DMCA" },
] as const;
