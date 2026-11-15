import { createFileRoute, Link } from "@tanstack/react-router";
import { ALL, decodeShare } from "@/lib/catalog";
import { useTracker } from "@/lib/tracker";
import { Poster } from "@/components/Poster";
import { Button } from "@/components/ui/button";
import { CircleCheck, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/share")({
  validateSearch: (search: Record<string, unknown>) => ({ code: typeof search["code"] === "string" ? search["code"] : "" }),
  head: () => ({ meta: [
    { title: "تقدم صديقك | Marvel Tracker" },
    { name: "description", content: "الأعمال التي أتمها صديقك في عالم مارفل، بدون بيانات حسابه أو ملاحظاته." },
    { property: "og:title", content: "رحلتي في مارفل | Marvel Tracker" },
    { property: "og:description", content: "شوف الأعمال اللي خلصتها في عالم مارفل." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: SharePage,
});

function SharePage() {
  const { code } = Route.useSearch();
  const { posters } = useTracker();
  const ids = decodeShare(code);
  const finished = ALL.filter((it) => ids.has(it.id));
  return <main className="mx-auto min-h-screen max-w-6xl px-4 py-8">
    <Button asChild variant="ghost"><Link to="/"><ArrowRight /> قائمتي</Link></Button>
    <div className="my-8 border-b pb-6">
      <div className="font-display text-3xl text-primary" dir="ltr">MARVEL TRACKER</div>
      <h1 className="mt-3 text-2xl font-bold">تقدم صديقك</h1>
      <p className="mt-2 text-muted-foreground">{finished.length} / {ALL.length} عمل مكتمل</p>
    </div>
    {finished.length ? <div className="grid grid-cols-2 gap-3 min-[480px]:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
      {finished.map((it) => <article key={it.id} className="overflow-hidden rounded-lg border bg-card">
        <Poster it={it} url={posters[it.id]} />
        <div className="p-3"><h2 className="line-clamp-2 text-sm font-bold" dir="ltr">{it.t}</h2><div className="mt-2 flex items-center gap-1 text-xs text-success"><CircleCheck className="size-3.5" /> مكتمل · {it.y}</div></div>
      </article>)}
    </div> : <p className="py-12 text-center text-muted-foreground">مفيش أعمال مكتملة في الرابط ده</p>}
  </main>;
}