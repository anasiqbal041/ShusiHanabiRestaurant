'use client';
import Link from "next/link";
import LegalPage from "@/components/restaurant/LegalPage";

function PrivacyPolicy() {
  return (
    <LegalPage
      title="Privacy Policy | Sushi Hanabi London"
      crumb="Privacy Policy"
      path="/privacy-policy"
      description="Privacy Policy for Sushi Hanabi Ltd. How we collect, use and protect personal data, cookies and Google advertising on sushihanabi.uk."
    >
      <h2 className="font-display text-2xl font-semibold text-gray-900 dark:text-white !mt-0">1. Who we are</h2>
      <p>
        This website is operated by <strong>Sushi Hanabi Ltd</strong> (“we”, “us”, “our”), a Japanese restaurant at
        123 Meridian Place, London, E14 9FF, United Kingdom. Contact:{" "}
        <a href="mailto:sushihanabiltd@gmail.com" className="text-red-600 hover:underline">sushihanabiltd@gmail.com</a>
        {" "}·{" "}
        <a href="tel:02079877621" className="text-red-600 hover:underline">020 7987 7621</a>.
      </p>

      <h2 className="font-display text-2xl font-semibold text-gray-900 dark:text-white">2. What data we collect</h2>
      <p>Depending on how you use the site, we may collect:</p>
      <ul className="list-disc pl-5 space-y-1">
        <li>Name, email, phone number and delivery/collection notes when you place an order or contact us</li>
        <li>Payment-related information processed by Stripe (we do not store full card numbers on our servers)</li>
        <li>Technical data such as IP address, browser type, device and pages visited</li>
        <li>Cookie and similar technology data (see our <Link href="/cookie-policy" className="text-red-600 hover:underline">Cookie Policy</Link>)</li>
      </ul>

      <h2 className="font-display text-2xl font-semibold text-gray-900 dark:text-white">3. How we use your data</h2>
      <ul className="list-disc pl-5 space-y-1">
        <li>To take and fulfil orders, process payments and communicate about your order</li>
        <li>To respond to enquiries and reservation requests</li>
        <li>To operate, secure and improve the website</li>
        <li>To show advertising (including Google AdSense) where enabled and where permitted by law</li>
        <li>To meet legal and accounting obligations</li>
      </ul>

      <h2 className="font-display text-2xl font-semibold text-gray-900 dark:text-white">4. Google advertising &amp; cookies</h2>
      <p>
        We may use Google AdSense and related Google advertising services on this site. In line with Google’s requirements:
      </p>
      <ul className="list-disc pl-5 space-y-2">
        <li>
          Third-party vendors, including Google, use cookies to serve ads based on a user’s prior visits to your website
          or other websites.
        </li>
        <li>
          Google’s use of advertising cookies enables it and its partners to serve ads to your users based on their
          visit to your sites and/or other sites on the Internet.
        </li>
        <li>
          Users may opt out of personalised advertising by visiting{" "}
          <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer" className="text-red-600 hover:underline">
            Google Ads Settings
          </a>
          . Alternatively, you can opt out of some third-party vendors’ use of cookies for personalised advertising by
          visiting{" "}
          <a href="https://www.aboutads.info" target="_blank" rel="noopener noreferrer" className="text-red-600 hover:underline">
            www.aboutads.info
          </a>
          .
        </li>
        <li>
          How Google uses data when you use our partners’ sites or apps:{" "}
          <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer" className="text-red-600 hover:underline">
            policies.google.com/technologies/partner-sites
          </a>
          .
        </li>
      </ul>

      <h2 className="font-display text-2xl font-semibold text-gray-900 dark:text-white">5. Payments (Stripe)</h2>
      <p>
        Online card payments are processed by Stripe. Stripe’s privacy practices are described at{" "}
        <a href="https://stripe.com/privacy" target="_blank" rel="noopener noreferrer" className="text-red-600 hover:underline">
          stripe.com/privacy
        </a>
        .
      </p>

      <h2 className="font-display text-2xl font-semibold text-gray-900 dark:text-white">6. Legal basis (UK GDPR)</h2>
      <p>
        We process personal data where necessary to perform a contract (orders), where we have a legitimate interest
        (site security and improvement), where required by law, or where you have given consent (non-essential cookies
        and personalised advertising).
      </p>

      <h2 className="font-display text-2xl font-semibold text-gray-900 dark:text-white">7. How long we keep data</h2>
      <p>
        Order and contact records are kept for as long as needed for the service, accounting and legal requirements.
        Cookie preferences are stored in your browser until you clear them or change your choice.
      </p>

      <h2 className="font-display text-2xl font-semibold text-gray-900 dark:text-white">8. Your rights</h2>
      <p>
        Under UK GDPR you may have the right to access, correct, delete or restrict processing of your personal data,
        and to object or withdraw consent where processing is based on consent. Contact us using the details above.
        You may also complain to the UK Information Commissioner’s Office (ICO):{" "}
        <a href="https://ico.org.uk" target="_blank" rel="noopener noreferrer" className="text-red-600 hover:underline">
          ico.org.uk
        </a>
        .
      </p>

      <h2 className="font-display text-2xl font-semibold text-gray-900 dark:text-white">9. Children</h2>
      <p>
        This website is not directed at children under 13. We do not knowingly collect personal data from children
        under 13 for advertising purposes.
      </p>

      <h2 className="font-display text-2xl font-semibold text-gray-900 dark:text-white">10. Changes</h2>
      <p>
        We may update this Privacy Policy from time to time. The “Last updated” date at the top of this page will change
        when we do. Continued use of the site after changes means you accept the updated policy.
      </p>

      <h2 className="font-display text-2xl font-semibold text-gray-900 dark:text-white">11. Contact</h2>
      <p>
        Questions about privacy:{" "}
        <a href="mailto:sushihanabiltd@gmail.com" className="text-red-600 hover:underline">sushihanabiltd@gmail.com</a>
        {" "}or visit our <Link href="/contact" className="text-red-600 hover:underline">Contact</Link> page.
      </p>
    </LegalPage>
  );
}

export default PrivacyPolicy;
