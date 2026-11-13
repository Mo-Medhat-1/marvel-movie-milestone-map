import { describe, expect, it } from "vitest";
import { ALL, freshProgress, nextUp, totals } from "@/lib/catalog";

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
