import * as StellarSdk from "@stellar/stellar-sdk";

const HORIZON_URL = "https://horizon-testnet.stellar.org";
const NETWORK_PASSPHRASE = StellarSdk.Networks.TESTNET;
const FRIENDBOT_URL = "https://friendbot.stellar.org";
const STROOPS_PER_XLM = BigInt(10_000_000);

export interface WalletSnapshot {
  balance: string;
  spendableBalance: string;
  minimumBalance: string;
}

export function getServer(): StellarSdk.Horizon.Server {
  return new StellarSdk.Horizon.Server(HORIZON_URL);
}

export function isValidStellarAddress(address: string): boolean {
  return StellarSdk.StrKey.isValidEd25519PublicKey(address);
}

function toStroops(value: string): bigint {
  const [whole = "0", fraction = ""] = value.split(".");
  return BigInt(whole) * STROOPS_PER_XLM + BigInt(fraction.padEnd(7, "0").slice(0, 7));
}

function fromStroops(value: bigint): string {
  const safeValue = value > BigInt(0) ? value : BigInt(0);
  const whole = safeValue / STROOPS_PER_XLM;
  const fraction = (safeValue % STROOPS_PER_XLM)
    .toString()
    .padStart(7, "0")
    .replace(/0+$/, "");
  return fraction ? `${whole}.${fraction}` : whole.toString();
}

export async function fetchWalletSnapshot(publicKey: string): Promise<WalletSnapshot> {
  const server = getServer();
  try {
    const [account, ledgers, baseFee] = await Promise.all([
      server.accounts().accountId(publicKey).call(),
      server.ledgers().order("desc").limit(1).call(),
      server.fetchBaseFee(),
    ]);
    const nativeBalance = account.balances.find(
      (b: StellarSdk.Horizon.HorizonApi.BalanceLine) => b.asset_type === "native"
    );
    const balance = nativeBalance?.balance ?? "0";
    const sellingLiabilities = nativeBalance?.selling_liabilities ?? "0";
    const latestLedger = ledgers.records[0];
    const reserveUnits = Math.max(
      0,
      2 + account.subentry_count + account.num_sponsoring - account.num_sponsored
    );
    const minimumStroops = BigInt(reserveUnits) * BigInt(latestLedger.base_reserve_in_stroops);
    const spendableStroops =
      toStroops(balance) -
      minimumStroops -
      toStroops(sellingLiabilities) -
      BigInt(baseFee);

    return {
      balance,
      spendableBalance: fromStroops(spendableStroops),
      minimumBalance: fromStroops(minimumStroops),
    };
  } catch (error: unknown) {
    if (error instanceof Error && 'response' in error) {
      const responseError = error as { response?: { status?: number } };
      if (responseError.response?.status === 404) {
        return { balance: "0", spendableBalance: "0", minimumBalance: "0" };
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
