type SectionHeaderProps = {
  index: string;
  label: string;
  meta?: string;
  inverted?: boolean;
  className?: string;
};

export function SectionHeader({
  index,
  label,
  meta,
  inverted = false,
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={`flex items-center justify-between gap-6 border-b pb-4 ${
        inverted ? "border-white/15" : "border-line"
      } ${className ?? ""}`}
    >
      <div className="flex items-baseline gap-3">
        <span className="font-display text-[11px] font-extrabold tracking-[0.16em] text-brand">
          {index}
        </span>
        <span
          className={`eyebrow ${inverted ? "text-white/55" : "text-body"}`}
        >
          {label}
        </span>
      </div>
      {meta ? (
        <span
          className={`hidden text-[10px] font-medium uppercase tracking-[0.22em] sm:block ${
            inverted ? "text-white/35" : "text-body/75"
          }`}
        >
          {meta}
        </span>
      ) : null}
    </div>
  );
}
