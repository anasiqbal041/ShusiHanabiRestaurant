function TrustStrip() {
  const items = [
    { t: "Dine in & collection", d: "Meridian Place, E14" },
    { t: "Secure card payments", d: "Stripe · GBP" },
    { t: "Allergen advice", d: "Please ask our team" },
    { t: "Open 7 days", d: "From 11:00" },
  ];

  return (
    <section className="bg-[#1a1512] text-white border-y border-white/10">
      <div className="container mx-auto px-4 py-6 md:py-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5">
          {items.map((item) => (
            <div key={item.t} className="trust-3d text-center md:text-left px-4 py-4 md:px-5">
              <p className="text-sm md:text-base font-semibold tracking-wide">{item.t}</p>
              <p className="text-xs md:text-sm text-brand-gold mt-1">{item.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TrustStrip;
