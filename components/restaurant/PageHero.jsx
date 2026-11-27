import Link from "next/link";
import { breadcrumbJsonLd, jsonLdString } from "@/lib/seo";

/**
 * Inner-page header: editorial title on ivory with breadcrumbs (+ BreadcrumbList JSON-LD).
 * `crumbs` excludes Home, e.g. [{ name: "About", path: "/about/" }].
 */
export default function PageHero({ title, eyebrow = "Sushi Hanabi · Canary Wharf", lead, crumbs, crumb, children }) {
  const trail = crumbs || (crumb ? [{ name: crumb, path: null }] : [{ name: title, path: null }]);
  const ldItems = [{ name: "Home", path: "/" }, ...trail.filter((c) => c.path)];

  return (
    <section className="relative overflow-hidden border-b border-line/10 bg-page pt-chrome">
      {ldItems.length > 1 && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(breadcrumbJsonLd(ldItems)) }} />
      )}
      <span
        className="pointer-events-none absolute -right-6 top-1/2 hidden -translate-y-1/2 font-jp text-[11rem] leading-none text-vermilion/[0.06] md:block"
        aria-hidden="true"
      >
        花火
      </span>
      <div className="container relative py-12 sm:py-16 lg:py-20">
        <nav aria-label="Breadcrumb" className="text-sm text-muted">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="hover:text-vermilion">
                Home
              </Link>
            </li>
            {trail.map((c, i) => (
              <li key={c.name} className="flex items-center gap-2">
                <span aria-hidden="true" className="text-fg/25">/</span>
                {c.path && i < trail.length - 1 ? (
                  <Link href={c.path} className="hover:text-vermilion">
                    {c.name}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-fg">
                    {c.name}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <p className="eyebrow mt-8">{eyebrow}</p>
        <h1 className="display-xl mt-4 max-w-4xl text-balance">{title}</h1>
        {lead && <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-muted sm:text-lg">{lead}</p>}
        {children}
      </div>
    </section>
  );
}
