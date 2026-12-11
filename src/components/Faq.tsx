export type FaqItem = {
  question: string;
  answer: string;
};

type Props = {
  items: FaqItem[];
  title?: string;
};

export default function Faq({ items, title = "Frequently asked questions" }: Props) {
  return (
    <section className="mt-12 text-left" aria-labelledby="faq-heading">
      <h2
        id="faq-heading"
        className="font-display text-2xl tracking-wide text-ka-gold-bright sm:text-3xl"
      >
        {title}
      </h2>
      <div className="mt-6 space-y-3">
        {items.map((item) => (
          <details
            key={item.question}
            className="group gold-border rounded-lg bg-ka-surface/80 px-4 py-3 text-left open:bg-ka-elevated"
          >
            <summary className="cursor-pointer list-none text-left font-medium text-ka-cream marker:content-none [&::-webkit-details-marker]:hidden">
              <span className="flex items-start justify-between gap-3 text-left">
                <span>{item.question}</span>
                <span
                  aria-hidden
                  className="mt-0.5 shrink-0 text-ka-gold transition group-open:rotate-45"
                >
                  +
                </span>
              </span>
            </summary>
            <p className="mt-3 text-left text-sm leading-relaxed text-ka-muted sm:text-base">
              {item.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
