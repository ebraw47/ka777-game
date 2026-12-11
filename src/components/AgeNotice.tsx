type Props = {
  className?: string;
};

export default function AgeNotice({ className = "" }: Props) {
  return (
    <p
      className={`text-sm leading-relaxed text-ka-muted ${className}`}
      role="note"
    >
      <span className="font-semibold text-ka-red-bright">18+ only.</span> Real-money
      gaming involves risk. Wins and bonuses are never guaranteed. Check local rules
      in Pakistan before you deposit, and treat every session as paid entertainment —
      not income.
    </p>
  );
}
