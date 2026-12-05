import { test } from "node:test";
import assert from "node:assert/strict";

import { tryPattern, tryWildcardPattern } from "./four";

test("Pattern matches barcode", () => {
  assert.ok(tryPattern("abc", "abcabcabcab"));
  assert.ok(!tryPattern("abc", "ababcabcab"));
});

test("Pattern matches barcode with wildcards", () => {
  assert.ok(tryPattern("abc", "ab?abca??ab"));
  assert.ok(!tryPattern("abc", "a?abcabcab"));
});

test("Wildcard pattern matches barcode", () => {
  assert.ok(tryWildcardPattern("a?c", "ab?abca??ab"));
});
