import Seo from "./Seo";
import PageHero from "./PageHero";

function LegalPage({ title, crumb, path, description, children }) {
  return (
    <>
      <Seo title={title} description={description} path={path} />
      <PageHero title={crumb || title} crumb={crumb || title} />
      <section className="section-paper py-12 md:py-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <article className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6 md:p-10 prose-legal text-gray-700 dark:text-gray-300 leading-relaxed space-y-5 text-[15px] md:text-base">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Last updated: 11 August 2026 · Sushi Hanabi Ltd · London, United Kingdom
            </p>
            {children}
          </article>
        </div>
      </section>
    </>
  );
}

export default LegalPage;
