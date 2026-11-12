import { useState } from "react";
import type { Item } from "@/lib/catalog";

export function Poster({ it, url }: { it: Item; url?: string | undefined }) {
  const [err, setErr] = useState(false);
  return (
    <div className="halftone relative aspect-[2/3] overflow-hidden rounded-md bg-secondary">
      <div className="absolute inset-0 flex items-end p-2">
        <span className="font-display text-sm leading-tight text-muted-foreground" dir="ltr">{it.t}</span>
      </div>
      {url && !err && <img src={url} alt={it.t} loading="lazy" onError={() => setErr(true)} className="absolute inset-0 h-full w-full object-cover" />}
    </div>
  );
}
