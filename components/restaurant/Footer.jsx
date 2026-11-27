import Link from "next/link";
import Icon, { FacebookIcon } from "@/components/ui/Icon";
import { BUSINESS, OPENING_HOURS } from "@/lib/site";

const MENU_LINKS = [
  ["Starters", "starters"],
  ["Chef Specials", "chef-specials"],
  ["Bento Boxes", "bento"],
  ["Uramaki Rolls", "uramaki"],
  ["Maki & Hosomaki", "maki-hosomaki"],
  ["Nigiri", "nigiri"],
  ["Sashimi", "sashimi"],
  ["Set Menu", "set-menu"],
];

const EXPLORE = [
  ["/", "Home"],
  ["/menu/", "Order online"],
  ["/about/", "About us"],
  ["/our-story/", "Our story"],
  ["/our-team/", "Our team"],
  ["/gallery/", "Gallery"],
  ["/testimonials/", "Reviews"],
  ["/contact/", "Contact"],
];

const heading = "text-[11px] font-semibold uppercase tracking-[0.2em] text-gold";
const linkCls = "text-ivory/70 transition hover:text-ivory";

export default function Footer() {
  return (
    <footer className="relative bg-charcoal text-ivory">
      <div className="seigaiha pointer-events-none absolute inset-x-0 top-0 h-40 opacity-50 [mask-image:linear-gradient(to_bottom,black,transparent)]" aria-hidden="true" />
      <div className="container relative pb-10 pt-16 sm:pt-20">
        {/* CTA band */}
        <div className="flex flex-col items-start justify-between gap-6 border-b border-ivory/10 pb-12 md:flex-row md:items-center">
          <div>
            <p className="font-display text-3xl leading-tight sm:text-4xl">Hungry? Your sushi is minutes away.</p>
            <p className="mt-2 text-ivory/60">Order online for collection from 123 Meridian Place.</p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link href="/menu/" className="btn-primary">
              Order Online
            </Link>
            <a href={BUSINESS.phoneHref} className="btn-outline-light">
              <Icon name="phone" className="h-4 w-4" /> {BUSINESS.phoneDisplay}
            </a>
          </div>
        </div>

        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" className="flex items-center gap-3" aria-label="Sushi Hanabi — home">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-ivory">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/sushilogo.png" alt="" width={40} height={48} loading="lazy" className="h-10 w-auto" />
              </span>
              <span className="font-display text-2xl">Sushi Hanabi</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ivory/60">
              Japanese sushi restaurant in Canary Wharf, London E14 — nigiri, sashimi, rolls, don and bento. Dine in,
              collect, or order online.
            </p>
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-ivory/45">
              Allergen information is available on request. Please tell us about any food allergy or intolerance before
              ordering.
            </p>
            <a
              href={BUSINESS.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex h-10 w-10 items-center justify-center rounded-full border border-ivory/20 text-ivory/80 transition hover:border-gold hover:text-gold"
              aria-label="Sushi Hanabi on Facebook"
            >
              <FacebookIcon className="h-4 w-4" />
            </a>
          </div>

          <nav className="lg:col-span-2" aria-label="Menu sections">
            <h2 className={heading}>Menu</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {MENU_LINKS.map(([label, id]) => (
                <li key={id}>
                  <Link href={`/menu/#category-${id}`} className={linkCls}>
                    {label}
                  </Link>
                </li>
              ))}
              <li>
                <a href={BUSINESS.menuPdf} download="Sushi-Hanabi-Menu.pdf" className={linkCls}>
                  Download menu (PDF)
                </a>
              </li>
            </ul>
          </nav>

          <nav className="lg:col-span-2" aria-label="Explore">
            <h2 className={heading}>Explore</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {EXPLORE.map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className={linkCls}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-4">
            <h2 className={heading}>Visit</h2>
            <address className="mt-4 space-y-2.5 text-sm not-italic text-ivory/70">
              <p>
                123 Meridian Place
                <br />
                London E14 9FF
              </p>
              <p>
                <a href={BUSINESS.phoneHref} className={linkCls}>
                  {BUSINESS.phoneDisplay}
                </a>
              </p>
              <p>
                <a href={`mailto:${BUSINESS.email}`} className={`${linkCls} break-all`}>
                  {BUSINESS.email}
                </a>
              </p>
              <p>
                <a href={BUSINESS.directionsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-gold hover:text-gold-soft">
                  Get directions <Icon name="arrowRight" className="h-3.5 w-3.5" />
                </a>
              </p>
            </address>
            <dl className="mt-5 space-y-1 text-sm text-ivory/70">
              {OPENING_HOURS.map((h) => (
                <div key={h.short} className="flex max-w-xs justify-between gap-4">
                  <dt>{h.short}</dt>
                  <dd className="tabular-nums">
                    {h.opens} – {h.closes}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-ivory/10 pt-6 text-xs text-ivory/50 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Sushi Hanabi Ltd. All rights reserved. Prices in GBP.</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2">
            <li><Link href="/privacy-policy/" className="hover:text-ivory">Privacy Policy</Link></li>
            <li><Link href="/terms/" className="hover:text-ivory">Terms &amp; Conditions</Link></li>
            <li><Link href="/cookie-policy/" className="hover:text-ivory">Cookie Policy</Link></li>
            <li>
              Site by{" "}
              <a href="https://aquecer.com" target="_blank" rel="noopener noreferrer" className="text-gold hover:underline">
                Aquecer
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
