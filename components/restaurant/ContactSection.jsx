'use client';
import { useState } from "react";
import Link from "next/link";
import { toast } from "react-toastify";
import Icon from "@/components/ui/Icon";
import { BUSINESS, OPENING_HOURS } from "@/lib/site";

function MapEmbed() {
  const [show, setShow] = useState(false);
  // Click-to-load: the Google Maps iframe is ~1MB, so it isn't loaded until requested.
  return (
    <div className="relative h-full min-h-[320px] overflow-hidden rounded-3xl border border-line/10 bg-[#E9E2D6] dark:bg-raised">
      {show ? (
        <iframe
          title="Map — Sushi Hanabi, 123 Meridian Place, London E14 9FF"
          src={BUSINESS.mapsEmbed}
          className="absolute inset-0 h-full w-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center">
          <svg viewBox="0 0 400 260" className="absolute inset-0 h-full w-full opacity-[0.35]" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <path d="M0 180 C80 160 120 200 200 170 S320 120 400 140" stroke="#7FA7C4" strokeWidth="22" fill="none" opacity="0.6" />
            <path d="M40 0 L120 260 M260 0 L300 260 M0 80 L400 60 M0 230 L400 210" stroke="#fff" strokeWidth="6" />
            <path d="M180 0 L200 260 M0 120 L400 110" stroke="#fff" strokeWidth="3" />
          </svg>
          <span className="relative inline-flex h-14 w-14 items-center justify-center rounded-full bg-vermilion text-ivory shadow-lift">
            <Icon name="pin" className="h-6 w-6" />
          </span>
          <p className="relative font-display text-2xl text-charcoal">123 Meridian Place, E14 9FF</p>
          <div className="relative flex flex-col gap-2 sm:flex-row">
            <button type="button" onClick={() => setShow(true)} className="btn-dark btn-sm">
              Show map
            </button>
            <a href={BUSINESS.directionsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-sm bg-white text-charcoal hover:bg-ivory">
              Get directions
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

function MessageForm() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "" });
  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Website enquiry from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\n\nMessage:\n${form.message}`
    );
    window.location.href = `mailto:${BUSINESS.email}?subject=${subject}&body=${body}`;
    toast.info(`Your email app should open — please press send. Our address: ${BUSINESS.email}`, { autoClose: 6000 });
  };

  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate={false}>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="c-name" className="field-label">Name</label>
          <input id="c-name" name="name" required autoComplete="name" value={form.name} onChange={onChange} className="field" />
        </div>
        <div>
          <label htmlFor="c-phone" className="field-label">Phone</label>
          <input id="c-phone" name="phone" type="tel" required autoComplete="tel" inputMode="tel" placeholder="07…" value={form.phone} onChange={onChange} className="field" />
        </div>
      </div>
      <div>
        <label htmlFor="c-email" className="field-label">Email</label>
        <input id="c-email" name="email" type="email" required autoComplete="email" value={form.email} onChange={onChange} className="field" />
      </div>
      <div>
        <label htmlFor="c-message" className="field-label">Message</label>
        <textarea id="c-message" name="message" rows={4} required value={form.message} onChange={onChange} className="field resize-none" />
      </div>
      <div className="flex flex-col gap-3 sm:flex-row">
        <button type="submit" className="btn-dark flex-1">
          <Icon name="mail" className="h-4 w-4" /> Send by email
        </button>
        <a
          href={`${BUSINESS.whatsappHref}?text=${encodeURIComponent("Hello Sushi Hanabi, I have a question.")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="btn flex-1 bg-[#1F7A4D] text-white hover:bg-[#19663F]"
        >
          <Icon name="whatsapp" className="h-4 w-4" /> WhatsApp us
        </a>
      </div>
      <p className="text-xs text-muted">The email button opens your email app with your message ready to send.</p>
    </form>
  );
}

export default function ContactSection({ showForm = true, headingAs = "h2" }) {
  const Heading = headingAs;
  return (
    <section id="contact" className="bg-surface py-20 sm:py-24 lg:py-28" aria-labelledby="contact-title" style={{ scrollMarginTop: "var(--site-chrome-h)" }}>
      <div className="container">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="eyebrow">Visit &amp; contact</p>
            <Heading id="contact-title" className="display-lg mt-4 text-balance">
              Find us at Meridian Place
            </Heading>
            <p className="mt-4 text-muted sm:text-lg">
              A short walk from Canary Wharf. Dine in with us, collect your online order, or get in touch.
            </p>

            <address className="mt-8 space-y-5 not-italic">
              <a href={BUSINESS.mapsUrl} target="_blank" rel="noopener noreferrer" className="group flex gap-4">
                <span className="inline-flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-vermilion/10 text-vermilion">
                  <Icon name="pin" className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-muted">Address</span>
                  <span className="mt-0.5 block text-lg text-fg group-hover:text-vermilion">
                    Sushi Hanabi, 123 Meridian Place, London E14 9FF
                  </span>
                </span>
              </a>
              <a href={BUSINESS.phoneHref} className="group flex gap-4">
                <span className="inline-flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-vermilion/10 text-vermilion">
                  <Icon name="phone" className="h-5 w-5" />
                </span>
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-muted">Phone</span>
                  <span className="mt-0.5 block text-lg text-fg group-hover:text-vermilion">{BUSINESS.phoneDisplay}</span>
                </span>
              </a>
              <a href={`mailto:${BUSINESS.email}`} className="group flex gap-4">
                <span className="inline-flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full bg-vermilion/10 text-vermilion">
                  <Icon name="mail" className="h-5 w-5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-muted">Email</span>
                  <span className="mt-0.5 block break-all text-lg text-fg group-hover:text-vermilion">{BUSINESS.email}</span>
                </span>
              </a>
            </address>

            <div className="mt-8 rounded-2xl border border-line/10 bg-page p-5">
              <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-muted">
                <Icon name="clock" className="h-4 w-4 text-vermilion" /> Opening hours
              </h3>
              <dl className="mt-3 space-y-1.5">
                {OPENING_HOURS.map((h) => (
                  <div key={h.label} className="flex justify-between gap-4 text-fg">
                    <dt>{h.label}</dt>
                    <dd className="tabular-nums">
                      {h.opens} – {h.closes}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/menu/" className="btn-primary">
                Order online
              </Link>
              <a href={BUSINESS.directionsUrl} target="_blank" rel="noopener noreferrer" className="btn-outline">
                <Icon name="directions" className="h-4 w-4" /> Directions
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-8 lg:col-span-7">
            <MapEmbed />
            {showForm && (
              <div className="rounded-3xl border border-line/10 bg-page p-6 sm:p-8">
                <h3 className="font-display text-2xl">Send us a message</h3>
                <p className="mb-5 mt-1 text-sm text-muted">For questions about your order, allergens or visiting.</p>
                <MessageForm />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
