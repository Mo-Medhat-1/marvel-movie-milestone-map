import { describe, expect, it } from "vitest";
import { ALL, RELEASE, achievements, decodeShare, encodeShare, freshProgress, isEssential, nextUp, totals } from "@/lib/catalog";

describe("summary counts as done", () => {
  it("skips an item marked as summary-heard in next-up", () => {
    const p = freshProgress();
    p.r[String(ALL[0]!.id)] = 1;
    expect(nextUp(p)?.id).toBe(ALL[1]!.id);
  });
  it("counts a summary-heard item as finished in stats", () => {
    const p = freshProgress();
    p.r[String(ALL[0]!.id)] = 1;
    expect(totals(p).items_w).toBe(1);
  });
});

describe("new features", () => {
  it("release order preserves all legacy IDs and sorts by year", () => {
    expect(RELEASE.map((item) => item.y)).toEqual(ALL.map((item) => item.y).sort((a, b) => a - b));
    expect(RELEASE.map((item) => item.id).sort((a, b) => a - b)).toEqual(ALL.map((item) => item.id).sort((a, b) => a - b));
  });
  it("marks Iron Man essential but not The Incredible Hulk", () => {
    expect(ALL.filter(isEssential).some((item) => item.t === "Iron Man")).toBe(true);
    expect(ALL.filter(isEssential).some((item) => item.t === "The Incredible Hulk")).toBe(false);
  });
  it("sharing excludes ratings and private notes", () => {
    const p = freshProgress();
    p.r[0] = 1;
    const before = encodeShare(p);
    p.s = { 0: 5 }; p.m = { 0: "private note" };
    expect(encodeShare(p)).toBe(before);
    expect([...decodeShare(before)]).toEqual([0]);
  });
  it("invalid share codes cannot include nonexistent catalog IDs", () => {
    expect(decodeShare("%%%").size).toBe(0);
    expect([...decodeShare(btoa(String.fromCharCode(255).repeat(Math.ceil(ALL.length / 8))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, ""))].every((id) => id < ALL.length)).toBe(true);
  });
  it("ten-item badge unlocks at ten finished works, including summaries", () => {
    const p = freshProgress();
    ALL.slice(0, 9).forEach((item) => { p.r[item.id] = 1; });
    expect(achievements(p).find((badge) => badge.key === "ten")?.got).toBe(false);
    const tenth = ALL[9];
    if (!tenth) throw new Error("Missing tenth item");
    p.r[tenth.id] = 1;
    expect(achievements(p).find((badge) => badge.key === "ten")?.got).toBe(true);
  });
  it("share link round-trips finished items", async () => {
    const { encodeShare, decodeShare } = await import("@/lib/catalog");
    const p = freshProgress();
    p.w[String(ALL[3]!.id)] = 1;
    p.r[String(ALL[9]!.id)] = 1;
    expect([...decodeShare(encodeShare(p))].sort((a, b) => a - b)).toEqual([ALL[3]!.id, ALL[9]!.id]);
  });
  it("phase one achievement unlocks only when every phase-one item is done", async () => {
    const { achievements, SECTIONS } = await import("@/lib/catalog");
    const p = freshProgress();
    SECTIONS[0]!.items.slice(1).forEach((it) => (p.r[it.id] = 1));
    expect(achievements(p).find((a) => a.key === "s0")!.got).toBe(false);
    p.r[SECTIONS[0]!.items[0]!.id] = 1;
    expect(achievements(p).find((a) => a.key === "s0")!.got).toBe(true);
  });
});

describe("doomsday prep and essentials", async () => {
  const c = await import("@/lib/catalog");
  it("paths have 17 / 23 / 32 works", () => {
    expect(c.doomsdayItems("short").length).toBe(17);
    expect(c.doomsdayItems("recommended").length).toBe(23);
    expect(c.doomsdayItems("full").length).toBe(32);
  });
  it("every doomsday entry is a unique catalog work with a reason", () => {
    expect(new Set(c.DOOMSDAY.map((d) => d.id)).size).toBe(32);
    expect(c.DOOMSDAY.every((d) => d.why.length > 0 && c.ALL.some((it) => it.id === d.id))).toBe(true);
  });
  it("legacy IDs are unchanged and new works get new IDs", () => {
    expect(c.LEGACY_COUNT).toBe(114);
    expect(c.byTitle("Iron Man")!.id).toBe(0);
    expect(c.byTitle("Wonder Man")!.id).toBeGreaterThanOrEqual(114);
  });
  it("story star covers Thor and Agatha but not Quantumania or Secret Invasion", () => {
    const ess = c.ALL.filter(c.isEssential).map((it) => it.t);
    expect(ess).toContain("Thor");
    expect(ess).toContain("Agatha All Along");
    expect(ess).not.toContain("Ant-Man and the Wasp Quantumania");
    expect(ess).not.toContain("Secret Invasion");
  });
});
