import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { absoluteUrl } from "@/lib/site";

export type Crumb = { name: string; href?: string };

type Props = {
  items: Crumb[];
  /** Absolute path for the current (last) page, e.g. /download */
  currentPath: string;
};

export default function Breadcrumbs({ items, currentPath }: Props) {
  const all: Crumb[] = [{ name: "Home", href: "/" }, ...items];

  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((item, i) => {
      const isLast = i === all.length - 1;
      const href = isLast ? currentPath : item.href || currentPath;
      return {
        "@type": "ListItem",
        position: i + 1,
        name: item.name,
        item: absoluteUrl(href),
      };
    }),
  };

  return (
    <>
      <JsonLd data={schema} />
      <nav aria-label="Breadcrumb" className="border-b border-ka-border/40 bg-ka-black/50">
        <ol className="mx-auto flex max-w-3xl flex-wrap justify-start gap-1 px-4 py-3 text-left text-xs text-ka-muted sm:px-6 sm:text-sm">
          {all.map((item, i) => {
            const last = i === all.length - 1;
            return (
              <li key={`${item.name}-${i}`} className="flex items-center gap-1">
                {i > 0 ? (
                  <span aria-hidden className="text-ka-border">
                    /
                  </span>
                ) : null}
                {last || !item.href ? (
                  <span
                    className="text-ka-cream"
                    aria-current={last ? "page" : undefined}
                  >
                    {item.name}
                  </span>
                ) : (
                  <Link href={item.href} className="hover:text-ka-gold">
                    {item.name}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
