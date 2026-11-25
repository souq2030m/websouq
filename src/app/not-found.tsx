import Link from "next/link";

export default function NotFound() {
  return (
    <main className="souq-container flex min-h-[70vh] flex-col items-center justify-center py-20 text-center">
      <p className="souq-eyebrow">404</p>
      <h1 className="souq-title">Souq — page not found</h1>
      <p className="souq-lead mx-auto">The page you requested is unavailable.</p>
      <Link href="/ar" className="btn btn-primary mt-8">
        منصة سوق / Home
      </Link>
    </main>
  );
}
