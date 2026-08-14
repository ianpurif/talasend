"use client";

import { useState, useCallback } from "react";
import { toast } from "sonner";

interface WalletState {
  address: string | null;
  balance: string | null;
  spendableBalance: string | null;
  minimumBalance: string | null;
  isConnecting: boolean;
  isConnected: boolean;
  error: string | null;
}

export function useWallet() {
  const [state, setState] = useState<WalletState>({
    address: null,
    balance: null,
    spendableBalance: null,
    minimumBalance: null,
    isConnecting: false,
    isConnected: false,
    error: null,
  });

  const connect = useCallback(async () => {
    setState((prev) => ({ ...prev, isConnecting: true, error: null }));

    try {
      const [{ connectWallet, verifyTestnet }, { fetchWalletSnapshot }] =
        await Promise.all([import("@/lib/freighter"), import("@/lib/stellar")]);
      const address = await connectWallet();
      await verifyTestnet();
      const snapshot = await fetchWalletSnapshot(address);

      setState({
        address,
        ...snapshot,
        isConnecting: false,
        isConnected: true,
        error: null,
      });
      toast.success("Wallet connected successfully!");
    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : "Failed to connect wallet";
      setState({
        address: null,
        balance: null,
        spendableBalance: null,
        minimumBalance: null,
        isConnecting: false,
        isConnected: false,
        error: message,
      });
      toast.error(message);
    }
  }, []);

  const disconnect = useCallback(() => {
    setState({
      address: null,
      balance: null,
      spendableBalance: null,
      minimumBalance: null,
      isConnecting: false,
      isConnected: false,
      error: null,
    });
    toast.success("Wallet disconnected");
  }, []);

  const refreshBalance = useCallback(async () => {
    if (!state.address) return;

    try {
      const { fetchWalletSnapshot } = await import("@/lib/stellar");
      const snapshot = await fetchWalletSnapshot(state.address);
      setState((prev) => ({ ...prev, ...snapshot, error: null }));
    } catch {
      const msg = "Failed to refresh balance";
      setState((prev) => ({
        ...prev,
        error: msg,
      }));
      toast.error(msg);
    }
  }, [state.address]);

  const clearError = useCallback(() => {
    setState((prev) => ({ ...prev, error: null }));
  }, []);

  return {
    ...state,
    connect,
    disconnect,
    refreshBalance,
    clearError,
  };
}
