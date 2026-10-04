import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <div className="text-center max-w-md">
        <div className="text-6xl font-bold text-primary">404</div>
        <h1 className="mt-4 text-2xl font-bold">Page not found</h1>
        <p className="mt-2 text-text-soft">
          The page you were looking for does not exist.
        </p>
        <Link
          href="/"
          className="inline-block mt-6 bg-accent hover:brightness-95 text-text
                     font-medium px-5 py-3 rounded-xl
                     shadow-[0_4px_14px_rgba(255,201,60,0.35)]
                     transition-all hover:-translate-y-0.5"
        >
          Back to home
        </Link>
      </div>
    </main>
  );
}
