'use client';
import { useEffect, useState } from "react";
import Icon from "@/components/ui/Icon";
import { BUSINESS, hoursForDay } from "@/lib/site";
import { ONLINE_OFFER } from "@/lib/promo";

/** London weekday (0 = Sunday), independent of the visitor's timezone. */
function londonDay() {
  try {
    const wd = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/London", weekday: "short" }).format(new Date());
    return ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(wd);
  } catch {
    return new Date().getDay();
  }
}

function TopBar() {
  const [today, setToday] = useState(null);

  useEffect(() => {
    const h = hoursForDay(londonDay());
    if (h) setToday(`${h.opens} – ${h.closes}`);
  }, []);

  return (
    <div className="bg-charcoal text-ivory/80">
      <div className="container flex h-9 items-center justify-between gap-4 text-[12px] sm:text-[13px]">
        <a
          href={BUSINESS.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-w-0 items-center gap-1.5 transition hover:text-gold"
        >
          <Icon name="pin" className="h-3.5 w-3.5 flex-shrink-0 text-gold" />
          <span className="truncate">
            <span className="sm:hidden">Meridian Place, London E14</span>
            <span className="hidden sm:inline">123 Meridian Place, Canary Wharf, London E14 9FF</span>
          </span>
        </a>

        <p className="hidden items-center gap-2 lg:flex">
          {ONLINE_OFFER.active ? (
            <span className="font-semibold text-gold">{ONLINE_OFFER.percent}% OFF online orders</span>
          ) : (
            <span>Order online for collection · Secure card payment</span>
          )}
        </p>

        <div className="flex flex-shrink-0 items-center gap-4">
          {today && (
            <span className="hidden items-center gap-1.5 md:inline-flex">
              <Icon name="clock" className="h-3.5 w-3.5 text-gold" />
              Today {today}
            </span>
          )}
          <a href={BUSINESS.phoneHref} className="inline-flex items-center gap-1.5 font-medium transition hover:text-gold">
            <Icon name="phone" className="h-3.5 w-3.5 text-gold" />
            {BUSINESS.phoneDisplay}
          </a>
        </div>
      </div>
    </div>
  );
}

export default TopBar;
