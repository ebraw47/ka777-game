import Link from "next/link";
import AgeNotice from "@/components/AgeNotice";
import Breadcrumbs from "@/components/Breadcrumbs";
import DownloadButton from "@/components/DownloadButton";
import Faq from "@/components/Faq";
import type { BlogPost } from "@/content/blog-posts";
import { getPostBySlug } from "@/content/blog-posts";
import { GUIDE_LINKS } from "@/lib/site";

type Props = {
  post: BlogPost;
};

export default function BlogArticle({ post }: Props) {
  const related = post.relatedPosts
    .map((slug) => getPostBySlug(slug))
    .filter(Boolean) as BlogPost[];

  const guides = GUIDE_LINKS.filter((g) =>
    post.relatedGuides.includes(g.href),
  );

  return (
    <>
      <Breadcrumbs
        currentPath={`/blog/${post.slug}`}
        items={[
          { name: "Blog", href: "/blog" },
          { name: post.title },
        ]}
      />
    <article className="prose-guide mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <p className="text-sm text-ka-muted">
        <span className="text-ka-red-bright">{post.category}</span>
        <span aria-hidden> · </span>
        <time dateTime={post.date}>{post.date}</time>
        <span aria-hidden> · </span>
        <span>Updated {post.modified}</span>
      </p>
      <h1 className="!mt-3 font-display text-3xl leading-tight text-ka-gold-bright sm:text-4xl">
        {post.title}
      </h1>
      <p className="text-lg text-ka-muted">{post.description}</p>
      <AgeNotice className="my-6 rounded-lg border border-ka-border bg-ka-surface/70 p-4" />

      {post.sections.map((section) => (
        <section key={section.heading}>
          <h2>{section.heading}</h2>
          {section.paragraphs.map((p) => (
            <p key={p.slice(0, 48)}>{p}</p>
          ))}
          {section.list ? (
            <ul>
              {section.list.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : null}
        </section>
      ))}

      {guides.length ? (
        <aside className="mt-10 rounded-lg border border-ka-border bg-ka-surface/50 p-5">
          <h2 className="!mt-0">Related how-to guides</h2>
          <ul className="!mb-0">
            {guides.map((g) => (
              <li key={g.href}>
                <Link href={g.href}>{g.title}</Link> — {g.description}
              </li>
            ))}
          </ul>
        </aside>
      ) : null}

      {related.length ? (
        <aside className="mt-8">
          <h2>Keep reading</h2>
          <ul>
            {related.map((r) => (
              <li key={r.slug}>
                <Link href={`/blog/${r.slug}`}>{r.title}</Link>
              </li>
            ))}
          </ul>
        </aside>
      ) : null}

      {post.faq?.length ? <Faq items={post.faq} /> : null}

      <div className="mt-12 text-center">
        <DownloadButton />
        <p className="mt-3 text-sm text-ka-muted">
          Educational content only · 18+ · No guaranteed wins
        </p>
      </div>
    </article>
    </>
  );
}
