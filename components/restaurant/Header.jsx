'use client';
import { useState, useEffect, useContext, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Store } from "@/lib/store";

function Header() {
  const { state, dispatch } = useContext(Store);
  const { darkMode, cart } = state;
  const pathname = usePathname();
  const cartCount = (cart || []).reduce((n, i) => n + (i.quantity || 0), 0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [aboutUsDropdownOpen, setAboutUsDropdownOpen] = useState(false);
  const [mobileAboutUsDropdownOpen, setMobileAboutUsDropdownOpen] = useState(false);
  const menuBtnRef = useRef(null);
  const drawerRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
    setMobileAboutUsDropdownOpen(false);
    setAboutUsDropdownOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  useEffect(() => {
    const drawer = drawerRef.current;
    if (!drawer) return;
    if (isMenuOpen) {
      drawer.removeAttribute("inert");
    } else {
      const active = document.activeElement;
      if (active && drawer.contains(active)) {
        active.blur();
        menuBtnRef.current?.focus();
      }
      drawer.setAttribute("inert", "");
    }
  }, [isMenuOpen]);

  const closeMenu = () => {
    const active = document.activeElement;
    if (active && drawerRef.current?.contains(active)) {
      active.blur();
    }
    setIsMenuOpen(false);
    setMobileAboutUsDropdownOpen(false);
    requestAnimationFrame(() => menuBtnRef.current?.focus());
  };

  const toggleDarkMode = () => dispatch({ type: "ToggleDarkMode" });

  const navCls =
    "text-[13px] tracking-[0.14em] uppercase font-medium text-white/80 hover:text-brand-gold transition";

  const dropItem =
    "block px-5 py-2.5 text-sm text-white/85 hover:bg-white/10 hover:text-brand-gold transition";

  return (
    <header
      className={`site-header bg-[#1a1512] ${
        isScrolled ? "shadow-[0_16px_40px_rgba(0,0,0,0.35)]" : ""
      }`}
    >
      <nav className="container mx-auto py-2 sm:py-2.5">
        <div className="flex items-center justify-between gap-2 sm:gap-4">
          <Link href="/" className="flex items-center gap-2 sm:gap-2.5 min-w-0" onClick={closeMenu}>
            <img
              src="/sushilogo.png"
              alt="Sushi Hanabi"
              className="w-9 h-9 sm:w-11 sm:h-11 md:w-14 md:h-14 object-contain logo-3d flex-shrink-0"
              loading="eager"
            />
            <div className="flex flex-col leading-none min-w-0">
              <span className="font-display text-lg sm:text-xl md:text-2xl font-semibold tracking-wide text-white">
                SUSHI
              </span>
              <span className="text-[9px] sm:text-[10px] md:text-[11px] font-semibold tracking-[0.22em] sm:tracking-[0.28em] text-brand-gold mt-0.5">
                HANABI
              </span>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-7">
            <Link href="/" className={navCls}>
              Home
            </Link>
            <Link href="/menu" className={navCls}>
              Menu
            </Link>
            <div
              className="relative"
              onMouseEnter={() => setAboutUsDropdownOpen(true)}
              onMouseLeave={() => setAboutUsDropdownOpen(false)}
            >
              <Link href="/about" className={`${navCls} inline-flex items-center gap-1 py-2`}>
                About
                <svg
                  className={`w-3.5 h-3.5 transition-transform ${aboutUsDropdownOpen ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </Link>
              {aboutUsDropdownOpen && (
                <div className="absolute top-full left-0 min-w-[200px] py-2 z-50 rounded-xl overflow-hidden bg-[#1a1512] border border-white/10 shadow-[0_20px_40px_rgba(0,0,0,0.4)]">
                  <Link href="/about" onClick={() => setAboutUsDropdownOpen(false)} className={dropItem}>
                    About us
                  </Link>
                  <Link href="/our-story" onClick={() => setAboutUsDropdownOpen(false)} className={dropItem}>
                    Our story
                  </Link>
                  <Link href="/our-team" onClick={() => setAboutUsDropdownOpen(false)} className={dropItem}>
                    Our team
                  </Link>
                  <Link href="/gallery" onClick={() => setAboutUsDropdownOpen(false)} className={dropItem}>
                    Gallery
                  </Link>
                  <Link href="/testimonials" onClick={() => setAboutUsDropdownOpen(false)} className={dropItem}>
                    Reviews
                  </Link>
                </div>
              )}
            </div>
            <Link href="/contact" className={navCls}>
              Contact
            </Link>
            <Link href="/cart" className="relative text-white/85 hover:text-brand-gold transition" aria-label="Basket">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2.5 bg-brand-crimson text-white text-[10px] font-bold rounded-full min-w-[18px] h-[18px] px-1 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
            <a
              href="/menudownload/menu.pdf"
              download="Sushi-Hanabi-Menu.pdf"
              data-cursor="menu"
              className="bg-brand-gold text-[#1a1512] hover:bg-yellow-400 font-semibold text-xs tracking-[0.12em] uppercase px-5 py-2.5 rounded-full transition"
            >
              Download Menu
            </a>
            <Link
              href="/menu"
              data-cursor="order"
              className="border border-white/40 text-white hover:border-brand-gold hover:text-brand-gold font-semibold text-xs tracking-[0.12em] uppercase px-5 py-2.5 rounded-full transition"
            >
              Order online
            </Link>
            <button
              onClick={toggleDarkMode}
              className="text-white/60 hover:text-brand-gold transition"
              aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
            >
              {darkMode ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              )}
            </button>
          </div>

          <div className="flex lg:hidden items-center gap-1 sm:gap-2 flex-shrink-0">
            <a
              href="/menudownload/menu.pdf"
              download="Sushi-Hanabi-Menu.pdf"
              className="bg-brand-gold text-[#1a1512] text-[10px] sm:text-[11px] font-bold tracking-wide uppercase px-2.5 sm:px-3 py-2 rounded-full whitespace-nowrap"
              aria-label="Download menu PDF"
            >
              <span className="sm:hidden">PDF</span>
              <span className="hidden sm:inline">Menu PDF</span>
            </a>
            <Link href="/cart" className="relative text-white p-2" aria-label="Basket">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-brand-crimson text-white text-[10px] font-bold rounded-full min-w-[16px] h-4 px-0.5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
            <button
              ref={menuBtnRef}
              type="button"
              className="text-white p-2 -mr-2"
              onClick={() => setIsMenuOpen((v) => !v)}
              aria-label={isMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-nav-drawer"
            >
              {isMenuOpen ? (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        <div
          className={`fixed inset-0 z-[80] lg:hidden ${
            isMenuOpen ? "pointer-events-auto" : "pointer-events-none"
          }`}
        >
          <div
            className={`absolute inset-0 bg-black/55 transition-opacity duration-300 ${
              isMenuOpen ? "opacity-100" : "opacity-0"
            }`}
            onClick={closeMenu}
          />
          <aside
            id="mobile-nav-drawer"
            ref={drawerRef}
            className={`absolute top-0 left-0 h-full w-[min(86vw,320px)] bg-[#1a1512] border-r border-white/10 shadow-[16px_0_40px_rgba(0,0,0,0.4)] flex flex-col transition-transform duration-300 ease-out ${
              isMenuOpen ? "translate-x-0" : "-translate-x-full"
            }`}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
              <span className="font-display text-xl text-white tracking-wide">
                SUSHI <span className="text-brand-gold">HANABI</span>
              </span>
              <button
                type="button"
                onClick={closeMenu}
                className="text-white p-2 -mr-2"
                aria-label="Close menu"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-2">
              <Link href="/" onClick={closeMenu} className="block px-6 py-3.5 text-white/90 hover:bg-white/5 border-b border-white/10">
                Home
              </Link>
              <Link href="/menu" onClick={closeMenu} className="block px-6 py-3.5 text-white/90 hover:bg-white/5 border-b border-white/10">
                Menu
              </Link>
              <div className="border-b border-white/10">
                <button
                  type="button"
                  onClick={() => setMobileAboutUsDropdownOpen((v) => !v)}
                  className="flex items-center justify-between w-full px-6 py-3.5 text-white/90 hover:bg-white/5"
                >
                  <span>About</span>
                  <svg
                    className={`w-4 h-4 transition-transform ${mobileAboutUsDropdownOpen ? "rotate-180" : ""}`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {mobileAboutUsDropdownOpen && (
                  <div className="bg-black/30">
                    <Link href="/about" onClick={closeMenu} className="block px-8 py-3 text-white/75 hover:text-brand-gold">
                      About us
                    </Link>
                    <Link href="/our-story" onClick={closeMenu} className="block px-8 py-3 text-white/75 hover:text-brand-gold">
                      Our story
                    </Link>
                    <Link href="/our-team" onClick={closeMenu} className="block px-8 py-3 text-white/75 hover:text-brand-gold">
                      Our team
                    </Link>
                    <Link href="/gallery" onClick={closeMenu} className="block px-8 py-3 text-white/75 hover:text-brand-gold">
                      Gallery
                    </Link>
                    <Link href="/testimonials" onClick={closeMenu} className="block px-8 py-3 text-white/75 hover:text-brand-gold">
                      Reviews
                    </Link>
                  </div>
                )}
              </div>
              <Link href="/contact" onClick={closeMenu} className="block px-6 py-3.5 text-white/90 hover:bg-white/5 border-b border-white/10">
                Contact
              </Link>
              <a
                href="/menudownload/menu.pdf"
                download="Sushi-Hanabi-Menu.pdf"
                onClick={closeMenu}
                className="mx-6 mt-5 mb-2 block text-center bg-brand-gold text-[#1a1512] font-semibold py-3.5 rounded-full"
              >
                Download Menu (PDF)
              </a>
              <Link
                href="/menu"
                onClick={closeMenu}
                className="mx-6 mb-4 block text-center border border-white/30 text-white font-semibold py-3 rounded-full"
              >
                Order online
              </Link>
              <div className="flex items-center justify-center gap-6 px-6 pb-8">
                <button
                  type="button"
                  onClick={() => {
                    toggleDarkMode();
                    closeMenu();
                  }}
                  className="text-white/70 hover:text-brand-gold"
                  aria-label={darkMode ? "Light mode" : "Dark mode"}
                >
                  {darkMode ? (
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                  ) : (
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                    </svg>
                  )}
                </button>
                <a
                  href="https://www.facebook.com/share/1FkDqTkR2m/?mibextid=wwXIfr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/70 hover:text-brand-gold"
                  onClick={closeMenu}
                  aria-label="Facebook"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
              </div>
            </div>
          </aside>
        </div>
      </nav>
    </header>
  );
}

export default Header;
