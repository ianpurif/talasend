"use client";

import { useState, useCallback } from "react";
import { connectWallet, verifyTestnet } from "@/lib/freighter";
import { fetchBalance } from "@/lib/stellar";
import { toast } from "sonner";

interface WalletState {
  address: string | null;
  balance: string | null;
  isConnecting: boolean;
  isConnected: boolean;
  error: string | null;
}

export function useWallet() {
  const [state, setState] = useState<WalletState>({
    address: null,
    balance: null,
    isConnecting: false,
    isConnected: false,
    error: null,
  });

  const connect = useCallback(async () => {
    setState((prev) => ({ ...prev, isConnecting: true, error: null }));

    try {
      const address = await connectWallet();
      await verifyTestnet();
      const balance = await fetchBalance(address);

      setState({
        address,
        balance,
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
      isConnecting: false,
      isConnected: false,
      error: null,
    });
    toast.success("Wallet disconnected");
  }, []);

  const refreshBalance = useCallback(async () => {
    if (!state.address) return;

    try {
      const balance = await fetchBalance(state.address);
      setState((prev) => ({ ...prev, balance, error: null }));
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
