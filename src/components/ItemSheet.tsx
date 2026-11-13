import { CircleCheck, Circle, Headphones, ListChecks, Minus, Plus } from "lucide-react";
import { SECTIONS, itemStats, keysOf, type Item } from "@/lib/catalog";
import { useTracker } from "@/lib/tracker";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Poster } from "./Poster";

export function ItemSheet({ it, onClose }: { it: Item | null; onClose: () => void }) {
  const { p, posters, setAll, setKey, markUpTo, adjustEps } = useTracker();
  return (
    <Sheet open={!!it} onOpenChange={(o) => !o && onClose()}>
      <SheetContent side="left" className="w-full overflow-y-auto sm:max-w-md">
        {it && (() => {
          const s = itemStats(p, it);
          const sec = SECTIONS.find((x) => x.items.includes(it));
          return (
            <>
              <SheetHeader>
                <SheetTitle className="font-display text-2xl tracking-wide" dir="ltr">{it.t}</SheetTitle>
                <SheetDescription>{sec?.ar} · {it.y} · {it.e ? `مسلسل (${s.n} حلقة)` : "فيلم"} · #{it.no}</SheetDescription>
              </SheetHeader>
              <div className="px-4 pb-6">
                <p className="mb-4 rounded-md bg-muted px-3 py-2 text-xs text-muted-foreground">دي قائمة متابعة بس: علّم على اللي عندك واللي شفته. الموقع مش بيعرض أو بيحمّل أي محتوى.</p>
                <div className="mx-auto w-40 sm:w-48"><Poster it={it} url={posters[it.id]} /></div>
                <div className="mt-5 grid grid-cols-2 gap-2">
                  <Button role="checkbox" aria-checked={s.downloaded} variant={s.downloaded ? "secondary" : "outline"} onClick={() => setAll(it, "d", !s.downloaded)}>{s.downloaded ? <CircleCheck className="text-info" /> : <Circle />} عندي{it.e ? ` ${s.dn}/${s.n}` : ""}</Button>
                  <Button role="checkbox" aria-checked={s.watched} variant={s.watched ? "secondary" : "outline"} onClick={() => setAll(it, "w", !s.watched)}>{s.watched ? <CircleCheck className="text-primary" /> : <Circle />} شفته{it.e ? ` ${s.wn}/${s.n}` : ""}</Button>
                  <Button role="checkbox" aria-checked={s.summary} variant={s.summary ? "secondary" : "outline"} onClick={() => setKey("r", String(it.id), !s.summary)}>{s.summary ? <CircleCheck className="text-accent" /> : <Headphones />} سمعت الملخص</Button>
                  <Button variant="ghost" onClick={() => { markUpTo(it.id); onClose(); }}><ListChecks /> علّم لحد هنا</Button>
                </div>
                {it.e > 0 && (
                  <div className="mt-6">
                    <div className="mb-2 flex items-center justify-between">
                      <h3 className="font-bold">الحلقات</h3>
                      <div className="flex items-center gap-2 text-sm">
                        <Button size="icon" variant="outline" className="size-7" onClick={() => adjustEps(it, -1)} aria-label="حلقة أقل"><Minus /></Button>
                        <b>{s.n}</b>
                        <Button size="icon" variant="outline" className="size-7" onClick={() => adjustEps(it, 1)} aria-label="حلقة أكثر"><Plus /></Button>
                      </div>
                    </div>
                    <ul className="divide-y rounded-md border">
                      {keysOf(p, it).map((k, i) => (
                        <li key={k} className="flex flex-wrap items-center gap-x-4 gap-y-1 px-3 py-2 text-sm">
                          <span className="min-w-20 flex-1">الحلقة {i + 1}</span>
                          <label className="flex items-center gap-1.5 text-info"><Checkbox checked={!!p.d[k]} onCheckedChange={(v) => setKey("d", k, !!v)} /> عندي</label>
                          <label className="flex items-center gap-1.5 text-primary"><Checkbox checked={!!p.w[k]} onCheckedChange={(v) => setKey("w", k, !!v)} /> شفتها</label>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </>
          );
        })()}
      </SheetContent>
    </Sheet>
  );
}
