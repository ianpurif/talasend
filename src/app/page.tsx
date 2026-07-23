"use client";

import Image from "next/image";
import { useWallet } from "@/hooks/useWallet";
import WalletConnect from "@/components/WalletConnect";
import PaymentForm from "@/components/PaymentForm";
import FundbotButton from "@/components/FundbotButton";

export default function Home() {
  const wallet = useWallet();
  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen bg-[#f2f2f7] text-[#1c1c1e] flex flex-col font-sans selection:bg-[#007aff]/20 selection:text-[#007aff]">
      {/* iOS App Navigation Bar */}
      <header className="ios-glass-header sticky top-0 z-30 px-4 py-3">
        <div className="max-w-md mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            {/* TalaSend Main App Icon */}
            <Image
              src="/icon.png"
              alt="TalaSend Icon"
              width={32}
              height={32}
              className="w-8 h-8 rounded-[10px] object-cover shadow-xs border border-black/10 shrink-0"
              priority
            />
            <div>
              <h1 className="text-[#1c1c1e] font-bold text-base tracking-tight leading-none">
                TalaSend
              </h1>
              <span className="text-[10px] font-medium text-[#3c3c43]/60 tracking-tight">Stellar Testnet</span>
            </div>
          </div>

          <a
            href="https://stellar.org"
            target="_blank"
            rel="noopener noreferrer"
            className="ios-press text-xs font-semibold text-[#007aff] px-2.5 py-1 rounded-full bg-[#007aff]/10 hover:bg-[#007aff]/15 transition-colors"
          >
            Stellar.org ↗
          </a>
        </div>
      </header>

      {/* Main Content — iPhone Layout Container */}
      <main className="max-w-md mx-auto px-4 py-6 flex-1 w-full space-y-5">
        {/* Wallet Section */}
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

        {/* Connected state: Fundbot + Payment Form */}
        {wallet.isConnected && wallet.address && wallet.balance && (
          <div className="space-y-5 animate-ios-slide-up">
            <FundbotButton
              address={wallet.address}
              onFunded={wallet.refreshBalance}
            />

            <PaymentForm
              senderAddress={wallet.address}
              balance={wallet.balance}
              onTransactionSuccess={wallet.refreshBalance}
            />
          </div>
        )}

      </main>

      {/* Professional Footer */}
      <footer className="py-6 px-4 border-t border-black/[0.05] bg-white/60 backdrop-blur-md mt-auto">
        <div className="max-w-md mx-auto flex flex-col items-center gap-3 text-center">
          <div className="flex items-center gap-2">
            <Image
              src="/icon.png"
              alt="TalaSend Logo"
              width={18}
              height={18}
              className="w-4.5 h-4.5 rounded-[5px] object-cover opacity-90"
            />
            <span className="text-xs font-bold text-[#1c1c1e] tracking-tight">TalaSend</span>
            <span className="text-xs text-[#3c3c43]/40">•</span>
            <span className="text-xs font-medium text-[#3c3c43]/60">Stellar Testnet</span>
          </div>

          <div className="flex items-center gap-4 text-xs font-medium text-[#007aff]">
            <a
              href="https://stellar.expert/explorer/testnet"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              Stellar Expert Explorer ↗
            </a>
            <span className="text-[#3c3c43]/20">•</span>
            <a
              href="https://www.freighter.app"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline"
            >
              Freighter Wallet ↗
            </a>
          </div>

          <p className="text-[11px] font-medium text-[#3c3c43]/50 tracking-tight">
            © {currentYear} TalaSend. All rights reserved. Built for Stellar Testnet.
          </p>
        </div>
      </footer>
    </div>
  );
}
