"use client";

import AppShell from "@/components/AppShell";
import FundbotButton from "@/components/FundbotButton";
import PaymentForm from "@/components/PaymentForm";
import WalletConnect from "@/components/WalletConnect";
import { useWallet } from "@/hooks/useWallet";

export default function SendPage() {
  const wallet = useWallet();

  return (
    <AppShell>
      <section className="page-heading">
        <div>
          <p className="eyebrow">Stellar payments</p>
          <h1>Send money</h1>
          <p className="page-description">
            Move test XLM to any Stellar account. You will review every transfer
            in Freighter before it is submitted.
          </p>
        </div>
        <div className="trust-line" aria-label="Transaction assurance">
          <span className="trust-icon" aria-hidden="true">✓</span>
          <span>Signed in your wallet</span>
        </div>
      </section>

      <div className="product-layout">
        <div className="product-primary">
          <WalletConnect
            address={wallet.address}
            balance={wallet.balance}
            isConnecting={wallet.isConnecting}
            isConnected={wallet.isConnected}
            error={wallet.error}
            onConnect={wallet.connect}
            onDisconnect={wallet.disconnect}
            onClearError={wallet.clearError}
          />

          {wallet.isConnected && wallet.address && wallet.balance && (
            <div className="connected-content">
              <PaymentForm
                senderAddress={wallet.address}
                balance={wallet.balance}
                onTransactionSuccess={wallet.refreshBalance}
              />
            </div>
          )}
        </div>

        <aside className="product-secondary" id="activity">
          {wallet.isConnected && wallet.address ? (
            <FundbotButton
              address={wallet.address}
              onFunded={wallet.refreshBalance}
            />
          ) : (
            <div className="support-panel">
              <p className="support-panel-label">Before you begin</p>
              <ol className="setup-list">
                <li>
                  <span>1</span>
                  <p><strong>Open Freighter</strong> and choose Stellar Testnet.</p>
                </li>
                <li>
                  <span>2</span>
                  <p><strong>Connect your wallet</strong> to view your test balance.</p>
                </li>
                <li>
                  <span>3</span>
                  <p><strong>Fund or send</strong> test XLM with wallet approval.</p>
                </li>
              </ol>
            </div>
          )}

          <div className="activity-panel">
            <div className="activity-panel-header">
              <div>
                <p className="support-panel-label">Recent activity</p>
                <p className="activity-subtitle">This session</p>
              </div>
            </div>
            <div className="empty-activity">
              <span aria-hidden="true">↗</span>
              <p>No transfers yet</p>
              <small>Your completed transfers will appear here.</small>
            </div>
          </div>
        </aside>
      </div>
    </AppShell>
  );
}
