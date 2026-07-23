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

  return (
    <div className="mt-5 animate-ios-slide-up">
      {status === "signing" && (
        <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-[#007aff]/10 border border-[#007aff]/20">
          <div className="w-5 h-5 border-2 border-[#007aff]/30 border-t-[#007aff] rounded-full animate-spin" />
          <p className="text-[#1c1c1e] font-semibold text-sm">Review & Sign in Freighter...</p>
        </div>
      )}

      {status === "submitting" && (
        <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-[#5856d6]/10 border border-[#5856d6]/20">
          <div className="w-5 h-5 border-2 border-[#5856d6]/30 border-t-[#5856d6] rounded-full animate-spin" />
          <p className="text-[#1c1c1e] font-semibold text-sm">Broadcasting to Stellar Testnet...</p>
        </div>
      )}

      {status === "success" && txHash && (
        <div className="p-4.5 rounded-2xl bg-[#34c759]/10 border border-[#34c759]/25 shadow-sm">
          <div className="flex items-center gap-2.5 mb-2">
            <div className="w-6 h-6 rounded-full bg-[#34c759] text-white flex items-center justify-center shrink-0">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <p className="text-[#1c1c1e] font-bold text-sm">Transaction Sent Successfully!</p>
          </div>
          <div className="mt-2.5 pt-2.5 border-t border-[#34c759]/20">
            <p className="text-[11px] font-semibold text-[#3c3c43]/60 uppercase tracking-wider mb-1">Stellar Expert Explorer</p>
            <a
              href={getStellarExpertUrl(txHash)}
              target="_blank"
              rel="noopener noreferrer"
              className="ios-press text-xs font-mono text-[#007aff] font-semibold hover:underline break-all inline-flex items-center gap-1"
            >
              <span>{txHash}</span>
              <svg className="w-3 h-3 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </div>
          {onDismiss && (
            <button
              onClick={onDismiss}
              className="ios-press mt-3 text-xs font-semibold text-[#3c3c43]/60 hover:text-[#1c1c1e]"
            >
              Dismiss
            </button>
          )}
        </div>
      )}

      {status === "error" && error && (
        <div className="p-4.5 rounded-2xl bg-[#ff3b30]/10 border border-[#ff3b30]/25 shadow-sm">
          <div className="flex items-center gap-2.5 mb-1.5">
            <div className="w-6 h-6 rounded-full bg-[#ff3b30] text-white flex items-center justify-center shrink-0">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
            <p className="text-[#1c1c1e] font-bold text-sm">Transaction Failed</p>
          </div>
          <p className="text-xs text-[#3c3c43]/80 leading-relaxed font-medium mt-1">{error}</p>
          {onDismiss && (
            <button
              onClick={onDismiss}
              className="ios-press mt-3 text-xs font-semibold text-[#3c3c43]/60 hover:text-[#1c1c1e]"
            >
              Dismiss
            </button>
          )}
        </div>
      )}
    </div>
  );
}
