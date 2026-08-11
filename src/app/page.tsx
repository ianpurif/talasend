import Link from "next/link";
import TalaMark from "@/components/TalaMark";

function ArrowIcon() {
  return (
    <svg className="button-arrow" viewBox="0 0 20 20" aria-hidden="true">
      <path d="M4.5 10h11M11.5 6l4 4-4 4" />
    </svg>
  );
}

function CheckIcon() {
  return <span className="landing-check" aria-hidden="true">✓</span>;
}

export default function Home() {
  const currentYear = new Date().getFullYear();

  return (
    <div className="landing-page">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="landing-header">
        <div className="landing-container landing-nav">
          <Link href="/" aria-label="Tala Send home">
            <TalaMark />
          </Link>

          <nav className="landing-links" aria-label="Main navigation">
            <a href="#how-it-works">How it works</a>
            <a href="#built-on-stellar">Why Stellar</a>
            <a href="#about-testnet">About Testnet</a>
          </nav>

          <Link className="header-cta" href="/send">
            Open Tala Send
            <ArrowIcon />
          </Link>
        </div>
      </header>

      <main id="main-content">
        <section className="landing-hero">
          <div className="landing-container hero-grid">
            <div className="hero-copy">
              <div className="hero-kicker">
                <span className="hero-kicker-dot" />
                Built on Stellar Testnet
              </div>
              <h1>A clearer way to send on Stellar.</h1>
              <p className="hero-lede">
                Connect Freighter, enter a Stellar address, and review the full
                transfer before you sign. Tala Send keeps every step visible.
              </p>

              <div className="hero-actions">
                <Link className="primary-cta" href="/send">
                  Send test XLM
                  <ArrowIcon />
                </Link>
                <a
                  className="secondary-cta"
                  href="https://stellar.expert/explorer/testnet"
                  target="_blank"
                  rel="noreferrer"
                >
                  View the network
                  <span aria-hidden="true">↗</span>
                </a>
              </div>

              <div className="hero-assurances" aria-label="Product assurances">
                <span><CheckIcon />Non-custodial</span>
                <span><CheckIcon />Wallet-signed</span>
                <span><CheckIcon />Publicly verifiable</span>
              </div>
            </div>

            <div className="product-preview" aria-label="Tala Send transfer preview">
              <div className="preview-topline">
                <div>
                  <span className="preview-label">New transfer</span>
                  <p>Review payment</p>
                </div>
                <div className="preview-network">
                  <span />
                  Testnet
                </div>
              </div>

              <div className="preview-amount">
                <span className="preview-label">You send</span>
                <div className="amount-row">
                  <strong>250.00</strong>
                  <span className="currency-chip">XLM</span>
                </div>
              </div>

              <div className="transfer-route" aria-hidden="true">
                <span className="route-dot route-dot-start" />
                <span className="route-line" />
                <span className="route-star">✦</span>
                <span className="route-line" />
                <span className="route-dot route-dot-end" />
              </div>

              <div className="recipient-row">
                <div className="recipient-avatar">ML</div>
                <div>
                  <span className="preview-label">Recipient</span>
                  <p>Maria L.</p>
                  <code>GCPX…7V2M</code>
                </div>
                <span className="recipient-status">Address verified</span>
              </div>

              <dl className="preview-summary">
                <div>
                  <dt>Network</dt>
                  <dd>Stellar Testnet</dd>
                </div>
                <div>
                  <dt>Network fee</dt>
                  <dd>Shown before signing</dd>
                </div>
                <div className="preview-total">
                  <dt>Recipient gets</dt>
                  <dd>250.00 XLM</dd>
                </div>
              </dl>

              <div className="preview-button">
                Review in Freighter
                <span aria-hidden="true">→</span>
              </div>
              <p className="preview-footnote">
                Your secret key never leaves your wallet.
              </p>
            </div>
          </div>
        </section>

        <section className="landing-principles" aria-label="Product principles">
          <div className="landing-container principle-row">
            <div>
              <strong>01</strong>
              <p>One focused payment flow</p>
            </div>
            <div>
              <strong>02</strong>
              <p>No hidden custody</p>
            </div>
            <div>
              <strong>03</strong>
              <p>Every transfer traceable</p>
            </div>
          </div>
        </section>

        <section className="how-section" id="how-it-works">
          <div className="landing-container how-grid">
            <div className="section-intro">
              <p className="section-kicker">How it works</p>
              <h2>From wallet to ledger in three clear steps.</h2>
              <p>
                Tala Send uses the tools already trusted across the Stellar
                ecosystem, without putting another account between you and your funds.
              </p>
            </div>

            <ol className="steps-list">
              <li>
                <span className="step-number">01</span>
                <div>
                  <h3>Connect Freighter</h3>
                  <p>
                    Approve a read-only connection to your public address and
                    confirm that your wallet is on Testnet.
                  </p>
                </div>
                <span className="step-mark" aria-hidden="true">↗</span>
              </li>
              <li>
                <span className="step-number">02</span>
                <div>
                  <h3>Set the transfer</h3>
                  <p>
                    Add a valid Stellar public address and the amount of test XLM
                    you want to send.
                  </p>
                </div>
                <span className="step-mark" aria-hidden="true">→</span>
              </li>
              <li>
                <span className="step-number">03</span>
                <div>
                  <h3>Review and sign</h3>
                  <p>
                    Freighter shows the transaction for approval. Once submitted,
                    the result can be checked on Stellar Expert.
                  </p>
                </div>
                <span className="step-mark" aria-hidden="true">✓</span>
              </li>
            </ol>
          </div>
        </section>

        <section className="stellar-section" id="built-on-stellar">
          <div className="landing-container stellar-panel">
            <div className="stellar-copy">
              <p className="section-kicker section-kicker-light">Why Stellar</p>
              <h2>Payments should be easy to follow.</h2>
              <p>
                Tala Send builds on Stellar&apos;s public ledger so a transfer is
                more than a success message. It has a verifiable network record.
              </p>
              <a
                href="https://stellar.org/learn/intro-to-stellar"
                target="_blank"
                rel="noreferrer"
              >
                Learn about Stellar <span aria-hidden="true">↗</span>
              </a>
            </div>

            <div className="ledger-visual" aria-label="Example on-chain transaction record">
              <div className="ledger-head">
                <span>Transaction record</span>
                <span className="ledger-status"><i /> Successful</span>
              </div>
              <div className="ledger-route">
                <div>
                  <span>From</span>
                  <strong>GARY…L5QK</strong>
                </div>
                <span className="ledger-arrow" aria-hidden="true">→</span>
                <div>
                  <span>To</span>
                  <strong>GCPX…7V2M</strong>
                </div>
              </div>
              <dl className="ledger-details">
                <div><dt>Amount</dt><dd>250.00 XLM</dd></div>
                <div><dt>Network</dt><dd>Testnet</dd></div>
                <div><dt>Operation</dt><dd>Payment</dd></div>
                <div><dt>Signed by</dt><dd>Sender wallet</dd></div>
              </dl>
              <div className="ledger-hash">
                <span>Transaction hash</span>
                <code>9c70b4e1…ae31f72d</code>
              </div>
            </div>
          </div>
        </section>

        <section className="testnet-section" id="about-testnet">
          <div className="landing-container testnet-grid">
            <p className="section-kicker">Built for learning</p>
            <div>
              <h2>Practice the real flow, without risking real funds.</h2>
              <p>
                Tala Send currently operates only on Stellar Testnet. Test XLM
                has no monetary value, which makes the product a safe place to
                learn wallet connection, transaction signing, and on-chain verification.
              </p>
            </div>
            <Link className="primary-cta testnet-cta" href="/send">
              Try Tala Send
              <ArrowIcon />
            </Link>
          </div>
        </section>

        <section className="closing-section">
          <div className="landing-container closing-inner">
            <div>
              <span className="closing-star" aria-hidden="true"><TalaMark compact /></span>
              <h2>Make your first Stellar transfer.</h2>
            </div>
            <Link className="closing-cta" href="/send">
              Open the app
              <ArrowIcon />
            </Link>
          </div>
        </section>
      </main>

      <footer className="landing-footer">
        <div className="landing-container footer-grid">
          <div>
            <TalaMark />
            <p>A focused interface for sending test XLM on Stellar.</p>
          </div>
          <div className="footer-links">
            <a href="https://www.freighter.app/" target="_blank" rel="noreferrer">Freighter ↗</a>
            <a href="https://stellar.org/" target="_blank" rel="noreferrer">Stellar ↗</a>
            <a href="https://stellar.expert/explorer/testnet" target="_blank" rel="noreferrer">Explorer ↗</a>
          </div>
          <p className="footer-legal">
            © {currentYear} Tala Send<br />Stellar Testnet only
          </p>
        </div>
      </footer>
    </div>
  );
}
