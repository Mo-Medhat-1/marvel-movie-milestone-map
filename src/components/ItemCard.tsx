import { Circle, CircleCheck, Headphones, Star } from "lucide-react";
import { isDoomsdayEssential, isEssential, itemStats, ratingOf, type Item } from "@/lib/catalog";
import { Button } from "@/components/ui/button";
import { useTracker } from "@/lib/tracker";
import { Poster } from "./Poster";

// Checklist toggles (not links): circle → check, so users don't read them as download/stream buttons.
function Check({ on, label, tone, onClick }: { on: boolean; label: string; tone: "info" | "primary"; onClick: () => void }) {
  const on_ = tone === "info" ? "border-info/60 bg-info/10 text-info" : "border-primary/60 bg-primary/10 text-primary";
  return (
    <Button variant="ghost" role="checkbox" aria-checked={on} onClick={onClick}
      className={`h-8 min-w-0 flex-1 gap-1 rounded-full border px-1 py-1 text-[11px] sm:text-xs ${on ? on_ : "border-dashed text-muted-foreground hover:text-foreground"}`}>
      {on ? <CircleCheck className="size-3.5 shrink-0" /> : <Circle className="size-3.5 shrink-0" />}
      <span className="truncate">{label}</span>
    </Button>
  );
}

export function ItemCard({ it, onOpen }: { it: Item; onOpen: () => void }) {
  const { p, posters, setAll } = useTracker();
  const s = itemStats(p, it);
  return (
    <div className={`group relative overflow-hidden rounded-lg border bg-card transition hover:-translate-y-1 hover:border-primary hover:glow ${s.done ? "border-success/50" : ""}`}>
      <Button variant="ghost" onClick={onOpen} className="block h-auto w-full whitespace-normal rounded-none p-0 text-start hover:bg-transparent" aria-label={`تفاصيل ${it.t}`}>
        <div className="relative">
          <Poster it={it} url={posters[it.id]} />
          <span className="absolute start-2 top-2 rounded-sm bg-primary px-1.5 font-display text-sm text-primary-foreground">#{it.no}</span>
          <div className="absolute end-2 top-2 flex flex-col items-end gap-1">
            {it.e > 0 && <span className="rounded-sm bg-background/80 px-1.5 text-[10px] font-bold">مسلسل</span>}
            {isDoomsdayEssential(it) && <span className="rounded-sm bg-primary px-1.5 font-display text-[10px] tracking-wide text-primary-foreground">DOOMSDAY</span>}
          </div>
          {s.done && (
            <div className="absolute inset-0 flex items-center justify-center bg-background/50">
              <span className="stamp rounded px-3 py-1 text-base sm:text-lg">{s.watched ? "WATCHED" : "SUMMARY"}</span>
            </div>
          )}
          {s.summary && !s.watched && <Headphones className="absolute bottom-2 end-2 size-4 text-accent" />}
          {isEssential(it) && <span className="absolute bottom-2 start-2 flex items-center gap-1 rounded-sm bg-background/90 px-1.5 py-1 text-[10px] font-bold text-accent"><Star className="size-3" /> مهم للقصة</span>}
        </div>
        <div className="px-2.5 pt-2">
          <div className="line-clamp-1 text-sm font-bold" dir="ltr">{it.t}</div>
          <div className="text-xs text-muted-foreground">{it.y}{it.e ? ` · ${s.wn}/${s.n} حلقة` : ""}</div>
          {ratingOf(p, it) > 0 && <div className="flex items-center gap-1 text-xs text-accent"><Star className="size-3 fill-current" /> {ratingOf(p, it)}/5</div>}
        </div>
      </Button>
      <div className="flex gap-1.5 p-2">
        <Check on={s.downloaded} label="عندي" tone="info" onClick={() => setAll(it, "d", !s.downloaded)} />
        <Check on={s.watched} label="شفته" tone="primary" onClick={() => setAll(it, "w", !s.watched)} />
      </div>
    </div>
  );
}
