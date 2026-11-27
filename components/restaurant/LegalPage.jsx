import PageHero from "./PageHero";

/** Shared layout for Privacy, Cookie and Terms pages. */
function LegalPage({ crumb, title, path, children }) {
  const name = crumb || title;
  return (
    <>
      <PageHero title={name} eyebrow="Sushi Hanabi Ltd · Legal" crumbs={[{ name, path: path ? `${path.replace(/\/$/, "")}/` : null }]} />
      <section className="bg-surface py-14 sm:py-20">
        <div className="container max-w-3xl">
          <article className="legal-prose space-y-5 text-[15px] leading-relaxed sm:text-base">
            <p className="text-sm text-muted">Last updated: 11 August 2026 · Sushi Hanabi Ltd · London, United Kingdom</p>
            {children}
          </article>
        </div>
      </section>
    </>
  );
}

export default LegalPage;
