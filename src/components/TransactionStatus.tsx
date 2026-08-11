"use client";

import { getStellarExpertUrl } from "@/lib/stellar";

interface TransactionStatusProps {
  status: "idle" | "signing" | "submitting" | "success" | "error";
  txHash?: string;
  error?: string;
  onDismiss?: () => void;
}

export default function TransactionStatus({
  status,
  txHash,
  error,
  onDismiss,
}: TransactionStatusProps) {
  if (status === "idle") return null;

  if (status === "signing" || status === "submitting") {
    const isSigning = status === "signing";
    return (
      <div className="transaction-status transaction-status-processing" role="status">
        <span className="status-spinner" aria-hidden="true" />
        <div>
          <strong>{isSigning ? "Waiting for your approval" : "Sending to Stellar"}</strong>
          <p>
            {isSigning
              ? "Review the destination and amount in Freighter, then approve the transaction."
              : "Your signed transaction is being submitted to Stellar Testnet."}
          </p>
        </div>
      </div>
    );
  }

  if (status === "success" && txHash) {
    return (
      <div className="transaction-status transaction-status-success" role="status">
        <span className="status-symbol" aria-hidden="true">✓</span>
        <div className="transaction-status-copy">
          <strong>Transfer complete</strong>
          <p>The transaction is now recorded on Stellar Testnet.</p>
          <a
            href={getStellarExpertUrl(txHash)}
            target="_blank"
            rel="noreferrer"
          >
            View transaction <span aria-hidden="true">↗</span>
          </a>
        </div>
        {onDismiss && (
          <button type="button" onClick={onDismiss} aria-label="Dismiss transfer result">×</button>
        )}
      </div>
    );
  }

  return (
    <div className="transaction-status transaction-status-error" role="alert">
      <span className="status-symbol" aria-hidden="true">!</span>
      <div className="transaction-status-copy">
        <strong>Transfer was not completed</strong>
        <p>{error || "Something interrupted the transaction."}</p>
      </div>
      {onDismiss && (
        <button type="button" onClick={onDismiss} aria-label="Dismiss transfer error">×</button>
      )}
    </div>
  );
}
