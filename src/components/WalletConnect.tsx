"use client";

import { useState } from "react";
import TalaMark from "./TalaMark";

interface WalletConnectProps {
  address: string | null;
  balance: string | null;
  spendableBalance: string | null;
  minimumBalance: string | null;
  isConnecting: boolean;
  isConnected: boolean;
  error: string | null;
  onConnect: () => void;
  onDisconnect: () => void;
  onClearError: () => void;
}

function truncateAddress(address: string) {
  return `${address.slice(0, 7)}…${address.slice(-7)}`;
}

export default function WalletConnect({
  address,
  balance,
  spendableBalance,
  minimumBalance,
  isConnecting,
  isConnected,
  error,
  onConnect,
  onDisconnect,
  onClearError,
}: WalletConnectProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    if (!address) return;
    await navigator.clipboard.writeText(address);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  const formattedBalance = balance
    ? Number(balance).toLocaleString(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 4,
      })
    : "0.00";
  const formattedSpendable = spendableBalance
    ? Number(spendableBalance).toLocaleString(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 4,
      })
    : "0.00";
  const formattedMinimum = minimumBalance
    ? Number(minimumBalance).toLocaleString(undefined, {
        maximumFractionDigits: 4,
      })
    : "0";

  return (
    <section className={`wallet-panel ${isConnected ? "wallet-panel-connected" : ""}`}>
      {!isConnected ? (
        <div className="connect-layout">
          <div className="connect-copy">
            <TalaMark compact />
            <div>
              <p className="panel-kicker">Your wallet</p>
              <h2>Connect to start a transfer</h2>
              <p>
                Tala Send reads your public address and balance. Transaction
                approval always stays inside Freighter.
              </p>
            </div>
          </div>

          <div className="connect-action">
            <button
              type="button"
              className="product-button product-button-primary"
              onClick={onConnect}
              disabled={isConnecting}
            >
              {isConnecting ? (
                <>
                  <span className="button-spinner" aria-hidden="true" />
                  Waiting for Freighter
                </>
              ) : (
                <>
                  Connect Freighter
                  <span aria-hidden="true">→</span>
                </>
              )}
            </button>
            <p>No password or secret key is shared.</p>
          </div>
        </div>
      ) : (
        <div className="balance-layout">
          <div className="balance-main">
            <div className="balance-heading">
              <div>
                <p className="panel-kicker panel-kicker-light">Available to send</p>
                <div className="balance-value">
                  <strong>{formattedSpendable}</strong>
                  <span>XLM</span>
                </div>
              </div>
              <span className="wallet-live-status">
                <i /> Connected
              </span>
            </div>
            <p className="balance-note">
              Total {formattedBalance} XLM · {formattedMinimum} XLM minimum balance
            </p>
          </div>

          <div className="wallet-identity">
            <p className="panel-kicker">Connected account</p>
            <button
              type="button"
              className="address-button"
              onClick={handleCopy}
              aria-label="Copy connected Stellar address"
            >
              <code>{address ? truncateAddress(address) : ""}</code>
              <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
            </button>
            <div className="wallet-identity-footer">
              <span><i /> Stellar network</span>
              <button type="button" onClick={onDisconnect}>Disconnect</button>
            </div>
          </div>
        </div>
      )}

      {error && (
        <div className="inline-alert inline-alert-error" role="alert">
          <span className="alert-symbol" aria-hidden="true">!</span>
          <div>
            <strong>Wallet connection needs attention</strong>
            <p>{error}</p>
          </div>
          <button type="button" onClick={onClearError} aria-label="Dismiss wallet error">×</button>
        </div>
      )}
    </section>
  );
}
