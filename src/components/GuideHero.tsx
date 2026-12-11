import DownloadButton from "@/components/DownloadButton";
import AgeNotice from "@/components/AgeNotice";

type Props = {
  eyebrow?: string;
  title: string;
  description: string;
  showDownload?: boolean;
};

export default function GuideHero({
  eyebrow = "KA777 Game",
  title,
  description,
  showDownload = true,
}: Props) {
  return (
    <header className="border-b border-ka-border bg-gradient-to-b from-ka-surface to-ka-black px-4 py-10 sm:px-6 sm:py-14">
      <div className="mx-auto max-w-3xl text-center md:text-left">
        <p className="font-display text-xs tracking-[0.22em] text-ka-red-bright uppercase">
          {eyebrow}
        </p>
        <h1 className="mt-3 font-display text-3xl leading-tight tracking-wide text-ka-gold-bright sm:text-4xl md:text-5xl">
          {title}
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-ka-muted sm:text-lg md:mx-0">
          {description}
        </p>
        {showDownload ? (
          <div className="mt-7 flex flex-col items-center gap-4 md:items-start">
            <DownloadButton />
            <AgeNotice className="max-w-xl text-center md:text-left" />
          </div>
        ) : null}
      </div>
    </header>
  );
}
