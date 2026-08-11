import Image from "next/image";

interface TalaMarkProps {
  compact?: boolean;
  inverted?: boolean;
}

export default function TalaMark({
  compact = false,
  inverted = false,
}: TalaMarkProps) {
  return (
    <span className="brand-lockup" aria-label="Tala Send">
      <span
        className={`brand-mark ${inverted ? "brand-mark-original" : "brand-mark-adaptive"}`}
        aria-hidden="true"
      >
        {inverted && (
          <Image
            className="brand-logo-image"
            src="/icon.png"
            alt=""
            width={64}
            height={64}
          />
        )}
      </span>
      {!compact && (
        <span className={`brand-name ${inverted ? "text-white" : ""}`}>
          Tala<span>Send</span>
        </span>
      )}
    </span>
  );
}
