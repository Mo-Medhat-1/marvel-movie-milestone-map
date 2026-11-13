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
