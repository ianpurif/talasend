"use client";

import { useEffect } from "react";
import Link from "next/link";
import TalaMark from "@/components/TalaMark";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="error-page">
      <Link className="error-brand" href="/" aria-label="Tala Send home"><TalaMark /></Link>
      <section className="error-panel" role="alert">
        <span className="error-mark" aria-hidden="true">!</span>
        <p className="panel-kicker">Something interrupted the page</p>
        <h1>We could not finish loading Tala Send.</h1>
        <p>
          Your wallet and funds are unaffected. Try loading this page again or
          return to the homepage.
        </p>
        <div className="error-actions">
          <button className="product-button product-button-primary" type="button" onClick={reset}>
            Try again
          </button>
          <Link className="product-button product-button-secondary" href="/">Return home</Link>
        </div>
      </section>
    </main>
  );
}
