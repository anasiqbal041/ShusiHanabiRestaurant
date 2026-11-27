'use client';
import { useState, useEffect, useContext, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Store } from "@/lib/store";
import { cartTotals } from "@/lib/cart";
import { BUSINESS, NAV_LINKS } from "@/lib/site";
import Icon, { FacebookIcon } from "@/components/ui/Icon";

function isActive(pathname, href) {
  const clean = (p) => (p || "/").replace(/\/+$/, "") || "/";
  if (href === "/") return clean(pathname) === "/";
  const target = clean(href);
  return clean(pathname) === target || clean(pathname).startsWith(`${target}/`);
}

function Logo({ onClick }) {
  return (
    <Link href="/" onClick={onClick} className="group flex min-w-0 items-center gap-2.5" aria-label="Sushi Hanabi — home">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/sushilogo.png"
        alt=""
        width={40}
        height={48}
        className="h-10 w-auto flex-shrink-0 sm:h-11"
      />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.35rem] font-semibold tracking-[0.02em] text-fg sm:text-2xl">
          Sushi Hanabi
        </span>
        <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.3em] text-muted sm:text-[10px]">
          Canary Wharf · London
        </span>
      </span>
    </Link>
  );
}

function CartButton({ count, className = "" }) {
  const [pulse, setPulse] = useState(false);
  const prev = useRef(count);
  useEffect(() => {
    if (count > prev.current) {
      setPulse(true);
      const t = setTimeout(() => setPulse(false), 400);
      prev.current = count;
      return () => clearTimeout(t);
    }
    prev.current = count;
  }, [count]);

  return (
    <Link
      href="/cart/"
      className={`relative inline-flex h-11 w-11 items-center justify-center rounded-full text-fg transition hover:bg-fg/[0.06] ${className}`}
      aria-label={count > 0 ? `Basket, ${count} item${count === 1 ? "" : "s"}` : "Basket, empty"}
    >
      <Icon name="bag" className="h-[22px] w-[22px]" />
      {count > 0 && (
        <span
          className={`absolute right-0.5 top-0.5 flex h-[19px] min-w-[19px] items-center justify-center rounded-full bg-vermilion px-1 text-[11px] font-bold text-ivory ${
            pulse ? "animate-pop" : ""
          }`}
        >
          {count > 99 ? "99+" : count}
        </span>
      )}
    </Link>
  );
}

function Header() {
  const { state, dispatch } = useContext(Store);
  const { darkMode, cart } = state;
  const pathname = usePathname();
  const { count } = cartTotals(cart);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);
  const menuBtnRef = useRef(null);
  const drawerRef = useRef(null);
  const aboutTimer = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setAboutOpen(false);
    setMobileAboutOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const drawer = drawerRef.current;
    if (drawer) {
      if (open) {
        drawer.removeAttribute("inert");
        requestAnimationFrame(() => drawer.querySelector("a,button")?.focus());
      } else {
        drawer.setAttribute("inert", "");
      }
    }
    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        setAboutOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const closeDrawer = () => {
    setOpen(false);
    requestAnimationFrame(() => menuBtnRef.current?.focus());
  };

  const toggleDarkMode = () => dispatch({ type: "ToggleDarkMode" });
  const linkCls = (href) =>
    `relative py-2 text-[15px] font-medium transition-colors hover:text-vermilion ${
      isActive(pathname, href) ? "text-vermilion" : "text-fg/80"
    }`;

  return (
    <header
      className={`border-b transition-[background-color,box-shadow,border-color] duration-300 ${
        scrolled
          ? "border-line/10 bg-page/95 shadow-[0_10px_30px_-20px_rgba(21,18,16,0.45)] backdrop-blur-md"
          : "border-transparent bg-page"
      }`}
    >
      <nav className="container flex h-[68px] items-center justify-between gap-4 lg:h-[76px]" aria-label="Main">
        <Logo />

        {/* Desktop navigation */}
        <ul className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) =>
            link.children ? (
              <li
                key={link.href}
                className="relative"
                onMouseEnter={() => {
                  clearTimeout(aboutTimer.current);
                  setAboutOpen(true);
                }}
                onMouseLeave={() => {
                  aboutTimer.current = setTimeout(() => setAboutOpen(false), 120);
                }}
              >
                <div className="flex items-center gap-1">
                  <Link href={link.href} className={linkCls(link.href)}>
                    {link.label}
                  </Link>
                  <button
                    type="button"
                    className="rounded p-1 text-fg/60 hover:text-vermilion"
                    aria-expanded={aboutOpen}
                    aria-controls="about-submenu"
                    aria-label="Show About pages"
                    onClick={() => setAboutOpen((v) => !v)}
                  >
                    <Icon name="chevronDown" className={`h-4 w-4 transition-transform ${aboutOpen ? "rotate-180" : ""}`} />
                  </button>
                </div>
                <div
                  id="about-submenu"
                  className={`absolute left-1/2 top-full w-56 -translate-x-1/2 pt-3 transition ${
                    aboutOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"
                  }`}
                >
                  <ul className="overflow-hidden rounded-2xl border border-line/10 bg-surface p-2 shadow-lift">
                    {link.children.map((child) => (
                      <li key={child.href}>
                        <Link
                          href={child.href}
                          className="block rounded-xl px-4 py-2.5 text-[15px] text-fg/80 transition hover:bg-fg/[0.05] hover:text-vermilion"
                          onClick={() => setAboutOpen(false)}
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ) : (
              <li key={link.href}>
                <Link href={link.href} className={linkCls(link.href)} aria-current={isActive(pathname, link.href) ? "page" : undefined}>
                  {link.label}
                </Link>
              </li>
            )
          )}
        </ul>

        <div className="flex flex-shrink-0 items-center gap-1 sm:gap-2">
          <a
            href={BUSINESS.menuPdf}
            download="Sushi-Hanabi-Menu.pdf"
            className="hidden items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-fg/75 transition hover:text-vermilion xl:inline-flex"
          >
            <Icon name="download" className="h-4 w-4" />
            Download Menu
          </a>
          <button
            type="button"
            onClick={toggleDarkMode}
            className="hidden h-11 w-11 items-center justify-center rounded-full text-fg/70 transition hover:bg-fg/[0.06] hover:text-fg lg:inline-flex"
            aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
          >
            <Icon name={darkMode ? "sun" : "moon"} className="h-[19px] w-[19px]" />
          </button>
          <CartButton count={count} />
          <Link href="/menu/" className="btn-primary btn-sm ml-1 hidden sm:inline-flex">
            Order Online
          </Link>
          <button
            ref={menuBtnRef}
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-fg transition hover:bg-fg/[0.06] lg:hidden"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-nav-drawer"
          >
            <Icon name="menu" className="h-6 w-6" />
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div className={`fixed inset-0 z-[80] lg:hidden ${open ? "pointer-events-auto" : "pointer-events-none"}`}>
        <div
          className={`absolute inset-0 bg-charcoal/50 backdrop-blur-[2px] transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}
          onClick={closeDrawer}
          aria-hidden="true"
        />
        <aside
          id="mobile-nav-drawer"
          ref={drawerRef}
          aria-label="Site menu"
          className={`absolute right-0 top-0 flex h-full w-[min(88vw,360px)] flex-col bg-page shadow-2xl transition-transform duration-300 ease-out ${
            open ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex h-[68px] items-center justify-between border-b border-line/10 px-5">
            <span className="font-display text-xl font-semibold">Sushi Hanabi</span>
            <button
              type="button"
              onClick={closeDrawer}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full hover:bg-fg/[0.06]"
              aria-label="Close menu"
            >
              <Icon name="close" className="h-6 w-6" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-5 py-4">
            <ul className="divide-y divide-line/10">
              {NAV_LINKS.map((link) =>
                link.children ? (
                  <li key={link.href}>
                    <button
                      type="button"
                      onClick={() => setMobileAboutOpen((v) => !v)}
                      className="flex w-full items-center justify-between py-4 font-display text-2xl"
                      aria-expanded={mobileAboutOpen}
                    >
                      {link.label}
                      <Icon name="chevronDown" className={`h-5 w-5 transition-transform ${mobileAboutOpen ? "rotate-180" : ""}`} />
                    </button>
                    {mobileAboutOpen && (
                      <ul className="pb-3 pl-1">
                        {link.children.map((child) => (
                          <li key={child.href}>
                            <Link href={child.href} onClick={closeDrawer} className="block py-2.5 text-base text-fg/75 hover:text-vermilion">
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                ) : (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={closeDrawer}
                      className={`block py-4 font-display text-2xl ${isActive(pathname, link.href) ? "text-vermilion" : ""}`}
                    >
                      {link.label}
                    </Link>
                  </li>
                )
              )}
            </ul>

            <div className="mt-6 space-y-3">
              <Link href="/menu/" onClick={closeDrawer} className="btn-primary w-full">
                Order Online
              </Link>
              <a href={BUSINESS.menuPdf} download="Sushi-Hanabi-Menu.pdf" onClick={closeDrawer} className="btn-outline w-full">
                <Icon name="download" className="h-4 w-4" />
                Download Menu (PDF)
              </a>
            </div>

            <div className="mt-8 space-y-3 border-t border-line/10 pt-6 text-sm text-fg/75">
              <a href={BUSINESS.phoneHref} className="flex items-center gap-3 hover:text-vermilion">
                <Icon name="phone" className="h-4 w-4 text-vermilion" /> {BUSINESS.phoneDisplay}
              </a>
              <a href={BUSINESS.mapsUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-vermilion">
                <Icon name="pin" className="h-4 w-4 text-vermilion" /> 123 Meridian Place, London E14 9FF
              </a>
            </div>

            <div className="mt-6 flex items-center gap-2">
              <button
                type="button"
                onClick={toggleDarkMode}
                className="inline-flex h-11 items-center gap-2 rounded-full border border-line/15 px-4 text-sm"
              >
                <Icon name={darkMode ? "sun" : "moon"} className="h-4 w-4" />
                {darkMode ? "Light mode" : "Dark mode"}
              </button>
              <a
                href={BUSINESS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-line/15 hover:text-vermilion"
                aria-label="Sushi Hanabi on Facebook"
              >
                <FacebookIcon className="h-4 w-4" />
              </a>
            </div>
          </div>
        </aside>
      </div>
    </header>
  );
}

export default Header;
