'use client';
import Link from "next/link";
import LegalPage from "@/components/restaurant/LegalPage";

function CookiePolicy() { 
  return (
    <LegalPage
      title="Cookie Policy | Sushi Hanabi London"
      crumb="Cookie Policy"
      path="/cookie-policy"
      description="Cookie Policy for Sushi Hanabi. How cookies and similar technologies are used on sushihanabi.uk, including Google advertising cookies."
    >
      <h2 className="font-display text-2xl font-semibold text-fg !mt-0">1. What are cookies?</h2>
      <p>
        Cookies are small text files stored on your device when you visit a website. They help the site work, remember
        preferences and (where allowed) support analytics and advertising.
      </p>

      <h2 className="font-display text-2xl font-semibold text-fg">2. How we use cookies</h2>
      <ul className="list-disc pl-5 space-y-2">
        <li>
          <strong>Essential cookies</strong> — needed for basic site functions (for example basket, checkout flow and
          security).
        </li>
        <li>
          <strong>Preference cookies</strong> — remember choices such as cookie consent and display preferences.
        </li>
        <li>
          <strong>Analytics cookies</strong> — help us understand how the site is used (if enabled).
        </li>
        <li>
          <strong>Advertising cookies</strong> — used by Google and partners (including AdSense) to show ads and measure
          performance. These are non-essential and require your consent in the UK/EEA where required by law.
        </li>
      </ul>

      <h2 className="font-display text-2xl font-semibold text-fg">3. Google AdSense cookies</h2>
      <p>
        Third-party vendors, including Google, use cookies to serve ads based on a user’s prior visits to your website
        or other websites. Google’s use of advertising cookies enables it and its partners to serve ads based on visits
        to this site and/or other sites on the Internet.
      </p>
      <p>
        You can manage personalised ads at{" "}
        <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className="text-vermilion underline underline-offset-2">
          adssettings.google.com
        </a>{" "}
        or visit{" "}
        <a href="https://www.aboutads.info" target="_blank" rel="noopener noreferrer" className="text-vermilion underline underline-offset-2">
          aboutads.info
        </a>
        .
      </p>

      <h2 className="font-display text-2xl font-semibold text-fg">4. Meta (Facebook &amp; Instagram) advertising</h2>
      <p>
        If you choose &ldquo;Accept all&rdquo;, we may use the Meta Pixel to measure how well our Facebook and Instagram
        adverts work — for example, whether a visit from an advert led to an online order. It is not loaded if you choose
        &ldquo;Essential only&rdquo;. You can change your choice at any time by clearing this site&apos;s cookies in your
        browser. See{" "}
        <a href="https://www.facebook.com/privacy/policy/" target="_blank" rel="noopener noreferrer" className="text-vermilion underline underline-offset-2">
          Meta&apos;s Privacy Policy
        </a>
        .
      </p>

      <h2 className="font-display text-2xl font-semibold text-fg">5. Managing cookies</h2>
      <p>
        When you first visit, you can Accept or Reject non-essential cookies via our banner. You can also clear cookies
        in your browser settings. Blocking essential cookies may affect ordering.
      </p>

      <h2 className="font-display text-2xl font-semibold text-fg">6. More information</h2>
      <p>
        See our full <Link href="/privacy-policy/" className="text-vermilion underline underline-offset-2">Privacy Policy</Link>. Contact:{" "}
        <a href="mailto:sushihanabiltd@gmail.com" className="text-vermilion underline underline-offset-2">sushihanabiltd@gmail.com</a>.
      </p>
    </LegalPage>
  );
}

export default CookiePolicy;
