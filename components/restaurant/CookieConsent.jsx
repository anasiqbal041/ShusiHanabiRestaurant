'use client';
import { useEffect, useState } from "react";
import Link from "next/link";

const STORAGE_KEY = "sh_cookie_consent_v1";

function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(STORAGE_KEY)) setVisible(true);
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
    <div className="fixed inset-x-0 bottom-0 z-[90] p-3 sm:p-5" role="dialog" aria-label="Cookie consent" aria-live="polite">
      <div className="mx-auto flex max-w-3xl flex-col gap-4 rounded-2xl border border-ivory/10 bg-charcoal p-5 text-ivory shadow-2xl sm:flex-row sm:items-center sm:p-6">
        <p className="flex-1 text-sm leading-relaxed text-ivory/85">
          We use essential cookies to run this site and your basket. With your permission we also use cookies for
          advertising and measurement. See our{" "}
          <Link href="/cookie-policy/" className="text-gold underline underline-offset-2">
            Cookie Policy
          </Link>
          .
        </p>
        <div className="flex flex-shrink-0 gap-2">
          <button type="button" onClick={() => save("rejected")} className="btn-outline-light btn-sm flex-1 sm:flex-none">
            Essential only
          </button>
          <button type="button" onClick={() => save("accepted")} className="btn-gold btn-sm flex-1 sm:flex-none">
            Accept all
          </button>
        </div>
      </div>
    </div>
  );
}

export default CookieConsent;
