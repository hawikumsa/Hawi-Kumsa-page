import { faqPage } from "@/content/copy/faq";

const items = faqPage.sections.flatMap((section) => section.items);

export function FAQ({ limit = items.length }: { limit?: number }) {
  return (
    <div>
      {items.slice(0, limit).map((item) => (
        <details key={item.question} className="faq">
          <summary>{item.question}</summary>
          <p className="max-w-3xl pb-6 text-sm leading-relaxed text-ink/75">
            {item.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
