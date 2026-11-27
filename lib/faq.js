import { BUSINESS, OPENING_HOURS, ADDRESS_ONE_LINE } from "./site";

const hoursText = OPENING_HOURS.map((h) => `${h.label} ${h.opens}–${h.closes}`).join("; ");

/**
 * Answers use only information already published by the business
 * (address, phone, hours, collection-only online ordering, Stripe card payments).
 */
export const FAQS = [
  {
    q: "Where is Sushi Hanabi?",
    a: `Sushi Hanabi is a Japanese sushi restaurant at ${ADDRESS_ONE_LINE}, in the Canary Wharf area of East London.`,
  },
  {
    q: "What are Sushi Hanabi's opening hours?",
    a: `${hoursText}.`,
  },
  {
    q: "Can I order sushi online for collection?",
    a: `Yes. Add dishes to your basket on our menu, enter your details and pay securely by card with Stripe. Online orders are for collection from ${ADDRESS_ONE_LINE}.`,
  },
  {
    q: "Do you offer delivery?",
    a: `Our website takes online orders for collection only. For anything else, please call us on ${BUSINESS.phoneDisplay}.`,
  },
  {
    q: "How do I pay for an online order?",
    a: "Online orders are paid by credit or debit card through Stripe's secure checkout, in pounds sterling (GBP). We never see or store your card details.",
  },
  {
    q: "Can I dine in?",
    a: `Yes — Sushi Hanabi offers dine-in as well as collection. Online table booking isn't available, so please call ${BUSINESS.phoneDisplay} with any questions before you visit.`,
  },
  {
    q: "Do you have allergen information?",
    a: `Allergen information is available on request. Please tell us about any allergies or intolerances in your order note, or call ${BUSINESS.phoneDisplay} before ordering.`,
  },
  {
    q: "What's on the menu?",
    a: "Nigiri, sashimi, maki and hosomaki, uramaki and crunch rolls, temaki hand rolls, futo maki, don rice bowls, bento boxes, set platters, starters such as edamame, gyoza and miso soup, and soft drinks.",
  },
];
