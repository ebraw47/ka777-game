import Image from "next/image";
import type { Shot } from "@/lib/images";

type Props = {
  shots: Shot[];
  title?: string;
  subtitle?: string;
};

export default function ScreenshotStrip({
  shots,
  title = "KA777 screenshots",
  subtitle = "Real lobby, deposit, withdraw and promo screens from the live black–gold app.",
}: Props) {
  return (
    <section className="mt-14 text-left" aria-labelledby="shots-heading">
      <div className="mb-6 max-w-2xl text-left">
        <h2
          id="shots-heading"
          className="font-display text-2xl tracking-wide text-ka-gold-bright sm:text-3xl"
        >
          {title}
        </h2>
        {subtitle ? (
          <p className="mt-2 text-left text-sm text-ka-muted sm:text-base">
            {subtitle}
          </p>
        ) : null}
      </div>
      <div className="-mx-4 flex gap-4 overflow-x-auto px-4 pb-3 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 lg:grid-cols-6">
        {shots.map((shot) => (
          <figure
            key={shot.src}
            className="w-[42vw] max-w-[180px] shrink-0 sm:w-auto sm:max-w-none"
          >
            <div className="overflow-hidden rounded-xl border border-ka-border bg-ka-charcoal shadow-[0_12px_40px_rgba(0,0,0,0.45)]">
              <Image
                src={shot.src}
                alt={shot.alt}
                width={shot.width ?? 720}
                height={shot.height ?? 1280}
                loading="lazy"
                decoding="async"
                className="h-auto w-full"
                sizes="(max-width: 640px) 42vw, 180px"
              />
            </div>
            <figcaption className="mt-2 text-center text-xs text-ka-muted">
              {shot.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
