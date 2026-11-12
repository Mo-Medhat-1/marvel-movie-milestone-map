import { Download, Eye, Headphones, ListChecks, Minus, Plus } from "lucide-react";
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
                <div className="mx-auto w-48"><Poster it={it} url={posters[it.id]} /></div>
                <div className="mt-5 grid grid-cols-2 gap-2">
                  <Button variant={s.downloaded ? "default" : "outline"} onClick={() => setAll(it, "d", !s.downloaded)}><Download /> {it.e ? `${s.dn}/${s.n}` : s.downloaded ? "تم التحميل" : "تحميل"}</Button>
                  <Button variant={s.watched ? "default" : "outline"} onClick={() => setAll(it, "w", !s.watched)}><Eye /> {it.e ? `${s.wn}/${s.n}` : s.watched ? "تمت المشاهدة" : "مشاهدة"}</Button>
                  <Button variant={p.r[it.id] ? "secondary" : "ghost"} onClick={() => setKey("r", String(it.id), !p.r[it.id])}><Headphones /> سمعت الملخص</Button>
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
                        <li key={k} className="flex items-center gap-4 px-3 py-2 text-sm">
                          <span className="flex-1">الحلقة {i + 1}</span>
                          <label className="flex items-center gap-1.5 text-info"><Checkbox checked={!!p.d[k]} onCheckedChange={(v) => setKey("d", k, !!v)} /> تحميل</label>
                          <label className="flex items-center gap-1.5 text-primary"><Checkbox checked={!!p.w[k]} onCheckedChange={(v) => setKey("w", k, !!v)} /> مشاهدة</label>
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
