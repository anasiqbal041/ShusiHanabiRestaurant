/**
 * Single source of truth for verified business information.
 * Everything here was already published on the existing site — do not add
 * claims (awards, reviews, stats, delivery) that the business has not confirmed.
 */
export const BUSINESS = {
  name: "Sushi Hanabi",
  legalName: "Sushi Hanabi Ltd",
  tagline: "Japanese restaurant · Canary Wharf, London E14",
  phoneDisplay: "020 7987 7621",
  phoneHref: "tel:+442079877621",
  phoneE164: "+442079877621",
  whatsappHref: "https://wa.me/442079877621",
  email: "sushihanabiltd@gmail.com",
  address: {
    street: "123 Meridian Place",
    locality: "London",
    region: "England",
    postcode: "E14 9FF",
    country: "GB",
    area: "Canary Wharf",
  },
  geo: { lat: 51.4968, lng: -0.0156 },
  mapsUrl: "https://maps.google.com/?q=123+Meridian+Place+London+E14+9FF",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=123+Meridian+Place+London+E14+9FF",
  mapsEmbed:
    "https://maps.google.com/maps?q=123%20Meridian%20Place%20London%20E14%209FF&t=&z=16&ie=UTF8&iwloc=&output=embed",
  facebook: "https://www.facebook.com/share/1FkDqTkR2m/?mibextid=wwXIfr",
  menuPdf: "/menudownload/menu.pdf",
};

export const ADDRESS_ONE_LINE = `${BUSINESS.address.street}, ${BUSINESS.address.locality} ${BUSINESS.address.postcode}`;

/** Opening hours as published on the existing site (footer, contact page and structured data). */
export const OPENING_HOURS = [
  { label: "Monday – Thursday", short: "Mon – Thu", days: [1, 2, 3, 4], opens: "11:00", closes: "22:00", schemaDays: ["Monday", "Tuesday", "Wednesday", "Thursday"] },
  { label: "Friday – Saturday", short: "Fri – Sat", days: [5, 6], opens: "11:00", closes: "23:00", schemaDays: ["Friday", "Saturday"] },
  { label: "Sunday", short: "Sunday", days: [0], opens: "12:00", closes: "21:00", schemaDays: ["Sunday"] },
];

/** Hours for a JS day index (0 = Sunday), or null. */
export function hoursForDay(day) {
  return OPENING_HOURS.find((h) => h.days.includes(day)) || null;
}

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/menu/", label: "Menu" },
  {
    href: "/about/",
    label: "About",
    children: [
      { href: "/about/", label: "About us" },
      { href: "/our-story/", label: "Our story" },
      { href: "/our-team/", label: "Our team" },
      { href: "/gallery/", label: "Gallery" },
      { href: "/testimonials/", label: "Reviews" },
    ],
  },
  { href: "/contact/", label: "Contact" },
];
