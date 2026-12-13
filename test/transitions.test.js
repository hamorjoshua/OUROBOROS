import test from "node:test";
import assert from "node:assert/strict";
import { initRun, simulateAction, legalActions } from "../src/engine.js";
test("seeded runs replay exactly through JSON and only legal actions advance play", () => {
  for (const seed of [1, 19, 75]) {
    let original = initRun(seed),
      random = seed;
    assert.deepEqual(original, initRun(seed));
    assert.throws(() => simulateAction(original, ["invalid"]));
    for (let turn = 0; turn < 380 && !original.result; turn++) {
      const snapshot = JSON.stringify(original),
        actions = legalActions(original);
      assert.ok(actions.length, "nonterminal position has a move");
      random = (Math.imul(random, 1664525) + 1013904223) >>> 0;
      const a = actions[random % actions.length],
        next = simulateAction(original, a);
      assert.equal(JSON.stringify(original), snapshot);
      assert.deepEqual(next, simulateAction(JSON.parse(snapshot), a));
      original = next;
    }
    assert.ok(["Victory", "Defeat"].includes(original.result));
    assert.deepEqual(legalActions(original), []);
  }
});

test("a detonating hazard causes the fourth scar immediately", () => {
  const s = initRun();
  s.stack.splice(s.stack.indexOf("H01"), 1);
  s.stack.unshift("H01");
  s.level.H01 = 3;
  s.scars = 3;
  const next = simulateAction(s, ["Pass", "H01"]);
  assert.equal(next.scars, 4);
  assert.equal(next.result, "Defeat");
  assert.equal(next.level.H01, 2);
});
