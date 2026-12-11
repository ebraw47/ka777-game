import Link from "next/link";
import { GUIDE_LINKS } from "@/lib/site";

type Props = {
  currentHref?: string;
};

export default function RelatedGuides({ currentHref }: Props) {
  const links = GUIDE_LINKS.filter((g) => g.href !== currentHref);

  return (
    <aside className="mt-14 border-t border-ka-border pt-10" aria-labelledby="related-heading">
      <h2
        id="related-heading"
        className="font-display text-xl tracking-wide text-ka-gold-bright sm:text-2xl"
      >
        Related KA777 guides
      </h2>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2">
        {links.map((guide) => (
          <li key={guide.href}>
            <Link
              href={guide.href}
              className="block rounded-lg border border-ka-border bg-ka-surface/60 px-4 py-3 transition hover:border-ka-gold/50 hover:bg-ka-elevated"
            >
              <span className="font-medium text-ka-cream">{guide.title}</span>
              <span className="mt-1 block text-sm text-ka-muted">
                {guide.description}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
