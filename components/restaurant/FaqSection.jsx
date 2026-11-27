import { FAQS } from "@/lib/faq";
import { faqJsonLd, jsonLdString } from "@/lib/seo";
import Icon from "@/components/ui/Icon";

/** Plain-language answers (good for visitors, search snippets and AI answer engines). */
export default function FaqSection() {
  return (
    <section className="bg-page py-20 sm:py-24" aria-labelledby="faq-title">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(faqJsonLd(FAQS)) }} />
      <div className="container grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="eyebrow">Good to know</p>
          <h2 id="faq-title" className="display-md mt-4">
            Questions, answered
          </h2>
          <p className="mt-4 text-muted">Everything you need before you order or visit us in Canary Wharf.</p>
        </div>
        <div className="divide-y divide-line/10 border-y border-line/10 lg:col-span-8">
          {FAQS.map((f) => (
            <details key={f.q} className="group py-1">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-4 text-left font-display text-xl text-fg marker:hidden [&::-webkit-details-marker]:hidden">
                {f.q}
                <span className="inline-flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-line/15 transition group-open:rotate-45 group-open:border-vermilion group-open:text-vermilion">
                  <Icon name="plus" className="h-4 w-4" />
                </span>
              </summary>
              <p className="max-w-2xl pb-5 pr-12 text-pretty leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
