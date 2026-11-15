import { RAW } from "./catalog-data";

export type Item = { id: number; t: string; y: number; e: number; no: number; main: boolean };
export type Section = { key: string; name: string; ar: string; items: Item[] };

const AR: Record<string, string> = {
  "Phase One - Heroes Rising": "المرحلة الأولى",
  "Phase Two - Age of Ultron Era": "المرحلة الثانية",
  "Phase Three - Infinity War Saga": "المرحلة الثالثة",
  "Phase Four - Multiverse Begins": "المرحلة الرابعة",
  "Phase Five - Multiverse Expands": "المرحلة الخامسة",
  "Phase Six - Road to Secret Wars": "المرحلة السادسة",
};

let gid = 0;
// IDs must stay identical to the legacy HTML tracker so saved progress keeps working.
export const SECTIONS: Section[] = RAW.map(([name, list], si) => ({
  key: `s${si}`,
  name,
  ar: AR[name] ?? "إضافات",
  items: list.map((r, i) => {
    const [t = "", y = "0", e = "0"] = r.split("|");
    gid++;
    return { id: gid - 1, t, y: +y, e: +e || 0, no: si < 6 ? gid : i + 1, main: si < 6 };
  }),
}));
export const ALL: Item[] = SECTIONS.flatMap((s) => s.items);

export type Progress = {
  d: Record<string, 1>;
  w: Record<string, 1>;
  r: Record<string, 1>;
  n: Record<string, number>;
  // Optional extras (ignored by the legacy tracker): star rating and personal note per item.
  s?: Record<string, number>;
  m?: Record<string, string>;
};
export const freshProgress = (): Progress => ({ d: {}, w: {}, r: {}, n: {}, s: {}, m: {} });

export const epCount = (p: Progress, it: Item) => p.n[it.id] ?? it.e;
export const keysOf = (p: Progress, it: Item) =>
  it.e ? Array.from({ length: epCount(p, it) }, (_, i) => `${it.id}.${i + 1}`) : [String(it.id)];

export function itemStats(p: Progress, it: Item) {
  const ks = keysOf(p, it);
  const dn = ks.filter((k) => p.d[k]).length;
  const wn = ks.filter((k) => p.w[k]).length;
  const watched = ks.length > 0 && wn === ks.length;
  const summary = !!p.r[it.id];
  // Listening to the summary counts as finishing the item (skipped in next-up, counted in stats).
  return { n: ks.length, dn, wn, watched, summary, done: watched || summary, downloaded: ks.length > 0 && dn === ks.length };
}

export function totals(p: Progress, items: Item[] = ALL) {
  let n = 0, d = 0, w = 0, items_w = 0, items_d = 0;
  for (const it of items) {
    const s = itemStats(p, it);
    n += s.n; d += s.dn; w += s.done ? s.n : s.wn;
    if (s.done) items_w++;
    if (s.downloaded) items_d++;
  }
  return { n, d, w, items: items.length, items_w, items_d, pw: n ? Math.round((w / n) * 100) : 0, pd: n ? Math.round((d / n) * 100) : 0 };
}

export const nextUp = (p: Progress) => ALL.find((it) => !itemStats(p, it).done);

// "Essential for the story" picks, by title, for viewers in a hurry.
const ESSENTIAL = new Set([
  "Iron Man", "Captain America The First Avenger", "The Avengers", "Captain America The Winter Soldier",
  "Guardians of the Galaxy", "Avengers Age of Ultron", "Captain America Civil War", "Doctor Strange",
  "Thor Ragnarok", "Black Panther", "Avengers Infinity War", "Captain Marvel", "Avengers Endgame",
  "WandaVision", "Loki Season 1", "Spider-Man No Way Home", "Doctor Strange in the Multiverse of Madness",
  "Loki Season 2", "The Marvels", "Deadpool & Wolverine", "Captain America Brave New World", "Thunderbolts*",
  "Fantastic Four First Steps", "Avengers Doomsday", "Avengers Secret Wars",
]);
export const isEssential = (it: Item) => ESSENTIAL.has(it.t);

// Release order: stable sort by year (catalog order is the story/watch order).
export const RELEASE: Item[] = [...ALL].sort((a, b) => a.y - b.y);

export const ratingOf = (p: Progress, it: Item) => p.s?.[it.id] ?? 0;
export const noteOf = (p: Progress, it: Item) => p.m?.[it.id] ?? "";

export type Achievement = { key: string; label: string; desc: string; got: boolean };
export function achievements(p: Progress): Achievement[] {
  const t = totals(p);
  const ess = ALL.filter(isEssential);
  const list: Achievement[] = [
    { key: "first", label: "البداية", desc: "خلّصت أول عمل", got: t.items_w >= 1 },
    { key: "ten", label: "متابع", desc: "خلّصت 10 أعمال", got: t.items_w >= 10 },
    { key: "fifty", label: "خبير", desc: "خلّصت 50 عمل", got: t.items_w >= 50 },
    { key: "ess", label: "فاهم القصة", desc: "خلّصت كل الأعمال المهمة", got: ess.every((it) => itemStats(p, it).done) },
    ...SECTIONS.slice(0, 6).map((s) => ({ key: s.key, label: `خلّصت ${s.ar}`, desc: s.name, got: s.items.every((it) => itemStats(p, it).done) })),
    { key: "all", label: "أسطورة", desc: "خلّصت كل حاجة", got: t.items_w === t.items },
  ];
  return list;
}

// Share code: bitset of finished item IDs, base64url. No account data leaves the link.
export function encodeShare(p: Progress): string {
  const bytes = new Uint8Array(Math.ceil(ALL.length / 8));
  ALL.forEach((it) => { if (itemStats(p, it).done) { const index = it.id >> 3; bytes[index] = (bytes[index] ?? 0) | (1 << (it.id & 7)); } });
  let s = "";
  bytes.forEach((b) => (s += String.fromCharCode(b)));
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
export function decodeShare(code: string): Set<number> {
  const out = new Set<number>();
  try {
    if (!/^[A-Za-z0-9_-]+$/.test(code) || code.length > Math.ceil(ALL.length / 8) * 2) return out;
    const bin = atob(code.replace(/-/g, "+").replace(/_/g, "/"));
    for (let i = 0; i < bin.length; i++) for (let b = 0; b < 8; b++) if (i * 8 + b < ALL.length && bin.charCodeAt(i) & (1 << b)) out.add(i * 8 + b);
  } catch {}
  return out;
}
