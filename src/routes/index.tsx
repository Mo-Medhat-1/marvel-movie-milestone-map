import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Play, Search } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { ItemCard } from "@/components/ItemCard";
import { ItemSheet } from "@/components/ItemSheet";
import { SECTIONS, RELEASE, doomsdayItems, type DoomsdayPath, isEssential, itemStats, nextUp, totals, type Item } from "@/lib/catalog";
import { useTracker } from "@/lib/tracker";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Marvel Tracker | تابع أفلام ومسلسلات مارفل" },
      { name: "description", content: "قائمة متابعة غير رسمية لأفلام ومسلسلات مارفل، بالترتيب مع تقييماتك وتقدمك." },
      { property: "og:title", content: "Marvel Tracker" },
      { property: "og:description", content: "تابع رحلتك في عالم مارفل مرحلة بمرحلة." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const FILTERS = [
  ["all", "الكل"], ["m", "أفلام"], ["s", "مسلسلات"], ["u", "لسه مخلصتوش"], ["dnw", "عندي ومخلصتوش"], ["nd", "مش عندي"], ["essential", "مهم للقصة"],
] as const;
type F = (typeof FILTERS)[number][0];

function Index() {
  const { p, user, ready } = useTracker();
  const [q, setQ] = useState("");
  const [f, setF] = useState<F>("all");
  const [open, setOpen] = useState<Item | null>(null);
  const [order, setOrder] = useState<"story" | "release" | "doomsday">("story");
  const [path, setPath] = useState<DoomsdayPath>("short");
  const next = nextUp(p);
  const ddItems = doomsdayItems(path);
  const ddLeft = ddItems.filter((it) => !itemStats(p, it).done).length;
  const sections = order === "story" ? SECTIONS
    : order === "doomsday" ? [{ key: "doomsday", name: "Road to Avengers Doomsday", ar: `فاضلك ${ddLeft} عمل قبل Doomsday`, items: ddItems }]
    : [...new Set(RELEASE.map((it) => it.y))].map((year) => ({ key: `year-${year}`, name: String(year), ar: "سنة الإصدار", items: RELEASE.filter((it) => it.y === year) }));

  const match = useMemo(() => {
    const qs = q.trim().toLowerCase();
    return (it: Item) => {
      const s = itemStats(p, it);
      if (qs && !it.t.toLowerCase().includes(qs) && !(it.main && String(it.no) === qs)) return false;
      if (f === "m" && it.e) return false;
      if (f === "s" && !it.e) return false;
      if (f === "u" && s.done) return false;
      if (f === "dnw" && !(s.downloaded && !s.done)) return false;
      if (f === "nd" && s.downloaded) return false;
      if (f === "essential" && !isEssential(it)) return false;
      return true;
    };
  }, [p, q, f]);

  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="mx-auto max-w-7xl px-3 pb-12 sm:px-4">
        {next && (
          <section className="mt-6 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-3 rounded-xl sm:flex sm:gap-4 border border-primary/40 bg-card p-4 glow">
            <div className="flex size-10 shrink-0 items-center sm:size-12 justify-center rounded-full bg-primary text-primary-foreground"><Play /></div>
            <div className="min-w-0 flex-1">
              <div className="text-xs text-muted-foreground">كمّل من هنا</div>
              <div className="truncate font-display text-xl sm:text-2xl tracking-wide" dir="ltr">{next.t} <span className="text-muted-foreground">({next.y})</span></div>
            </div>
            <Button className="col-span-2 sm:col-auto" onClick={() => setOpen(next)}>افتح التفاصيل</Button>
          </section>
        )}
        {ready && !user && (
          <p className="mt-3 text-center text-xs text-muted-foreground">تقدمك محفوظ على الجهاز ده بس. سجّل دخول عشان يتحفظ على حسابك.</p>
        )}

        <div className="z-20 md:sticky md:top-[118px] -mx-3 mt-6 bg-background/90 px-3 sm:-mx-4 sm:px-4 py-3 backdrop-blur">
          <div className="mb-3 flex w-fit max-w-full gap-1 rounded-md border p-1" role="group" aria-label="ترتيب الأعمال">
            <Button size="sm" variant={order === "story" ? "secondary" : "ghost"} aria-pressed={order === "story"} onClick={() => setOrder("story")}>ترتيب المتابعة</Button>
            <Button size="sm" variant={order === "release" ? "secondary" : "ghost"} aria-pressed={order === "release"} onClick={() => setOrder("release")}>حسب سنة الإصدار</Button>
            <Button size="sm" variant={order === "doomsday" ? "secondary" : "ghost"} aria-pressed={order === "doomsday"} onClick={() => setOrder("doomsday")}>استعداد لـ Doomsday</Button>
          </div>
          {order === "doomsday" && (
            <div className="mb-3 flex w-fit max-w-full gap-1 overflow-x-auto rounded-md border p-1" role="group" aria-label="مسار Doomsday">
              {([["short", "المختصر", 17], ["recommended", "الموصى به", 23], ["full", "الكامل", 32]] as const).map(([k, l, n]) => (
                <Button key={k} size="sm" variant={path === k ? "default" : "ghost"} aria-pressed={path === k} onClick={() => setPath(k)}>{l} ({n})</Button>
              ))}
            </div>
          )}
          <div className="relative">
            <Search className="absolute start-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="ابحث باسم الفيلم أو رقمه..." className="ps-9" />
          </div>
          <div className="mt-2 flex gap-1.5 overflow-x-auto pb-1">
            {FILTERS.map(([k, l]) => (
              <Button key={k} size="sm" variant={f === k ? "default" : "outline"} className="shrink-0 rounded-full" onClick={() => setF(k)}>{l}</Button>
            ))}
          </div>
        </div>

        {!sections.some((sec) => sec.items.some(match)) && <p className="py-12 text-center text-muted-foreground">مفيش أعمال مطابقة</p>}
        {sections.map((sec, i) => {
          const items = sec.items.filter(match);
          if (!items.length) return null;
          const t = totals(p, sec.items);
          return (
            <section key={sec.key} id={sec.key} className="mt-10">
              <div className="mb-4 flex items-end gap-4 border-s-4 border-primary ps-3">
                <span className="shrink-0 font-display text-4xl sm:text-5xl leading-none text-primary/30">{order !== "story" ? "•" : i < 6 ? String(i + 1).padStart(2, "0") : "+"}</span>
                <div className="min-w-0 flex-1">
                  <div className="text-xs text-muted-foreground">{sec.ar}</div>
                  <h2 className="truncate font-display text-lg tracking-wide sm:text-2xl" dir="ltr">{sec.name}</h2>
                </div>
                <div className="shrink-0 text-end text-sm"><b className="text-primary">{t.pw}%</b><div className="text-xs text-muted-foreground">{t.items_w}/{t.items}</div></div>
              </div>
              <div className="grid grid-cols-2 gap-2.5 min-[480px]:grid-cols-3 sm:gap-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
                {items.map((it) => <ItemCard key={it.id} it={it} onOpen={() => setOpen(it)} />)}
              </div>
            </section>
          );
        })}
      </main>
      <ItemSheet it={open} onClose={() => setOpen(null)} />
    </div>
  );
}
