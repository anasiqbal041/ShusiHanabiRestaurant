import Script from "next/script";
import { ADSENSE_SCRIPT_SRC } from "@/lib/adsense";

/** Public marketing pages: AdSense script in initial HTML for Google verification (not on cart/checkout). */
export default function SiteLayout({ children }) {
  return (
    <>
      <Script
        id="google-adsense"
        strategy="beforeInteractive"
        async
        crossOrigin="anonymous"
        src={ADSENSE_SCRIPT_SRC}
      />
      {children}
    </>
  );
}
