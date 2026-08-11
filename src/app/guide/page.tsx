import type { Metadata } from "next";
import Link from "next/link";
import AppShell from "@/components/AppShell";

export const metadata: Metadata = {
  title: "Getting started",
  description: "Set up Freighter and make your first Tala Send transfer.",
};

export default function GuidePage() {
  return (
    <AppShell active="guide" section="Resources" title="Getting started">
      <section className="page-heading guide-heading">
        <div>
          <p className="eyebrow">Getting started</p>
          <h1>Set up your first transfer</h1>
          <p className="page-description">
            Everything you need to connect Freighter, get XLM, and verify a
            payment on Stellar.
          </p>
        </div>
        <Link className="product-button product-button-primary guide-heading-action" href="/send">
          Open send flow <span aria-hidden="true">→</span>
        </Link>
      </section>

      <div className="guide-layout">
        <section className="guide-steps-panel">
          <div className="guide-section-head">
            <p className="panel-kicker">Setup checklist</p>
            <h2>Three steps, then you&apos;re ready</h2>
          </div>

          <ol className="guide-steps">
            <li>
              <span className="guide-step-number">01</span>
              <div>
                <h3>Install and open Freighter</h3>
                <p>
                  Freighter is the browser wallet Tala Send uses to request your
                  public address and transaction approval.
                </p>
                <a href="https://www.freighter.app/" target="_blank" rel="noreferrer">
                  Get Freighter <span aria-hidden="true">↗</span>
                </a>
              </div>
            </li>
            <li>
              <span className="guide-step-number">02</span>
              <div>
                <h3>Confirm your wallet network</h3>
                <p>
                  Open Freighter&apos;s network selector and choose the network
                  supported by Tala Send before connecting.
                </p>
                <div className="network-example">
                  <span><i /> Stellar</span>
                  <small>Selected network</small>
                </div>
              </div>
            </li>
            <li>
              <span className="guide-step-number">03</span>
              <div>
                <h3>Add funds and send</h3>
                <p>
                  Use Friendbot inside Tala Send if your account needs XLM,
                  then enter a recipient and review the transaction in Freighter.
                </p>
                <Link href="/send">Go to Send money <span aria-hidden="true">→</span></Link>
              </div>
            </li>
          </ol>
        </section>

        <aside className="guide-sidebar">
          <section className="network-note">
            <span className="guide-star" aria-hidden="true">✦</span>
            <p className="panel-kicker panel-kicker-light">Built on Stellar</p>
            <h2>A public record for every transfer.</h2>
            <p>
              Stellar provides a clear transaction record that can be checked
              independently after a payment is submitted.
            </p>
          </section>

          <section className="troubleshooting-panel">
            <div className="guide-section-head">
              <p className="panel-kicker">Quick checks</p>
              <h2>If connection is not working</h2>
            </div>
            <ul>
              <li><span>1</span>Confirm the Freighter extension is unlocked.</li>
              <li><span>2</span>Check that the correct network is selected.</li>
              <li><span>3</span>Approve Tala Send&apos;s connection request.</li>
              <li><span>4</span>Refresh the page after changing networks.</li>
            </ul>
          </section>

          <a
            className="explorer-link-panel"
            href="https://stellar.expert/explorer/testnet"
            target="_blank"
            rel="noreferrer"
          >
            <div>
              <p className="panel-kicker">Network explorer</p>
              <strong>Verify a Stellar transaction</strong>
            </div>
            <span aria-hidden="true">↗</span>
          </a>
        </aside>
      </div>
    </AppShell>
  );
}
