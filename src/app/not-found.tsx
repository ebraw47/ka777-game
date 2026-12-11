import Link from "next/link";
import DownloadButton from "@/components/DownloadButton";
import { GUIDE_LINKS } from "@/lib/site";

export default function NotFound() {
  return (
    <div className="hero-atmosphere px-4 py-20 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-xl text-center">
        <p className="font-display text-sm tracking-[0.2em] text-ka-red-bright uppercase">
          404
        </p>
        <h1 className="mt-3 font-display text-3xl text-ka-gold-bright sm:text-4xl">
          Page not found
        </h1>
        <p className="mt-4 text-ka-muted">
          This URL does not exist on ka777app.com.pk. Use the links below to reach a
          real KA777 guide — we do not serve empty soft-404 pages.
        </p>
        <div className="mt-8 flex flex-col items-center gap-4">
          <Link
            href="/"
            className="rounded-md border border-ka-border px-5 py-2.5 text-sm text-ka-cream transition hover:border-ka-gold hover:text-ka-gold"
          >
            Back to home
          </Link>
          <DownloadButton size="md" />
        </div>
        <ul className="mt-10 space-y-2 text-left">
          {GUIDE_LINKS.map((g) => (
            <li key={g.href}>
              <Link href={g.href} className="text-sm text-ka-gold hover:underline">
                {g.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
