'use client';
import Link from "next/link";
import LegalPage from "@/components/restaurant/LegalPage";

function TermsOfService() {
  return (
    <LegalPage
      title="Terms of Service | Sushi Hanabi London"
      crumb="Terms of Service"
      path="/terms"
      description="Terms of Service for using Sushi Hanabi website, ordering online and dining at 123 Meridian Place, London E14 9FF."
    >
      <h2 className="font-display text-2xl font-semibold text-gray-900 dark:text-white !mt-0">1. About these terms</h2>
      <p>
        These Terms govern your use of <strong>sushihanabi.uk</strong> and online ordering with Sushi Hanabi Ltd,
        123 Meridian Place, London, E14 9FF. By using the site you agree to these Terms and our{" "}
        <Link href="/privacy-policy" className="text-red-600 hover:underline">Privacy Policy</Link>.
      </p>

      <h2 className="font-display text-2xl font-semibold text-gray-900 dark:text-white">2. Online orders</h2>
      <ul className="list-disc pl-5 space-y-1">
        <li>Prices are shown in GBP and may change without notice.</li>
        <li>Orders are subject to availability and restaurant acceptance.</li>
        <li>Payment is taken securely via Stripe at checkout.</li>
        <li>Collection is from 123 Meridian Place, London E14 9FF unless delivery is arranged.</li>
        <li>Please tell us about allergies when ordering. Full allergen advice is available on request.</li>
      </ul>

      <h2 className="font-display text-2xl font-semibold text-gray-900 dark:text-white">3. Cancellations &amp; refunds</h2>
      <p>
        If you need to cancel or change an order, call <a href="tel:02079877621" className="text-red-600 hover:underline">020 7987 7621</a> as soon as possible.
        Refunds for paid online orders are handled case by case and, where approved, are processed through Stripe.
      </p>

      <h2 className="font-display text-2xl font-semibold text-gray-900 dark:text-white">4. Website content</h2>
      <p>
        Menu items, images and descriptions are for information. We may update the website at any time. You may not
        copy or misuse our content without permission.
      </p>

      <h2 className="font-display text-2xl font-semibold text-gray-900 dark:text-white">5. Acceptable use</h2>
      <p>
        You must not misuse the site (for example attempting to hack, scrape abusively, or place fraudulent orders).
        We may suspend access if we believe these Terms are breached.
      </p>

      <h2 className="font-display text-2xl font-semibold text-gray-900 dark:text-white">6. Liability</h2>
      <p>
        Nothing in these Terms limits liability for death or personal injury caused by negligence, or for fraud.
        Otherwise, our liability for online orders is limited to the amount you paid for the affected order.
      </p>

      <h2 className="font-display text-2xl font-semibold text-gray-900 dark:text-white">7. Governing law</h2>
      <p>
        These Terms are governed by the laws of England and Wales. Courts of England and Wales have exclusive jurisdiction.
      </p>

      <h2 className="font-display text-2xl font-semibold text-gray-900 dark:text-white">8. Contact</h2>
      <p>
        <a href="mailto:sushihanabiltd@gmail.com" className="text-red-600 hover:underline">sushihanabiltd@gmail.com</a>
        {" "}·{" "}
        <Link href="/contact" className="text-red-600 hover:underline">Contact page</Link>
      </p>
    </LegalPage>
  );
}

export default TermsOfService;
