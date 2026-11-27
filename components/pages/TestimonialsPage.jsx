import PageHero from "@/components/restaurant/PageHero";
import Icon, { FacebookIcon } from "@/components/ui/Icon";
import { BUSINESS } from "@/lib/site";

/**
 * The previous version of this page showed invented reviews (made-up names and generated
 * avatars). Those were removed: publishing fake reviews is misleading to customers and is
 * prohibited under UK consumer protection law (DMCC Act 2024). Real reviews live on the
 * platforms below; add genuine, attributable quotes here only with the reviewer's consent.
 */
export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        title="Reviews"
        crumbs={[
          { name: "About", path: "/about/" },
          { name: "Reviews", path: "/testimonials/" },
        ]}
        lead="We'd love to hear about your visit or order. Read what guests say — and share your own experience."
      />
      <section className="bg-surface py-20 sm:py-24">
        <div className="container grid max-w-4xl gap-6 md:grid-cols-2">
          <a
            href={BUSINESS.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-3xl border border-line/10 bg-page p-8 transition hover:shadow-lift"
          >
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-vermilion/10 text-vermilion">
              <Icon name="star" className="h-6 w-6" />
            </span>
            <h2 className="mt-5 font-display text-2xl">Google</h2>
            <p className="mt-2 text-muted">Find Sushi Hanabi on Google Maps to read reviews or leave a rating.</p>
            <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-vermilion">
              Open Google Maps <Icon name="external" className="h-4 w-4" />
            </span>
          </a>
          <a
            href={BUSINESS.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-3xl border border-line/10 bg-page p-8 transition hover:shadow-lift"
          >
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-vermilion/10 text-vermilion">
              <FacebookIcon className="h-5 w-5" />
            </span>
            <h2 className="mt-5 font-display text-2xl">Facebook</h2>
            <p className="mt-2 text-muted">Follow us for news and share your experience with our community.</p>
            <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-vermilion">
              Visit our page <Icon name="external" className="h-4 w-4" />
            </span>
          </a>
          <div className="rounded-3xl border border-line/10 bg-page p-8 md:col-span-2">
            <h2 className="font-display text-2xl">Tell us directly</h2>
            <p className="mt-2 text-muted">
              Something we could do better? Call{" "}
              <a href={BUSINESS.phoneHref} className="font-semibold text-vermilion">
                {BUSINESS.phoneDisplay}
              </a>{" "}
              or email{" "}
              <a href={`mailto:${BUSINESS.email}`} className="font-semibold text-vermilion">
                {BUSINESS.email}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
