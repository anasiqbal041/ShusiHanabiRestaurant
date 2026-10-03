'use client';
import { useEffect, useState } from "react";
import Link from "next/link";

const STORAGE_KEY = "sh_cookie_consent_v1";

function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) setVisible(true);
    } catch {
      setVisible(true);
    }
  }, []);

  const save = (value) => {
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch {
      /* ignore */
    }
    window.dispatchEvent(new Event("sh-cookie-consent"));
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-[90] p-4 md:p-5"
      role="dialog"
      aria-label="Cookie consent"
    >
      <div className="container mx-auto max-w-4xl bg-[#1a1512] text-white border border-white/15 rounded-2xl shadow-2xl p-5 md:p-6">
        <p className="text-sm md:text-base leading-relaxed text-white/90 mb-4">
          We use essential cookies to run this site. With your permission we also use cookies for preferences and
          advertising (including Google). See our{" "}
          <Link href="/cookie-policy" className="text-brand-gold underline">
            Cookie Policy
          </Link>{" "}
          and{" "}
          <Link href="/privacy-policy" className="text-brand-gold underline">
            Privacy Policy
          </Link>
          .
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={() => save("accepted")}
            className="bg-brand-gold text-[#1a1512] font-semibold px-5 py-2.5 rounded-lg hover:bg-yellow-400"
          >
            Accept cookies
          </button>
          <button
            type="button"
            onClick={() => save("rejected")}
            className="border border-white/30 text-white font-semibold px-5 py-2.5 rounded-lg hover:bg-white/10"
          >
            Reject non-essential
          </button>
        </div>
      </div>
    </div>
  );
}

export default CookieConsent;
