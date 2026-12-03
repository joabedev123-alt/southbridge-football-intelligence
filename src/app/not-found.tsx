import Link from "next/link";

export default function NotFound() {
  return (
    <main className="section">
      <div className="container">
        <h1 className="section-title">404</h1>
        <p className="section-body">Page not found.</p>
        <p style={{ marginTop: "1.5rem" }}>
          <Link href="/" style={{ color: "var(--color-gold)" }}>
            Southbridge Football Intelligence
          </Link>
        </p>
      </div>
    </main>
  );
}
