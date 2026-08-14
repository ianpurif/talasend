"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import AppShell from "@/components/AppShell";
import FundbotButton from "@/components/FundbotButton";
import type { CompletedTransfer } from "@/components/PaymentForm";
import WalletConnect from "@/components/WalletConnect";
import { useWallet } from "@/hooks/useWallet";
import { getStellarExpertUrl } from "@/lib/links";

const PaymentForm = dynamic(() => import("@/components/PaymentForm"), {
  loading: () => (
    <div className="loading-card loading-form-card" aria-label="Loading transfer form" role="status">
      <span className="skeleton skeleton-line-short" />
      <span className="skeleton skeleton-field" />
      <span className="skeleton skeleton-field skeleton-field-large" />
      <span className="skeleton skeleton-button" />
    </div>
  ),
});

interface SessionTransfer extends CompletedTransfer {
  completedAt: string;
}

const ACTIVITY_STORAGE_KEY = "tala-send:recent-activity";
const MAX_ACTIVITY_ITEMS = 10;

function shortAddress(address: string) {
  return `${address.slice(0, 5)}…${address.slice(-5)}`;
}

export default function SendPage() {
  const wallet = useWallet();
  const [transfers, setTransfers] = useState<SessionTransfer[]>([]);

  useEffect(() => {
    try {
      const storedTransfers = JSON.parse(
        window.sessionStorage.getItem(ACTIVITY_STORAGE_KEY) ?? "[]"
      );
      if (Array.isArray(storedTransfers)) {
        setTransfers(
          storedTransfers
            .filter(
              (transfer): transfer is SessionTransfer =>
                typeof transfer?.amount === "string" &&
                typeof transfer?.recipient === "string" &&
                typeof transfer?.hash === "string" &&
                typeof transfer?.completedAt === "string"
            )
            .slice(0, MAX_ACTIVITY_ITEMS)
        );
      }
    } catch {
      window.sessionStorage.removeItem(ACTIVITY_STORAGE_KEY);
    }
  }, []);

  const handleTransactionSuccess = async (transfer: CompletedTransfer) => {
    setTransfers((current) => {
      const updatedTransfers = [
        { ...transfer, completedAt: new Date().toISOString() },
        ...current,
      ].slice(0, MAX_ACTIVITY_ITEMS);
      window.sessionStorage.setItem(
        ACTIVITY_STORAGE_KEY,
        JSON.stringify(updatedTransfers)
      );
      return updatedTransfers;
    });
    await wallet.refreshBalance();
  };

  const clearActivity = () => {
    window.sessionStorage.removeItem(ACTIVITY_STORAGE_KEY);
    setTransfers([]);
  };

  return (
    <AppShell>
      <section className="page-heading">
        <div>
          <p className="eyebrow">Stellar payments</p>
          <h1>Send money</h1>
          <p className="page-description">
            Move XLM to any Stellar account. You will review every transfer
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
            spendableBalance={wallet.spendableBalance}
            minimumBalance={wallet.minimumBalance}
            isConnecting={wallet.isConnecting}
            isConnected={wallet.isConnected}
            error={wallet.error}
            onConnect={wallet.connect}
            onDisconnect={wallet.disconnect}
            onClearError={wallet.clearError}
          />

          {wallet.isConnected &&
          wallet.address &&
          wallet.spendableBalance !== null &&
          wallet.minimumBalance !== null ? (
            <PaymentForm
              senderAddress={wallet.address}
              spendableBalance={wallet.spendableBalance}
              minimumBalance={wallet.minimumBalance}
              onTransactionSuccess={handleTransactionSuccess}
            />
          ) : (
            <section className="transfer-locked" aria-label="Transfer form unavailable">
              <div className="locked-form-preview" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <div>
                <p className="panel-kicker">Payment details</p>
                <h2>Your transfer form will appear here</h2>
                <p>Connect your wallet to enter a recipient and amount.</p>
              </div>
            </section>
          )}
        </div>

        <aside className="product-secondary" id="activity">
          {wallet.isConnected && wallet.address ? (
            <FundbotButton address={wallet.address} onFunded={wallet.refreshBalance} />
          ) : (
            <div className="support-panel">
              <p className="support-panel-label">Before you begin</p>
              <ol className="setup-list">
                <li><span>1</span><p><strong>Open Freighter</strong> and unlock your wallet.</p></li>
                <li><span>2</span><p><strong>Connect your wallet</strong> to view your available balance.</p></li>
                <li><span>3</span><p><strong>Fund or send</strong> XLM with wallet approval.</p></li>
              </ol>
            </div>
          )}

          <section className="activity-panel">
            <div className="activity-panel-header">
              <div>
                <p className="support-panel-label">Recent activity</p>
                <p className="activity-subtitle">Completed this session</p>
              </div>
              {transfers.length > 0 && (
                <div className="activity-header-actions">
                  <span className="activity-count">{transfers.length}</span>
                  <button type="button" onClick={clearActivity}>Clear</button>
                </div>
              )}
            </div>

            {transfers.length === 0 ? (
              <div className="empty-activity">
                <span aria-hidden="true">↗</span>
                <p>No transfers yet</p>
                <small>Completed transfers will appear here.</small>
              </div>
            ) : (
              <ul className="activity-list">
                {transfers.map((transfer) => (
                  <li key={transfer.hash}>
                    <span className="activity-icon" aria-hidden="true">↗</span>
                    <div>
                      <strong>{Number(transfer.amount).toLocaleString()} XLM</strong>
                      <p>To {shortAddress(transfer.recipient)}</p>
                      <time>{new Date(transfer.completedAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</time>
                    </div>
                    <a
                      href={getStellarExpertUrl(transfer.hash)}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="View transaction on Stellar Expert"
                    >
                      View ↗
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </aside>
      </div>
    </AppShell>
  );
}
