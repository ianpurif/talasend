import Link from "next/link";
import TalaMark from "@/components/TalaMark";

export default function NotFound() {
  return (
    <main className="not-found-page">
      <header>
        <Link href="/" aria-label="Tala Send home"><TalaMark /></Link>
      </header>
      <div className="not-found-content">
        <span className="not-found-code">404</span>
        <p className="panel-kicker">Page not found</p>
        <h1>This route went off ledger.</h1>
        <p>
          The page you requested does not exist. Return to Tala Send or open the
          payment workspace.
        </p>
        <div className="not-found-actions">
          <Link className="primary-cta" href="/">Return home</Link>
          <Link className="secondary-cta" href="/send">Open the app</Link>
        </div>
      </div>
      <p className="not-found-network"><i /> Stellar Testnet</p>
    </main>
  );
}
