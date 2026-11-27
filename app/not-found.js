import Link from "next/link";

export const metadata = {
  title: "Page not found | Sushi Hanabi",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center bg-page pt-chrome">
      <div className="container py-20 text-center">
        <p className="font-jp text-5xl text-vermilion/30" aria-hidden="true">
          花火
        </p>
        <p className="eyebrow eyebrow-center mt-6 justify-center">Error 404</p>
        <h1 className="display-lg mt-4">This page has gone up in smoke</h1>
        <p className="mx-auto mt-4 max-w-md text-muted">
          The page you&apos;re looking for doesn&apos;t exist or has moved. Our menu, however, is right where we left it.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/menu/" className="btn-primary">
            View the menu
          </Link>
          <Link href="/" className="btn-outline">
            Back to home
          </Link>
        </div>
      </div>
    </section>
  );
}
