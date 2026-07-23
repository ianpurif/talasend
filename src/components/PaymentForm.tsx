"use client";

import { useState } from "react";
import { isValidStellarAddress, buildPaymentTransaction, submitSignedTransaction } from "@/lib/stellar";
import { signTransactionXdr } from "@/lib/freighter";
import TransactionStatus from "./TransactionStatus";
import { toast } from "sonner";

interface PaymentFormProps {
  senderAddress: string;
  balance: string;
  onTransactionSuccess: () => void;
}

type TxStatus = "idle" | "signing" | "submitting" | "success" | "error";

export default function PaymentForm({
  senderAddress,
  balance,
  onTransactionSuccess,
}: PaymentFormProps) {
  const [recipient, setRecipient] = useState("");
  const [amount, setAmount] = useState("");
  const [txStatus, setTxStatus] = useState<TxStatus>("idle");
  const [txHash, setTxHash] = useState("");
  const [txError, setTxError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<{ recipient?: string; amount?: string }>({});

  const validateForm = (): boolean => {
    const errors: { recipient?: string; amount?: string } = {};

    if (!recipient.trim()) {
      errors.recipient = "Recipient address is required";
    } else if (!isValidStellarAddress(recipient.trim())) {
      errors.recipient = "Invalid Stellar address. Must be a 56-character public key starting with G.";
    } else if (recipient.trim() === senderAddress) {
      errors.recipient = "Cannot send to your own address";
    }

    if (!amount.trim()) {
      errors.amount = "Amount is required";
    } else {
      const numAmount = parseFloat(amount);
      if (isNaN(numAmount) || numAmount <= 0) {
        errors.amount = "Amount must be a positive number";
      } else if (amount.includes(".") && amount.split(".")[1].length > 7) {
        errors.amount = "Maximum 7 decimal places allowed";
      } else {
        const available = parseFloat(balance) - 1;
        if (numAmount > available) {
          errors.amount = `Insufficient balance. Maximum sendable: ${Math.max(0, available).toFixed(4)} XLM (1 XLM reserved for base balance)`;
        }
      }
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setTxStatus("signing");
    setTxHash("");
    setTxError("");

    try {
      const xdr = await buildPaymentTransaction(
        senderAddress,
        recipient.trim(),
        amount.trim()
      );

      const signedXdr = await signTransactionXdr(xdr);

      setTxStatus("submitting");
      const hash = await submitSignedTransaction(signedXdr);

      setTxHash(hash);
      setTxStatus("success");
      setRecipient("");
      setAmount("");
      setFieldErrors({});
      toast.success("Payment sent successfully!");
      onTransactionSuccess();
    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : "Transaction failed";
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

  const isProcessing = txStatus === "signing" || txStatus === "submitting";

  return (
    <div className="ios-glass-card rounded-[28px] p-6 sm:p-7 shadow-lg shadow-black/[0.03]">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-[14px] bg-[#007aff]/10 border border-[#007aff]/20 flex items-center justify-center text-[#007aff] shrink-0">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
          </svg>
        </div>
        <div>
          <h2 className="text-lg font-bold tracking-tight text-[#1c1c1e]">
            Send XLM Payment
          </h2>
          <p className="text-xs text-[#3c3c43]/60">Transfer XLM on Stellar Testnet</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Recipient Input */}
        <div>
          <label htmlFor="recipient" className="block text-xs font-semibold text-[#1c1c1e] tracking-tight uppercase mb-1.5 ml-1">
            Recipient Stellar Address
          </label>
          <div className="relative">
            <input
              id="recipient"
              type="text"
              value={recipient}
              onChange={(e) => {
                setRecipient(e.target.value);
                if (fieldErrors.recipient) setFieldErrors((prev) => ({ ...prev, recipient: undefined }));
              }}
              placeholder="G..."
              disabled={isProcessing}
              className={`ios-input w-full px-4 py-3.5 rounded-2xl text-[#1c1c1e] text-sm font-mono placeholder-[#3c3c43]/40 ${
                fieldErrors.recipient
                  ? "!border-[#ff3b30] !bg-[#ff3b30]/5 focus:!ring-[#ff3b30]/20"
                  : ""
              } disabled:opacity-50`}
            />
          </div>
          {fieldErrors.recipient && (
            <p className="mt-1.5 text-xs font-medium text-[#ff3b30] ml-1">{fieldErrors.recipient}</p>
          )}
        </div>

        {/* Amount Input */}
        <div>
          <div className="flex justify-between items-center mb-1.5 ml-1">
            <label htmlFor="amount" className="block text-xs font-semibold text-[#1c1c1e] tracking-tight uppercase">
              Amount (XLM)
            </label>
            <button
              type="button"
              onClick={() => {
                const maxSendable = Math.max(0, parseFloat(balance) - 1).toFixed(4);
                setAmount(maxSendable);
                if (fieldErrors.amount) setFieldErrors((prev) => ({ ...prev, amount: undefined }));
              }}
              className="ios-press text-xs font-semibold text-[#007aff] hover:opacity-80"
            >
              Send Max
            </button>
          </div>
          <div className="relative">
            <input
              id="amount"
              type="text"
              inputMode="decimal"
              value={amount}
              onChange={(e) => {
                const val = e.target.value;
                if (val === "" || /^\d*\.?\d*$/.test(val)) {
                  setAmount(val);
                  if (fieldErrors.amount) setFieldErrors((prev) => ({ ...prev, amount: undefined }));
                }
              }}
              placeholder="0.00"
              disabled={isProcessing}
              className={`ios-input w-full px-4 py-3.5 rounded-2xl text-[#1c1c1e] text-base font-semibold placeholder-[#3c3c43]/40 ${
                fieldErrors.amount
                  ? "!border-[#ff3b30] !bg-[#ff3b30]/5 focus:!ring-[#ff3b30]/20"
                  : ""
              } disabled:opacity-50`}
            />
            <div className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-bold text-[#3c3c43]/50 pointer-events-none">
              XLM
            </div>
          </div>
          {fieldErrors.amount && (
            <p className="mt-1.5 text-xs font-medium text-[#ff3b30] ml-1">{fieldErrors.amount}</p>
          )}
        </div>

        {/* Submit CTA Button */}
        <button
          type="submit"
          disabled={isProcessing}
          className="ios-press w-full py-4 px-6 rounded-2xl bg-[#007aff] hover:bg-[#006ee6] active:bg-[#005bb5] text-white font-semibold text-base shadow-md shadow-[#007aff]/25 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-2"
        >
          {isProcessing ? (
            <>
              <div className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
              <span>{txStatus === "signing" ? "Waiting for Freighter..." : "Broadcasting..."}</span>
            </>
          ) : (
            <>
              <span>Send Payment</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </>
          )}
        </button>
      </form>

      <TransactionStatus
        status={txStatus}
        txHash={txHash}
        error={txError}
        onDismiss={dismissStatus}
      />
    </div>
  );
}
