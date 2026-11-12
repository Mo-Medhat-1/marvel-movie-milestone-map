export function ProgressBar({ label, value, total, pct, tone }: { label: string; value: number; total: number; pct: number; tone: "red" | "blue" }) {
  return (
    <div>
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>{label}</span>
        <span><b className="text-foreground">{value}</b> / {total} · {pct}%</span>
      </div>
      <div className="mt-1 h-2 overflow-hidden rounded-full bg-muted">
        <div className={`h-full rounded-full transition-all duration-500 ${tone === "red" ? "bar-red" : "bar-blue"}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
