'use client';
import { useContext, useRef, useState } from "react";
import Link from "next/link";
import { Store, cartItemKey } from "@/lib/store";
import api from "@/lib/axios";
import { cartTotals, formatGBP, unitPrice } from "@/lib/cart";
import { verifiedDishImage } from "@/lib/menuImages";
import { absoluteAsset } from "@/lib/seo";
import { savePendingOrder } from "@/lib/pendingOrder";
import { track } from "@/lib/track";
import { ONLINE_OFFER } from "@/lib/promo";
import { BUSINESS, ADDRESS_ONE_LINE } from "@/lib/site";
import DishImage from "@/components/ui/DishImage";
import Icon from "@/components/ui/Icon";
import CheckoutSteps from "@/components/checkout/CheckoutSteps";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function normalisePhone(raw) {
  return String(raw || "").replace(/[\s().-]/g, "");
}

function validate(form) { 
  const errors = {};
  if (form.name.trim().length < 2) errors.name = "Please enter your full name.";
  const phone = normalisePhone(form.phone);
  if (!phone) errors.phone = "Please enter a phone number so we can reach you about your order.";
  else if (!/^(?:\+44|0044|0)\d{9,10}$/.test(phone)) errors.phone = "Please enter a valid UK phone number, e.g. 07123 456789.";
  if (!form.email.trim()) errors.email = "Please enter your email for your order confirmation.";
  else if (!EMAIL_RE.test(form.email.trim())) errors.email = "Please check your email address.";
  if (form.address.length > 500) errors.address = "Please keep your note under 500 characters.";
  return errors;
}

function friendlyError(error) {
  if (error?.code === "ECONNABORTED") return "The payment service took too long to respond. Please try again.";
  if (error?.message === "Network Error") return "We couldn't connect to our ordering system. Please check your connection and try again.";
  const status = error?.response?.status;
  const msg = error?.response?.data?.message;
  if (status === 400 && msg) return msg;
  return "We couldn't start the secure payment just now. Please try again in a moment, or call us to order.";
}

function Field({ id, label, error, hint, children }) {
  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="field-error" role="alert">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

function SummaryList({ cart }) {
  return (
    <ul className="space-y-4">
      {cart.map((item) => {
        const unit = unitPrice(item.price);
        return (
          <li key={cartItemKey(item)} className="flex items-center gap-3">
            <div className="relative">
              <DishImage name={item.name} sources={[verifiedDishImage(item.name), item.image]} className="h-14 w-14 rounded-lg" />
              <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-charcoal px-1 text-[11px] font-bold text-ivory dark:bg-ivory dark:text-charcoal">
                {item.quantity}
              </span>
            </div>
            <span className="min-w-0 flex-1 text-sm leading-snug">{item.name}</span>
            <span className="text-sm font-medium tabular-nums">{formatGBP(unit * item.quantity)}</span>
          </li>
        );
      })}
    </ul>
  );
}

function Checkout() {
  const { state, ready } = useContext(Store);
  const { cart } = state;
  const { count, subtotal } = cartTotals(cart);
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [summaryOpen, setSummaryOpen] = useState(false);
  const submitting = useRef(false);
  const formRef = useRef(null);
  const [form, setForm] = useState({ name: "", phone: "", email: "", address: "" });

  const onChange = (e) => {
    const next = { ...form, [e.target.name]: e.target.value };
    setForm(next);
    if (touched[e.target.name]) setErrors(validate(next));
  };
  const onBlur = (e) => {
    setTouched((t) => ({ ...t, [e.target.name]: true }));
    setErrors(validate(form));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting.current) return; // prevent double submission
    setSubmitError("");

    const found = validate(form);
    setErrors(found);
    setTouched({ name: true, phone: true, email: true, address: true });
    if (Object.keys(found).length) {
      const first = formRef.current?.querySelector(`[name="${Object.keys(found)[0]}"]`);
      first?.focus();
      return;
    }
    if (cart.length === 0) return;

    submitting.current = true;
    setLoading(true);
    try {
      // Payload contract unchanged from the original integration (see backend orderController.createCheckout).
      const payload = {
        customer: {
          name: form.name.trim(),
          phone: normalisePhone(form.phone),
          email: form.email.trim(),
          address: form.address.trim()
            ? `Collection. Note: ${form.address.trim()}`
            : "Collection — 123 Meridian Place, London E14 9FF",
        },
        items: cart.map((item) => ({
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          image: absoluteAsset(item.image),
          categoryId: item.categoryId,
          itemId: item.itemId || item.id,
        })),
      };

      const { data } = await api.post("/orders/create-checkout", payload);

      if (!data?.success || !data?.url || data.demoMode) {
        throw Object.assign(new Error("Online card payment is temporarily unavailable."), { userFacing: true });
      }

      if (data.orderId) savePendingOrder(data.orderId, subtotal);
      track("InitiateCheckout", { value: subtotal, currency: "GBP", num_items: count });
      // Keep the button locked while the browser navigates to Stripe.
      window.location.assign(data.url);
    } catch (error) {
      console.error("Checkout error:", error);
      setSubmitError(error?.userFacing ? error.message : friendlyError(error));
      submitting.current = false;
      setLoading(false);
    }
  };

  if (!ready) {
    return (
      <section className="min-h-[70vh] bg-page pt-chrome">
        <div className="container py-16">
          <div className="h-64 animate-pulse rounded-3xl bg-fg/[0.05]" aria-busy="true" />
        </div>
      </section>
    );
  }

  if (cart.length === 0) {
    return (
      <section className="min-h-[70vh] bg-page pt-chrome">
        <div className="container py-16 text-center">
          <h1 className="display-md">Your basket is empty</h1>
          <p className="mt-3 text-muted">Add a few dishes before checking out.</p>
          <Link href="/menu/" className="btn-primary mt-7">
            Browse the menu
          </Link>
        </div>
      </section>
    );
  }

  const describedBy = (name) => (errors[name] && touched[name] ? `${name}-error` : undefined);
  const invalid = (name) => (errors[name] && touched[name] ? "true" : undefined);

  return (
    <section className="bg-page pt-chrome">
      <div className="container pb-20 pt-8 sm:pt-12">
        <CheckoutSteps current={1} />
        <h1 className="display-lg mt-8">Checkout</h1>
        <p className="mt-2 text-muted">Enter your details, then pay securely by card on Stripe&apos;s checkout page.</p>

        {/* Mobile order summary toggle */}
        <div className="mt-6 rounded-2xl border border-line/10 bg-surface lg:hidden">
          <button
            type="button"
            onClick={() => setSummaryOpen((v) => !v)}
            className="flex w-full items-center justify-between px-5 py-4 text-left"
            aria-expanded={summaryOpen}
            aria-controls="mobile-summary"
          >
            <span className="flex items-center gap-2 text-sm font-semibold">
              <Icon name="bag" className="h-4 w-4 text-vermilion" />
              {summaryOpen ? "Hide" : "Show"} order summary ({count})
              <Icon name="chevronDown" className={`h-4 w-4 transition ${summaryOpen ? "rotate-180" : ""}`} />
            </span>
            <span className="font-semibold tabular-nums">{formatGBP(subtotal)}</span>
          </button>
          {summaryOpen && (
            <div id="mobile-summary" className="border-t border-line/10 px-5 py-4">
              <SummaryList cart={cart} />
              <Link href="/cart/" className="mt-4 inline-block text-sm font-semibold text-vermilion">
                Edit basket
              </Link>
            </div>
          )}
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:gap-10">
          <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-6 lg:col-span-7 xl:col-span-8">
            <div className="rounded-3xl border border-line/10 bg-surface p-5 sm:p-8">
              <div className="flex items-start gap-3 rounded-2xl bg-vermilion/[0.07] p-4">
                <Icon name="store" className="mt-0.5 h-5 w-5 flex-shrink-0 text-vermilion" />
                <div className="text-sm">
                  <p className="font-semibold text-fg">Collection order</p>
                  <p className="mt-0.5 text-muted">
                    Collect from Sushi Hanabi, {ADDRESS_ONE_LINE}.{" "}
                    <a href={BUSINESS.directionsUrl} target="_blank" rel="noopener noreferrer" className="font-medium text-vermilion">
                      Directions
                    </a>
                  </p>
                </div>
              </div>

              <h2 className="mt-8 font-display text-2xl">Your details</h2>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <Field id="name" label="Full name" error={touched.name && errors.name}>
                    <input id="name" name="name" autoComplete="name" value={form.name} onChange={onChange} onBlur={onBlur} className="field" aria-invalid={invalid("name")} aria-describedby={describedBy("name")} required />
                  </Field>
                </div>
                <Field id="phone" label="Mobile number" error={touched.phone && errors.phone} hint="We'll only call if there's a question about your order.">
                  <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="07123 456789" value={form.phone} onChange={onChange} onBlur={onBlur} className="field" aria-invalid={invalid("phone")} aria-describedby={describedBy("phone") || "phone-hint"} required />
                </Field>
                <Field id="email" label="Email" error={touched.email && errors.email} hint="Your Stripe receipt is sent here.">
                  <input id="email" name="email" type="email" inputMode="email" autoComplete="email" placeholder="you@example.com" value={form.email} onChange={onChange} onBlur={onBlur} className="field" aria-invalid={invalid("email")} aria-describedby={describedBy("email") || "email-hint"} required />
                </Field>
                <div className="sm:col-span-2">
                  <Field id="address" label="Order note (optional)" error={touched.address && errors.address} hint="Allergies, preferred collection time or anything we should know.">
                    <textarea id="address" name="address" rows={3} maxLength={500} placeholder="e.g. Collecting at 18:30 · no sesame please" value={form.address} onChange={onChange} onBlur={onBlur} className="field resize-none" aria-invalid={invalid("address")} aria-describedby={describedBy("address") || "address-hint"} />
                  </Field>
                </div>
              </div>
            </div>

            {submitError && (
              <div className="flex gap-3 rounded-2xl border border-vermilion/30 bg-vermilion/[0.06] p-4 text-sm" role="alert">
                <Icon name="alert" className="mt-0.5 h-5 w-5 flex-shrink-0 text-vermilion" />
                <div>
                  <p className="font-semibold text-fg">Payment couldn&apos;t start</p>
                  <p className="mt-0.5 text-muted">{submitError}</p>
                  <p className="mt-2 text-muted">
                    You have not been charged. Prefer to order by phone? Call{" "}
                    <a href={BUSINESS.phoneHref} className="font-semibold text-vermilion">
                      {BUSINESS.phoneDisplay}
                    </a>
                    .
                  </p>
                </div>
              </div>
            )}

            <div className="rounded-3xl border border-line/10 bg-surface p-5 sm:p-8">
              <h2 className="font-display text-2xl">Payment</h2>
              <p className="mt-2 text-sm text-muted">
                You&apos;ll be taken to Stripe&apos;s secure checkout to pay by card. Sushi Hanabi never sees or stores
                your card details.
              </p>
              <button type="submit" disabled={loading} className="btn-primary mt-6 min-h-[58px] w-full text-base" aria-busy={loading}>
                {loading ? (
                  <>
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-ivory/40 border-t-ivory" aria-hidden="true" />
                    Opening secure payment…
                  </>
                ) : (
                  <>
                    <Icon name="lock" className="h-4 w-4" />
                    Pay {formatGBP(subtotal)} securely
                  </>
                )}
              </button>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <Icon name="lock" className="h-3.5 w-3.5" /> Encrypted by Stripe
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Icon name="card" className="h-3.5 w-3.5" /> Debit &amp; credit cards
                </span>
                <span>Prices in GBP</span>
              </div>
              <p className="mt-4 text-center text-xs text-muted">
                By placing your order you agree to our{" "}
                <Link href="/terms/" className="underline underline-offset-2 hover:text-vermilion">
                  Terms
                </Link>{" "}
                and{" "}
                <Link href="/privacy-policy/" className="underline underline-offset-2 hover:text-vermilion">
                  Privacy Policy
                </Link>
                .
              </p>
            </div>
          </form>

          <aside className="hidden lg:col-span-5 lg:block xl:col-span-4">
            <div className="rounded-3xl border border-line/10 bg-surface p-6 lg:sticky lg:top-[calc(var(--site-chrome-h)+24px)]">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-2xl">Your order</h2>
                <Link href="/cart/" className="text-sm font-semibold text-vermilion hover:underline">
                  Edit
                </Link>
              </div>
              <div className="mt-5">
                <SummaryList cart={cart} />
              </div>
              <dl className="mt-6 space-y-3 border-t border-line/10 pt-5 text-[15px]">
                <div className="flex justify-between">
                  <dt className="text-muted">Subtotal</dt>
                  <dd className="tabular-nums">{formatGBP(subtotal)}</dd>
                </div>
                {ONLINE_OFFER.active && (
                  <div className="flex justify-between gap-4 text-vermilion">
                    <dt>{ONLINE_OFFER.percent}% online offer</dt>
                    <dd className="text-right text-sm">{ONLINE_OFFER.redemption}</dd>
                  </div>
                )}
                <div className="flex justify-between">
                  <dt className="text-muted">Collection</dt>
                  <dd>Free</dd>
                </div>
                <div className="flex items-baseline justify-between border-t border-line/10 pt-4">
                  <dt className="font-semibold">Total</dt>
                  <dd className="text-2xl font-semibold tabular-nums">{formatGBP(subtotal)}</dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default Checkout;
