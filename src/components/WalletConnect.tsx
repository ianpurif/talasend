"use client";

import { useState } from "react";
import Image from "next/image";

interface WalletConnectProps {
  address: string | null;
  balance: string | null;
  isConnecting: boolean;
  isConnected: boolean;
  error: string | null;
  onConnect: () => void;
  onDisconnect: () => void;
  onClearError: () => void;
}

export default function WalletConnect({
  address,
  balance,
  isConnecting,
  isConnected,
  error,
  onConnect,
  onDisconnect,
  onClearError,
}: WalletConnectProps) {
  const [copied, setCopied] = useState(false);

  const truncateAddress = (addr: string) =>
    `${addr.slice(0, 6)}...${addr.slice(-6)}`;

  const handleCopy = () => {
    if (address) {
      navigator.clipboard.writeText(address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="ios-glass-card rounded-[28px] p-6 sm:p-7 shadow-lg shadow-black/[0.03] transition-all duration-300">
      {!isConnected ? (
        <div className="text-center py-3">
          {/* TalaSend Main Icon */}
          <div className="w-16 h-16 mx-auto mb-4 rounded-[20px] shadow-md shadow-black/10 border border-white/40 overflow-hidden relative">
            <Image
              src="/icon.png"
              alt="TalaSend Main Icon"
              width={64}
              height={64}
              className="w-full h-full object-cover"
              priority
            />
          </div>
          <h2 className="text-xl font-bold tracking-tight text-[#1c1c1e] mb-1">
            Connect Wallet
          </h2>
          <p className="text-sm text-[#3c3c43]/60 mb-6 max-w-xs mx-auto leading-relaxed">
            Link your Freighter extension to send XLM payments seamlessly with TalaSend.
          </p>
          <button
            onClick={onConnect}
            disabled={isConnecting}
            className="ios-press w-full py-3.5 px-6 rounded-2xl bg-[#007aff] hover:bg-[#006ee6] active:bg-[#005bb5] text-white font-semibold text-base shadow-sm shadow-[#007aff]/30 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2.5"
          >
            {isConnecting ? (
              <>
                <div className="w-5 h-5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                <span>Connecting...</span>
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 005.656-5.656l-1.1 1.1" />
                </svg>
                <span>Connect Freighter</span>
              </>
            )}
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Header row */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#34c759] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#34c759]"></span>
              </span>
              <span className="text-xs font-semibold text-[#1c1c1e] tracking-wide uppercase">Connected</span>
              <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#007aff]/10 text-[#007aff] border border-[#007aff]/20">
                Testnet
              </span>
            </div>
            <button
              onClick={onDisconnect}
              className="ios-press text-xs font-medium text-[#ff3b30] hover:opacity-80 transition-opacity"
            >
              Disconnect
            </button>
          </div>

          {/* iOS Passbook Virtual Card Widget */}
          <div className="relative overflow-hidden rounded-[22px] bg-gradient-to-br from-[#1c1c1e] via-[#2c2c2e] to-[#3a3a3c] text-white p-5 shadow-md">
            {/* Background shimmer lines */}
            <div className="absolute -right-10 -bottom-10 w-40 h-40 rounded-full bg-[#007aff]/20 blur-2xl pointer-events-none" />

            <div className="flex justify-between items-start mb-4">
              <div>
                <p className="text-[11px] uppercase tracking-wider text-white/50 font-medium">TalaSend Testnet Account</p>
                <button
                  onClick={handleCopy}
                  className="ios-press flex items-center gap-1.5 mt-1 bg-white/10 hover:bg-white/20 active:bg-white/30 px-2.5 py-1 rounded-full border border-white/10 transition-colors"
                >
                  <span className="font-mono text-xs text-white/90 font-medium">
                    {address ? truncateAddress(address) : ""}
                  </span>
                  <svg className="w-3 h-3 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  {copied && <span className="text-[10px] text-[#34c759] font-medium ml-0.5">Copied!</span>}
                </button>
              </div>

              {/* TalaSend Mini App Icon Badge */}
              <div className="w-8 h-8 rounded-full overflow-hidden border border-white/20 shadow-sm shrink-0">
                <Image
                  src="/icon.png"
                  alt="TalaSend Logo"
                  width={32}
                  height={32}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Balance */}
            <div>
              <p className="text-[11px] uppercase tracking-wider text-white/50 font-medium">Available Balance</p>
              <div className="flex items-baseline gap-2 mt-0.5">
                <span className="text-3xl font-extrabold tracking-tight text-white">
                  {balance !== null ? (
                    parseFloat(balance).toLocaleString(undefined, {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 4,
                    })
                  ) : (
                    "..."
                  )}
                </span>
                <span className="text-sm font-semibold text-white/70">XLM</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Error alert */}
      {error && (
        <div className="mt-4 p-4 rounded-2xl bg-[#ff3b30]/10 border border-[#ff3b30]/20 flex items-start gap-3 animate-ios-fade-in">
          <svg className="w-5 h-5 text-[#ff3b30] mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-xs text-[#1c1c1e] leading-relaxed flex-1 font-medium">{error}</p>
          <button onClick={onClearError} className="text-[#3c3c43]/50 hover:text-[#1c1c1e]">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}
