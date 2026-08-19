'use client';
import Link from "next/link";

function Footer() {
  return (
    <footer className="bg-[#1a1512] text-white pt-14 pb-8 border-t border-white/10">
      <div className="container mx-auto px-4">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div>
            <h3 className="font-display text-3xl font-semibold tracking-wide mb-3">
              SUSHI <span className="text-brand-gold">HANABI</span>
            </h3>
            <p className="text-white/60 text-sm leading-relaxed mb-4">
              Contemporary Japanese dining in London E14. Fresh sushi, sashimi and bento — dine in or order online.
            </p>
            <p className="text-xs text-white/45 leading-relaxed">
              Allergen information is available on request. Please speak to a member of staff if you have a food allergy or intolerance.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold tracking-[0.16em] uppercase text-brand-gold mb-4">Visit</h4>
            <ul className="space-y-3 text-sm text-white/70">
              <li>123 Meridian Place<br />London, E14 9FF</li>
              <li>
                <a href="tel:02079877621" className="hover:text-brand-gold transition">020 7987 7621</a>
              </li>
              <li>
                <a href="mailto:sushihanabiltd@gmail.com" className="hover:text-brand-gold transition break-all">
                  sushihanabiltd@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="https://maps.google.com/?q=123+Meridian+Place+London+E14+9FF"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brand-gold transition"
                >
                  Get directions →
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold tracking-[0.16em] uppercase text-brand-gold mb-4">Hours</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li className="flex justify-between gap-4"><span>Mon – Thu</span><span>11:00 – 22:00</span></li>
              <li className="flex justify-between gap-4"><span>Fri – Sat</span><span>11:00 – 23:00</span></li>
              <li className="flex justify-between gap-4"><span>Sunday</span><span>12:00 – 21:00</span></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold tracking-[0.16em] uppercase text-brand-gold mb-4">Explore</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li><Link href="/menu" className="hover:text-brand-gold transition">Order online</Link></li>
              <li><Link href="/about" className="hover:text-brand-gold transition">About</Link></li>
              <li><Link href="/gallery" className="hover:text-brand-gold transition">Gallery</Link></li>
              <li><Link href="/contact" className="hover:text-brand-gold transition">Contact</Link></li>
              <li>
                <a
                  href="/menudownload/menu.pdf"
                  download="Sushi-Hanabi-Menu.pdf"
                  className="hover:text-brand-gold transition"
                >
                  Download menu (PDF)
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col gap-4">
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-white/55">
            <Link href="/privacy-policy" className="hover:text-brand-gold transition">
              Privacy Policy
            </Link>
            <Link href="/cookie-policy" className="hover:text-brand-gold transition">
              Cookie Policy
            </Link>
            <Link href="/terms" className="hover:text-brand-gold transition">
              Terms of Service
            </Link>
            <Link href="/contact" className="hover:text-brand-gold transition">
              Contact
            </Link>
            <Link href="/about" className="hover:text-brand-gold transition">
              About
            </Link>
          </div>
          <div className="flex flex-col sm:flex-row justify-between gap-3 text-xs text-white/45">
            <p>© 2026 Sushi Hanabi Ltd. All rights reserved. Prices in GBP.</p>
            <p>
              Site by{" "}
              <a href="https://aquecer.com" target="_blank" rel="noopener noreferrer" className="text-brand-gold hover:underline">
                Aquecer
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
