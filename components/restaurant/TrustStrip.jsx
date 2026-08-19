'use client';

const ITEMS = [
  { t: "Dine in & collection", d: "Meridian Place, E14" },
  { t: "Secure card payments", d: "Stripe · GBP" },
  { t: "Allergen advice", d: "Please ask our team" },
  { t: "Open 7 days", d: "From 11:00" },
];

function TrustItem({ item }) {
  return (
    <div className="trust-ticker-item flex items-baseline gap-2 md:gap-3 shrink-0 px-5 md:px-8">
      <span className="text-sm md:text-base font-semibold tracking-wide whitespace-nowrap">
        {item.t}
      </span>
      <span className="text-brand-gold text-xs md:text-sm whitespace-nowrap" aria-hidden="true">
        ·
      </span>
      <span className="text-xs md:text-sm text-brand-gold whitespace-nowrap">{item.d}</span>
      <span className="trust-ticker-dot ml-5 md:ml-8" aria-hidden="true" />
    </div>
  );
}

function TrustStrip() {
  const loop = [...ITEMS, ...ITEMS, ...ITEMS];

  return (
    <section
      className="bg-[#1a1512] text-white border-y border-white/10 overflow-hidden"
      aria-label="Restaurant highlights"
    >
      <div className="trust-ticker py-5 md:py-6">
        <div className="trust-ticker-track">
          {loop.map((item, i) => (
            <TrustItem key={`${item.t}-${i}`} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default TrustStrip;
