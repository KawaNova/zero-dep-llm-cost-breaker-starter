import assert from "node:assert/strict";
import { estimateCostUsd, extractBalancedJson } from "./starter.mjs";

// Cost math
const cost = estimateCostUsd({ inputPer1M: 0.2, outputPer1M: 0.8 }, 250, 80);
assert.equal(cost, 0.000114);
assert.throws(() => estimateCostUsd(null, 100, 100), /inputPer1M/);

// Direct JSON
const direct = extractBalancedJson('{"status":"ok"}');
assert.equal(direct.ok, true);
assert.equal(direct.source, "direct");
assert.equal(direct.value.status, "ok");

// Prose-wrapped unfenced JSON with escaped brace inside string
const wrapped = 'Sure! Result: {"id":"INV-9","note":"has } brace","total":420} Hope that helps.';
const balanced = extractBalancedJson(wrapped);
assert.equal(balanced.ok, true);
assert.equal(balanced.source, "balanced");
assert.equal(balanced.value.note, "has } brace");

// Invalid input
const bad = extractBalancedJson("No JSON payload here.");
assert.equal(bad.ok, false);

console.log("STARTER TESTS PASSED");
