import { Check, Download, Eye } from "lucide-react";
import { itemStats, type Item } from "@/lib/catalog";
import { useTracker } from "@/lib/tracker";
import { Poster } from "./Poster";

export function ItemCard({ it, onOpen }: { it: Item; onOpen: () => void }) {
  const { p, posters, setAll } = useTracker();
  const s = itemStats(p, it);
  return (
    <div className={`group relative overflow-hidden rounded-lg border bg-card transition hover:-translate-y-1 hover:border-primary hover:glow ${s.watched ? "border-success/50" : ""}`}>
      <button onClick={onOpen} className="block w-full text-start" aria-label={`تفاصيل ${it.t}`}>
        <div className="relative">
          <Poster it={it} url={posters[it.id]} />
          <span className="absolute start-2 top-2 rounded-sm bg-primary px-1.5 font-display text-sm text-primary-foreground">#{it.no}</span>
          {it.e > 0 && <span className="absolute end-2 top-2 rounded-sm bg-background/80 px-1.5 text-[10px] font-bold">مسلسل</span>}
          {s.watched && (
            <div className="absolute inset-0 flex items-center justify-center bg-background/50">
              <span className="stamp rounded px-3 py-1 text-lg">WATCHED</span>
            </div>
          )}
        </div>
        <div className="px-2.5 pt-2">
          <div className="line-clamp-1 text-sm font-bold" dir="ltr">{it.t}</div>
          <div className="text-xs text-muted-foreground">{it.y}{it.e ? ` · ${s.wn}/${s.n} حلقة` : ""}</div>
        </div>
      </button>
      <div className="flex gap-1.5 p-2.5">
        <button
          onClick={() => setAll(it, "d", !s.downloaded)}
          aria-pressed={s.downloaded}
          className={`flex flex-1 items-center justify-center gap-1 rounded-md border py-1.5 text-xs transition ${s.downloaded ? "border-info bg-info/15 text-info" : "text-muted-foreground hover:text-foreground"}`}
        >
          {s.downloaded ? <Check className="size-3.5" /> : <Download className="size-3.5" />} تحميل
        </button>
        <button
          onClick={() => setAll(it, "w", !s.watched)}
          aria-pressed={s.watched}
          className={`flex flex-1 items-center justify-center gap-1 rounded-md border py-1.5 text-xs transition ${s.watched ? "border-primary bg-primary/15 text-primary" : "text-muted-foreground hover:text-foreground"}`}
        >
          {s.watched ? <Check className="size-3.5" /> : <Eye className="size-3.5" />} مشاهدة
        </button>
      </div>
    </div>
  );
}
