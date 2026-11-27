/**
 * Verified, self-hosted dish photography.
 *
 * Why this exists (audit, Nov 2026):
 *  - 49 of 61 image URLs returned by the backend menu API were 404 — Railway's filesystem
 *    is ephemeral, so `/uploads` is wiped on every redeploy. The old card `onError` then
 *    swapped every broken photo for the SAME stock image, which is why the menu looked
 *    repetitive.
 *  - Several surviving backend uploads were attached to the wrong dish (e.g. "Karega Bento"
 *    showed a prawn katsu curry; "California" and "Crunchi Tuna" were swapped).
 *  - Some items pointed at another dish's photo (Tuna Maki → tuna nigiri, Shrimp Gyoza →
 *    vegetable gyoza, Cucumber Maki → avocado maki).
 *
 * Each file in /public/images/menu/ was checked against its dish name and description.
 * Dishes without a verified photo get an elegant placeholder instead of a borrowed image.
 * To add a photo: drop `<slug>.webp` into /public/images/menu/ and add the slug below.
 */

export function dishSlug(name) {
  return String(name || "")
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const VERIFIED = new Set([
  "edamame", "curry", "miso-soup", "vegetable-gyoza", "prawn-tempura-5-pcs",
  "ebi-panko-roll", "red-dragon",
  "karega-bento", "chicken-kastu-bento", "prawn-katsu-curry",
  "california", "crunchi-tuna", "salmon-avocado", "prawn-tempura-roll",
  "tuna-crunch", "prawn-crispy-crunch",
  "salmon-maki", "eel-maki", "avocado-maki",
  "salmon-nigiri-sake", "tuna-nigiri-akami", "sushi-prawn-nigiri", "scallop-nigiri-hotate",
  "grilled-eel-nigiri-unagi", "sweet-shrimp-nigiri-ama-ebi",
  "salmon-sashimi-sake", "grilled-eel-sashimi-unagi", "tuna-sashimi-akami",
  "scallop-sashimi-hotate", "3-sashimi-set-9-pcs",
  "salmon-temaki-sake", "tuna-temaki-akami",
  "salmon-don", "bara-chirashi-don", "unagi-don",
  "soft-shell-crab-roll-6-pcs", "hanabi-special-5-pcs",
  "salmon-set", "salmon-tuna-set", "6-nigiri-sushi-set", "maki-ura-platter-24-pieces",
  "diet-coke", "sprite", "spring-water", "coca-cola", "coca-cola-zero-suger", "vita-coco-water",
]);

/** Verified local photo for a dish name, or null. */
export function verifiedDishImage(name) {
  const slug = dishSlug(name);
  return VERIFIED.has(slug) ? `/images/menu/${slug}.webp` : null;
}
