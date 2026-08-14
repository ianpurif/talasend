"use client";

import { useState } from "react";
import { toast } from "sonner";
import { signTransactionXdr } from "@/lib/freighter";
import {
  buildPaymentTransaction,
  isValidStellarAddress,
  submitSignedTransaction,
} from "@/lib/stellar";
import TransactionStatus from "./TransactionStatus";

export interface CompletedTransfer {
  amount: string;
  recipient: string;
  hash: string;
}

interface PaymentFormProps {
  senderAddress: string;
  spendableBalance: string;
  minimumBalance: string;
  onTransactionSuccess: (transfer: CompletedTransfer) => void | Promise<void>;
}

type TxStatus = "idle" | "signing" | "submitting" | "success" | "error";
type FormStep = "details" | "review";

export default function PaymentForm({
  senderAddress,
  spendableBalance,
  minimumBalance,
  onTransactionSuccess,
}: PaymentFormProps) {
  const [recipient, setRecipient] = useState("");
  const [amount, setAmount] = useState("");
  const [txStatus, setTxStatus] = useState<TxStatus>("idle");
  const [txHash, setTxHash] = useState("");
  const [txError, setTxError] = useState("");
  const [formStep, setFormStep] = useState<FormStep>("details");
  const [fieldErrors, setFieldErrors] = useState<{
    recipient?: string;
    amount?: string;
  }>({});

  const maxSendable = Math.max(0, Number(spendableBalance));
  const isProcessing = txStatus === "signing" || txStatus === "submitting";

  const validateForm = () => {
    const errors: { recipient?: string; amount?: string } = {};

    if (!recipient.trim()) {
      errors.recipient = "Enter the recipient's Stellar address.";
    } else if (!isValidStellarAddress(recipient.trim())) {
      errors.recipient = "Use a valid public address beginning with G.";
    } else if (recipient.trim() === senderAddress) {
      errors.recipient = "Choose an account other than your connected wallet.";
    }

    if (!amount.trim()) {
      errors.amount = "Enter an amount to send.";
    } else {
      const numericAmount = Number(amount);
      if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
        errors.amount = "Enter an amount greater than zero.";
      } else if (amount.includes(".") && amount.split(".")[1].length > 7) {
        errors.amount = "XLM supports up to 7 decimal places.";
      } else if (numericAmount > maxSendable) {
        errors.amount = `You can send up to ${maxSendable.toFixed(4)} XLM after the account reserve.`;
      }
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handlePaste = async () => {
    try {
      const value = await navigator.clipboard.readText();
      if (value) {
        setRecipient(value.trim());
        setFieldErrors((current) => ({ ...current, recipient: undefined }));
      }
    } catch {
      toast.error("Clipboard access is unavailable. Paste the address manually.");
    }
  };

  const handleDetailsSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!validateForm()) return;

    setTxStatus("idle");
    setTxHash("");
    setTxError("");
    setFormStep("review");
  };

  const handleConfirm = async () => {
    const submittedRecipient = recipient.trim();
    const submittedAmount = amount.trim();
    setTxStatus("signing");
    setTxHash("");
    setTxError("");

    try {
      const xdr = await buildPaymentTransaction(
        senderAddress,
        submittedRecipient,
        submittedAmount
      );
      const signedXdr = await signTransactionXdr(xdr);

      setTxStatus("submitting");
      const hash = await submitSignedTransaction(signedXdr);

      setTxHash(hash);
      setTxStatus("success");
      setRecipient("");
      setAmount("");
      setFieldErrors({});
      setFormStep("details");
      toast.success("Transfer complete");
      await onTransactionSuccess({
        amount: submittedAmount,
        recipient: submittedRecipient,
        hash,
      });
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Transaction failed";
      setTxError(message);
      setTxStatus("error");
      toast.error(message);
    }
  };

  const dismissStatus = () => {
    setTxStatus("idle");
    setTxHash("");
    setTxError("");
  };

  return (
    <section className="transfer-panel">
      <div className="transfer-panel-header">
        <div>
          <p className="panel-kicker">New transfer</p>
          <h2>{formStep === "details" ? "Payment details" : "Review transfer"}</h2>
        </div>
        <span className="secure-signing"><i /> Wallet approval required</span>
      </div>

      {formStep === "details" ? (
      <form className="transfer-form" onSubmit={handleDetailsSubmit} noValidate>
        <div className="form-field">
          <div className="field-heading">
            <label htmlFor="recipient">Recipient address</label>
            <span>Stellar public key</span>
          </div>
          <div className={`address-field ${fieldErrors.recipient ? "field-invalid" : ""}`}>
            <input
              id="recipient"
              type="text"
              value={recipient}
              onChange={(event) => {
                setRecipient(event.target.value);
                setFieldErrors((current) => ({ ...current, recipient: undefined }));
              }}
              placeholder="G..."
              disabled={isProcessing}
              autoComplete="off"
              spellCheck={false}
              aria-invalid={Boolean(fieldErrors.recipient)}
              aria-describedby={fieldErrors.recipient ? "recipient-error" : "recipient-help"}
            />
            <button type="button" onClick={handlePaste} disabled={isProcessing}>Paste</button>
          </div>
          {fieldErrors.recipient ? (
            <p className="field-error" id="recipient-error">{fieldErrors.recipient}</p>
          ) : (
            <p className="field-help" id="recipient-help">The address is checked before the transfer is built.</p>
          )}
        </div>

        <div className="form-field">
          <div className="field-heading">
            <label htmlFor="amount">Amount</label>
            <button
              type="button"
              onClick={() => {
                setAmount(maxSendable.toFixed(4));
                setFieldErrors((current) => ({ ...current, amount: undefined }));
              }}
              disabled={isProcessing || maxSendable <= 0}
            >
              Use max
            </button>
          </div>
          <div className={`amount-field ${fieldErrors.amount ? "field-invalid" : ""}`}>
            <input
              id="amount"
              type="text"
              inputMode="decimal"
              value={amount}
              onChange={(event) => {
                const value = event.target.value;
                if (value === "" || /^\d*\.?\d*$/.test(value)) {
                  setAmount(value);
                  setFieldErrors((current) => ({ ...current, amount: undefined }));
                }
              }}
              placeholder="0.00"
              disabled={isProcessing}
              aria-invalid={Boolean(fieldErrors.amount)}
              aria-describedby={fieldErrors.amount ? "amount-error" : "amount-help"}
            />
            <span>XLM</span>
          </div>
          {fieldErrors.amount ? (
            <p className="field-error" id="amount-error">{fieldErrors.amount}</p>
          ) : (
            <p className="field-help" id="amount-help">
              Available to send: {maxSendable.toLocaleString(undefined, { maximumFractionDigits: 4 })} XLM
            </p>
          )}
        </div>

        <div className="transfer-review">
          <div><span>Network</span><strong>Stellar</strong></div>
          <div><span>Asset</span><strong>Native XLM</strong></div>
          <div><span>Minimum balance</span><strong>{minimumBalance} XLM retained</strong></div>
        </div>

        <button
          className="product-button product-button-primary transfer-submit"
          type="submit"
          disabled={isProcessing}
        >
          {isProcessing ? (
            <>
              <span className="button-spinner" aria-hidden="true" />
              {txStatus === "signing" ? "Review in Freighter" : "Submitting transfer"}
            </>
          ) : (
            <>
              Continue to wallet
              <span aria-hidden="true">→</span>
            </>
          )}
        </button>
      </form>
      ) : (
        <div className="transfer-confirmation">
          <div className="confirmation-amount">
            <span>You are sending</span>
            <strong>{amount} <small>XLM</small></strong>
          </div>
          <dl className="confirmation-details">
            <div>
              <dt>Recipient</dt>
              <dd title={recipient}>{recipient}</dd>
            </div>
            <div>
              <dt>Network</dt>
              <dd>Stellar</dd>
            </div>
            <div>
              <dt>Remaining available</dt>
              <dd>{Math.max(0, maxSendable - Number(amount)).toFixed(4)} XLM</dd>
            </div>
          </dl>
          <p className="confirmation-note">
            Check the recipient carefully. Stellar transfers cannot be reversed.
          </p>
          <div className="confirmation-actions">
            <button
              className="product-button product-button-secondary"
              type="button"
              onClick={() => setFormStep("details")}
              disabled={isProcessing}
            >
              Back
            </button>
            <button
              className="product-button product-button-primary"
              type="button"
              onClick={handleConfirm}
              disabled={isProcessing}
            >
              {isProcessing ? (
                <>
                  <span className="button-spinner" aria-hidden="true" />
                  {txStatus === "signing" ? "Open Freighter" : "Submitting"}
                </>
              ) : (
                "Confirm in Freighter"
              )}
            </button>
          </div>
        </div>
      )}

      <TransactionStatus
        status={txStatus}
        txHash={txHash}
        error={txError}
        onDismiss={dismissStatus}
      />
    </section>
  );
}
