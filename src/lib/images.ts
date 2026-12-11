export type Shot = {
  src: string;
  alt: string;
  caption: string;
  width?: number;
  height?: number;
};

export const LOGO = {
  src: "/images/logo-v2.webp",
  alt: "KA777 Game gold crown logo with red 777",
  width: 512,
  height: 512,
} as const;

/** Wide wordmark for site header (KA777 + ka777app.com.pk) */
export const HEADER_LOGO = {
  src: "/images/header-logo.webp",
  alt: "KA777 Game — ka777app.com.pk",
  width: 1024,
  height: 438,
} as const;

export const OG_IMAGE = {
  src: "/images/og-cover.webp",
  alt: "KA777 Game APK download guide for Android Pakistan",
  width: 1200,
  height: 630,
} as const;

export const SCREENSHOTS = {
  lobby: {
    src: "/images/home-lobby.webp",
    alt: "KA777 home lobby with Aviator, slots, VIP banner and Hot Mini Games Slot Cards tabs",
    caption: "Home lobby — Hot / Mini Games / Slot / Cards",
  },
  menu: {
    src: "/images/home-menu.webp",
    alt: "KA777 side menu with language, settings, night mode and logout",
    caption: "Side menu — language & settings",
  },
  register: {
    src: "/images/register.webp",
    alt: "KA777 register screen with +92 phone, password and referral code",
    caption: "Register — +92 phone & referral",
  },
  login: {
    src: "/images/login.webp",
    alt: "KA777 login screen with phone and password fields",
    caption: "Login — phone / password",
  },
  registerSuccess: {
    src: "/images/register-success.webp",
    alt: "KA777 registration successful with Deposit Now and up to 8888 promo",
    caption: "Registration Successful — Deposit Now",
  },
  depositNotice: {
    src: "/images/deposit-notice.webp",
    alt: "KA777 platform notice one code per payment deposit guidelines",
    caption: "Platform Notice — fresh QR every deposit",
  },
  depositOnline: {
    src: "/images/deposit-online.webp",
    alt: "KA777 online deposit JazzCash EasyPaisa scan with plus 7 percent",
    caption: "Online deposit — JazzCash / EasyPaisa +7%",
  },
  depositPromos: {
    src: "/images/deposit-promos.webp",
    alt: "KA777 deposit promotion first deposit reward list",
    caption: "Deposit promotion list",
  },
  firstDeposit: {
    src: "/images/first-deposit-reward.webp",
    alt: "KA777 first deposit extra reward tiers from 300 to 50000",
    caption: "First Deposit Extra Reward table",
  },
  cryptoUsdt: {
    src: "/images/deposit-crypto-usdt.webp",
    alt: "KA777 crypto deposit USDT TRC20 ERC20 plus 7 percent",
    caption: "Crypto — USDT TRC20 / ERC20 +7%",
  },
  cryptoVip: {
    src: "/images/deposit-crypto-vip.webp",
    alt: "KA777 crypto deposit high VIP tier promotions",
    caption: "Crypto high-tier promo list",
  },
  cryptoErc20: {
    src: "/images/deposit-crypto-erc20.webp",
    alt: "KA777 USDT ERC20 crypto deposit screen",
    caption: "USDT ERC20 deposit",
  },
  receiving: {
    src: "/images/receiving-account.webp",
    alt: "KA777 receiving account add JazzCash EasyPaisa",
    caption: "Receiving account — JazzCash / EasyPaisa",
  },
  withdraw: {
    src: "/images/withdraw.webp",
    alt: "KA777 request withdrawal normal withdraw screen",
    caption: "Request withdrawal",
  },
  withdrawPassword: {
    src: "/images/withdraw-password.webp",
    alt: "KA777 set withdrawal password six digit PIN",
    caption: "Withdrawal Password — 6-digit PIN",
  },
  luckyDraw: {
    src: "/images/lucky-draw.webp",
    alt: "KA777 lucky draw invite friend win bonus free draw",
    caption: "Lucky Draw — Invite friend",
  },
  dailyMission: {
    src: "/images/daily-mission.webp",
    alt: "KA777 daily mission invite friends first deposit tasks",
    caption: "Daily Mission — invite deposit tasks",
  },
  bonusSpin: {
    src: "/images/bonus-spin.webp",
    alt: "KA777 bonus spin wheel promo screen",
    caption: "Bonus spin / wheel promo",
  },
  support: {
    src: "/images/support.webp",
    alt: "KA777 message center customer service chat",
    caption: "Message Center — support",
  },
  security: {
    src: "/images/security-center.webp",
    alt: "KA777 security center withdrawal password Google Authenticator",
    caption: "Security Center",
  },
  nightMode: {
    src: "/images/night-mode.webp",
    alt: "KA777 night mode settings day night system",
    caption: "Night mode settings",
  },
} as const satisfies Record<string, Shot>;

export const HOME_SHOTS: Shot[] = [
  SCREENSHOTS.lobby,
  SCREENSHOTS.register,
  SCREENSHOTS.depositOnline,
  SCREENSHOTS.cryptoUsdt,
  SCREENSHOTS.withdraw,
  SCREENSHOTS.luckyDraw,
];
