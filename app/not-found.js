import Link from "next/link";

export const metadata = {
  title: "404 | Page Not Found - Sushi Hanabi",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="section-paper pt-32 md:pt-40 pb-20 min-h-[70vh] text-center px-4">
      <p className="text-xs tracking-[0.2em] uppercase text-brand-crimson font-semibold mb-2">
        Error 404
      </p>
      <h1 className="font-display text-4xl md:text-5xl font-semibold text-gray-800 dark:text-white mb-4">
        Page not found
      </h1>
      <p className="text-gray-600 dark:text-gray-300 mb-8 max-w-md mx-auto">
        The page you are looking for does not exist or has moved.
      </p>
      <Link
        href="/"
        className="inline-block bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg font-semibold"
      >
        Back to home
      </Link>
    </section>
  );
}
