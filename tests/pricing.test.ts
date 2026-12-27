import test from "node:test";
import assert from "node:assert/strict";
import { CREDIT_PACKS } from "../src/lib/mock-data.ts";

test("paid credit packs have monotonically better value per rupee as tier grows", () => {
  const paid = CREDIT_PACKS.filter((p) => !p.isStarter);
  assert.equal(paid.length, 4, "Expected exactly 4 paid packs for balanced row");

  const unitCosts = paid.map((p) => {
    const weighted = p.basic + p.standard * 2 + p.deep * 3;
    return p.priceInr / weighted;
  });

  for (let i = 1; i < unitCosts.length; i++) {
    assert.ok(
      unitCosts[i] <= unitCosts[i - 1],
      `Pack ${paid[i].name} (₹${unitCosts[i].toFixed(3)}/u) should not cost more per unit than ${paid[i - 1].name} (₹${unitCosts[i - 1].toFixed(3)}/u)`
    );
  }
});
