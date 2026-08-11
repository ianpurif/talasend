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
        className={`brand-mark ${inverted ? "brand-mark-inverted" : ""}`}
        aria-hidden="true"
      >
        <span className="brand-star">✦</span>
      </span>
      {!compact && (
        <span className={`brand-name ${inverted ? "text-white" : ""}`}>
          Tala<span>Send</span>
        </span>
      )}
    </span>
  );
}
