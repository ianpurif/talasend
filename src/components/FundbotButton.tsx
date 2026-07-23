"use client";

import { useState } from "react";
import { fundWithFriendbot } from "@/lib/stellar";
import { toast } from "sonner";

interface FundbotButtonProps {
  address: string;
  onFunded: () => void;
}

export default function FundbotButton({ address, onFunded }: FundbotButtonProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleFund = async () => {
    setIsLoading(true);
    setStatus("idle");
    setErrorMessage("");

    try {
      await fundWithFriendbot(address);
      setStatus("success");
      toast.success("Funded 10,000 Test XLM successfully!");
      onFunded();
      setTimeout(() => setStatus("idle"), 5000);
    } catch (error: unknown) {
      setStatus("error");
      const msg = error instanceof Error ? error.message : "Failed to fund account";
      setErrorMessage(msg);
      toast.error(msg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="ios-glass-card rounded-[28px] p-6 shadow-lg shadow-black/[0.03]">
      <div className="flex items-center gap-4">
        {/* iOS Squircle Icon */}
        <div className="w-12 h-12 rounded-[16px] bg-gradient-to-b from-[#ff9500] to-[#e08200] flex items-center justify-center text-white shadow-sm shadow-[#ff9500]/30 shrink-0">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-base font-semibold text-[#1c1c1e] tracking-tight">
            Stellar Friendbot
          </h3>
          <p className="text-xs text-[#3c3c43]/60 leading-snug mt-0.5">
            Request 10,000 free test XLM to fund your Testnet account.
          </p>
        </div>
      </div>

      <button
        onClick={handleFund}
        disabled={isLoading}
        className="ios-press mt-4 w-full py-3 px-4 rounded-2xl bg-[#007aff]/10 hover:bg-[#007aff]/15 active:bg-[#007aff]/20 text-[#007aff] font-semibold text-sm transition-all border border-[#007aff]/15 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {isLoading ? (
          <>
            <div className="w-4 h-4 border-2 border-[#007aff]/30 border-t-[#007aff] rounded-full animate-spin" />
            <span>Requesting Funds...</span>
          </>
        ) : (
          <span>Get 10,000 Test XLM</span>
        )}
      </button>

      {status === "success" && (
        <div className="mt-3.5 p-3.5 rounded-2xl bg-[#34c759]/10 border border-[#34c759]/20 flex items-center gap-2.5 animate-ios-fade-in">
          <svg className="w-4 h-4 text-[#34c759] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-xs text-[#1c1c1e] font-medium">10,000 XLM added! Your balance is updated.</p>
        </div>
      )}

      {status === "error" && (
        <div className="mt-3.5 p-3.5 rounded-2xl bg-[#ff3b30]/10 border border-[#ff3b30]/20 flex items-center gap-2.5 animate-ios-fade-in">
          <svg className="w-4 h-4 text-[#ff3b30] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-xs text-[#1c1c1e] font-medium">{errorMessage}</p>
        </div>
      )}
    </div>
  );
}
