import type { Metadata } from "next";
import Link from "next/link";
import AppShell from "@/components/AppShell";

export const metadata: Metadata = {
  title: "Getting started",
  description: "Set up Freighter and make your first Tala Send Testnet transfer.",
};

export default function GuidePage() {
  return (
    <AppShell active="guide" section="Resources" title="Getting started">
      <section className="page-heading guide-heading">
        <div>
          <p className="eyebrow">Getting started</p>
          <h1>Set up your first transfer</h1>
          <p className="page-description">
            Everything you need to connect Freighter, get test XLM, and verify
            a payment on Stellar Testnet.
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
                <h3>Switch to Stellar Testnet</h3>
                <p>
                  Open Freighter&apos;s network selector and choose Testnet before
                  connecting. Tala Send will stop the connection if the network is wrong.
                </p>
                <div className="network-example">
                  <span><i /> Testnet</span>
                  <small>Selected network</small>
                </div>
              </div>
            </li>
            <li>
              <span className="guide-step-number">03</span>
              <div>
                <h3>Add test funds and send</h3>
                <p>
                  Use Friendbot inside Tala Send if your account needs test XLM,
                  then enter a recipient and review the transaction in Freighter.
                </p>
                <Link href="/send">Go to Send money <span aria-hidden="true">→</span></Link>
              </div>
            </li>
          </ol>
        </section>

        <aside className="guide-sidebar">
          <section className="testnet-note">
            <span className="guide-star" aria-hidden="true">✦</span>
            <p className="panel-kicker panel-kicker-light">About Testnet</p>
            <h2>Safe to explore. Not real money.</h2>
            <p>
              Test XLM has no monetary value. Testnet is a separate network for
              learning and development, and its data may be reset.
            </p>
          </section>

          <section className="troubleshooting-panel">
            <div className="guide-section-head">
              <p className="panel-kicker">Quick checks</p>
              <h2>If connection is not working</h2>
            </div>
            <ul>
              <li><span>1</span>Confirm the Freighter extension is unlocked.</li>
              <li><span>2</span>Check that Testnet is selected in Freighter.</li>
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
              <strong>Verify a Testnet transaction</strong>
            </div>
            <span aria-hidden="true">↗</span>
          </a>
        </aside>
      </div>
    </AppShell>
  );
}
