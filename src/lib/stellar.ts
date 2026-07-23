import * as StellarSdk from "@stellar/stellar-sdk";

const HORIZON_URL = "https://horizon-testnet.stellar.org";
const NETWORK_PASSPHRASE = StellarSdk.Networks.TESTNET;
const FRIENDBOT_URL = "https://friendbot.stellar.org";

export function getServer(): StellarSdk.Horizon.Server {
  return new StellarSdk.Horizon.Server(HORIZON_URL);
}

export function isValidStellarAddress(address: string): boolean {
  return StellarSdk.StrKey.isValidEd25519PublicKey(address);
}

export async function fetchBalance(publicKey: string): Promise<string> {
  const server = getServer();
  try {
    const account = await server.loadAccount(publicKey);
    const nativeBalance = account.balances.find(
      (b: StellarSdk.Horizon.HorizonApi.BalanceLine) => b.asset_type === "native"
    );
    return nativeBalance ? nativeBalance.balance : "0";
  } catch (error: unknown) {
    if (error instanceof Error && 'response' in error) {
      const responseError = error as { response?: { status?: number } };
      if (responseError.response?.status === 404) {
        return "0";
      }
    }
    throw error;
  }
}

export async function buildPaymentTransaction(
  senderPublicKey: string,
  destination: string,
  amount: string
): Promise<string> {
  const server = getServer();
  const sourceAccount = await server.loadAccount(senderPublicKey);
  const fee = await server.fetchBaseFee();

  const transaction = new StellarSdk.TransactionBuilder(sourceAccount, {
    fee: fee.toString(),
    networkPassphrase: NETWORK_PASSPHRASE,
  })
    .addOperation(
      StellarSdk.Operation.payment({
        destination,
        asset: StellarSdk.Asset.native(),
        amount,
      })
    )
    .setTimeout(180)
    .build();

  return transaction.toXDR();
}

export async function submitSignedTransaction(
  signedXdr: string
): Promise<string> {
  const server = getServer();
  const transaction = StellarSdk.TransactionBuilder.fromXDR(
    signedXdr,
    NETWORK_PASSPHRASE
  );
  const result = await server.submitTransaction(transaction);
  return (result as StellarSdk.Horizon.HorizonApi.SubmitTransactionResponse).hash;
}

export async function fundWithFriendbot(publicKey: string): Promise<boolean> {
  const response = await fetch(`${FRIENDBOT_URL}?addr=${publicKey}`);
  if (!response.ok) {
    const errorData = await response.json().catch(() => null);
    throw new Error(
      errorData?.detail || `Friendbot request failed (${response.status})`
    );
  }
  return true;
}

export function getStellarExpertUrl(txHash: string): string {
  return `https://stellar.expert/explorer/testnet/tx/${txHash}`;
}
