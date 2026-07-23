import {
  isConnected,
  requestAccess,
  getNetwork,
  signTransaction,
} from "@stellar/freighter-api";
import { Networks } from "@stellar/stellar-sdk";

export async function checkFreighterInstalled(): Promise<boolean> {
  try {
    const result = await isConnected();
    return result.isConnected;
  } catch {
    return false;
  }
}

export async function connectWallet(): Promise<string> {
  const installed = await checkFreighterInstalled();
  if (!installed) {
    throw new Error(
      "Freighter wallet is not installed. Please install the Freighter browser extension."
    );
  }

  const accessResult = await requestAccess();
  if (accessResult.error) {
    throw new Error(
      accessResult.error === "User declined access"
        ? "Connection request was rejected. Please approve the connection in Freighter."
        : `Failed to connect: ${accessResult.error}`
    );
  }

  return accessResult.address;
}

export async function verifyTestnet(): Promise<boolean> {
  const networkResult = await getNetwork();
  if (networkResult.error) {
    throw new Error(`Failed to get network: ${networkResult.error}`);
  }

  if (networkResult.network !== "TESTNET") {
    throw new Error(
      `Freighter is connected to ${networkResult.network || "an unknown network"}. Please switch to Stellar Testnet in Freighter settings.`
    );
  }

  return true;
}

export async function signTransactionXdr(xdr: string): Promise<string> {
  const result = await signTransaction(xdr, {
    networkPassphrase: Networks.TESTNET,
  });

  if (result.error) {
    if (
      result.error.includes("User declined") ||
      result.error.includes("rejected") ||
      result.error.includes("denied")
    ) {
      throw new Error(
        "Transaction signing was rejected. Please approve the transaction in Freighter."
      );
    }
    throw new Error(`Signing failed: ${result.error}`);
  }

  return result.signedTxXdr;
}
