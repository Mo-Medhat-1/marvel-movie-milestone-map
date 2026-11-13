import { Circle, CircleCheck, Headphones } from "lucide-react";
import { itemStats, type Item } from "@/lib/catalog";
import { useTracker } from "@/lib/tracker";
import { Poster } from "./Poster";

// Checklist toggles (not links): circle → check, so users don't read them as download/stream buttons.
function Check({ on, label, tone, onClick }: { on: boolean; label: string; tone: "info" | "primary"; onClick: () => void }) {
  const on_ = tone === "info" ? "border-info/60 bg-info/10 text-info" : "border-primary/60 bg-primary/10 text-primary";
  return (
    <button role="checkbox" aria-checked={on} onClick={onClick}
      className={`flex min-w-0 flex-1 items-center justify-center gap-1 rounded-full border px-1 py-1 text-[11px] transition sm:text-xs ${on ? on_ : "border-dashed text-muted-foreground hover:text-foreground"}`}>
      {on ? <CircleCheck className="size-3.5 shrink-0" /> : <Circle className="size-3.5 shrink-0" />}
      <span className="truncate">{label}</span>
    </button>
  );
}

export function ItemCard({ it, onOpen }: { it: Item; onOpen: () => void }) {
  const { p, posters, setAll } = useTracker();
  const s = itemStats(p, it);
  return (
    <div className={`group relative overflow-hidden rounded-lg border bg-card transition hover:-translate-y-1 hover:border-primary hover:glow ${s.done ? "border-success/50" : ""}`}>
      <button onClick={onOpen} className="block w-full text-start" aria-label={`تفاصيل ${it.t}`}>
        <div className="relative">
          <Poster it={it} url={posters[it.id]} />
          <span className="absolute start-2 top-2 rounded-sm bg-primary px-1.5 font-display text-sm text-primary-foreground">#{it.no}</span>
          {it.e > 0 && <span className="absolute end-2 top-2 rounded-sm bg-background/80 px-1.5 text-[10px] font-bold">مسلسل</span>}
          {s.done && (
            <div className="absolute inset-0 flex items-center justify-center bg-background/50">
              <span className="stamp rounded px-3 py-1 text-base sm:text-lg">{s.watched ? "WATCHED" : "SUMMARY"}</span>
            </div>
          )}
          {s.summary && !s.watched && <Headphones className="absolute bottom-2 end-2 size-4 text-accent" />}
        </div>
        <div className="px-2.5 pt-2">
          <div className="line-clamp-1 text-sm font-bold" dir="ltr">{it.t}</div>
          <div className="text-xs text-muted-foreground">{it.y}{it.e ? ` · ${s.wn}/${s.n} حلقة` : ""}</div>
        </div>
      </button>
      <div className="flex gap-1.5 p-2">
        <Check on={s.downloaded} label="عندي" tone="info" onClick={() => setAll(it, "d", !s.downloaded)} />
        <Check on={s.watched} label="شفته" tone="primary" onClick={() => setAll(it, "w", !s.watched)} />
      </div>
    </div>
  );
}
