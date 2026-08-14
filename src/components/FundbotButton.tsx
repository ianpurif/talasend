"use client";

import { useState } from "react";
import { toast } from "sonner";

interface FundbotButtonProps {
  address: string;
  onFunded: () => void | Promise<void>;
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
      const { fundWithFriendbot } = await import("@/lib/stellar");
      await fundWithFriendbot(address);
      await onFunded();
      setStatus("success");
      toast.success("XLM added");
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Unable to fund this account";
      setErrorMessage(message);
      setStatus("error");
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="funding-panel">
      <div className="funding-mark" aria-hidden="true">+</div>
      <div className="funding-copy">
        <p className="panel-kicker">Wallet funding</p>
        <h3>Need XLM to try a transfer?</h3>
        <p>Friendbot can add XLM to this account.</p>
      </div>
      <button
        type="button"
        className="product-button product-button-secondary funding-button"
        onClick={handleFund}
        disabled={isLoading}
      >
        {isLoading ? (
          <><span className="button-spinner button-spinner-dark" aria-hidden="true" /> Requesting</>
        ) : (
          "Get XLM"
        )}
      </button>

      {status === "success" && (
        <p className="funding-message funding-message-success" role="status">
          <span aria-hidden="true">✓</span> Your balance has been refreshed.
        </p>
      )}
      {status === "error" && (
        <p className="funding-message funding-message-error" role="alert">
          <span aria-hidden="true">!</span> {errorMessage}
        </p>
      )}
    </section>
  );
}
