import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { ProgressBar } from "@/components/ProgressBar";
import { ALL, SECTIONS, itemStats, totals } from "@/lib/catalog";
import { useTracker } from "@/lib/tracker";

export const Route = createFileRoute("/stats")({
  head: () => ({
    meta: [
      { title: "إحصائياتك | Marvel Tracker" },
      { name: "description", content: "نسبة مشاهدتك وتحميلك لكل مرحلة من عالم مارفل." },
      { property: "og:title", content: "إحصائيات Marvel Tracker" },
      { property: "og:description", content: "شوف وصلت لفين في عالم مارفل." },
    ],
  }),
  component: Stats,
});

function Stats() {
  const { p } = useTracker();
  const t = totals(p);
  // Rough runtime estimate: ~2.2h per film, ~50 min per episode.
  const hours = Math.round(ALL.reduce((h, it) => {
    const s = itemStats(p, it);
    return h + (it.e ? (s.done ? s.n : s.wn) * 0.83 : s.done ? 2.2 : 0);
  }, 0));
  const upcoming = ALL.filter((it) => !itemStats(p, it).done).slice(0, 5);
  const cards = [["العناصر", t.items], ["خلصته", t.items_w], ["اتحمل", t.items_d], ["ساعات تقريبًا", hours]] as const;
  return (
    <div className="min-h-screen">
      <SiteHeader />
      <main className="mx-auto max-w-4xl px-3 py-6 sm:px-4 sm:py-8">
        <h1 className="font-display text-4xl tracking-wide">STATS</h1>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {cards.map(([l, v]) => (
            <div key={l} className="rounded-lg border bg-card p-4 text-center">
              <div className="font-display text-3xl text-primary sm:text-4xl">{v}</div>
              <div className="text-sm text-muted-foreground">{l}</div>
            </div>
          ))}
        </div>
        <h2 className="mt-10 mb-4 text-lg font-bold">التقدم في كل مرحلة</h2>
        <div className="space-y-5 rounded-lg border bg-card p-5">
          {SECTIONS.map((s) => {
            const x = totals(p, s.items);
            return (
              <div key={s.key}>
                <div className="mb-1 text-sm font-bold" dir="ltr">{s.name}</div>
                <div className="grid gap-2 sm:grid-cols-2">
                  <ProgressBar label="خلصته" value={x.w} total={x.n} pct={x.pw} tone="red" />
                  <ProgressBar label="تحميل" value={x.d} total={x.n} pct={x.pd} tone="blue" />
                </div>
              </div>
            );
          })}
        </div>
        <h2 className="mt-10 mb-4 text-lg font-bold">اللي جاي تشوفه</h2>
        <ol className="space-y-2">
          {upcoming.map((it) => (
            <li key={it.id} className="flex justify-between rounded-md border bg-card px-4 py-2 text-sm" dir="ltr">
              <span className="min-w-0 truncate">{it.t}</span><span className="text-muted-foreground">{it.y}</span>
            </li>
          ))}
        </ol>
      </main>
    </div>
  );
}
