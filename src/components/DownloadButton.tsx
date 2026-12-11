import { DOWNLOAD_URL } from "@/lib/site";

type Props = {
  label?: string;
  className?: string;
  size?: "md" | "lg";
};

export default function DownloadButton({
  label = "Download KA777 Game APK",
  className = "",
  size = "lg",
}: Props) {
  const sizeClass =
    size === "lg"
      ? "px-8 py-4 text-base sm:text-lg"
      : "px-5 py-2.5 text-sm sm:text-base";

  return (
    <a
      href={DOWNLOAD_URL}
      rel="noopener noreferrer sponsored"
      className={`cta-shimmer inline-flex items-center justify-center rounded-md bg-gradient-to-b from-ka-gold-bright via-ka-gold to-ka-gold-deep font-semibold text-ka-black shadow-[0_0_28px_rgba(212,175,55,0.35)] transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ka-gold ${sizeClass} ${className}`}
    >
      {label}
    </a>
  );
}
