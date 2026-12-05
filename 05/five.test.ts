import { test } from "node:test";
import assert from "node:assert/strict";

import { parseKey } from "./five.js";

test("Replace", () => {
  const replace = parseKey("[1->5]");
  assert.strictEqual(55, replace(15));
  assert.strictEqual(55, replace(55));
  assert.strictEqual(523545556, replace(123141516));
});

test("Multiplier", () => {
  const multiply = parseKey("[*5]");
  assert.strictEqual(25, multiply(5));
  assert.strictEqual(1000, multiply(200));
  assert.strictEqual(0, multiply(0));
});

test("Octal", () => {
  const oct = parseKey("[oct]");
  assert.strictEqual(5, oct(5));
  assert.strictEqual(12, oct(10));
  assert.strictEqual(20, oct(16));
});

test("Append", () => {
  const append = parseKey("[2]");
  assert.strictEqual(2, append(0));
  assert.strictEqual(22, append(2));
});

test("Divider", () => {
  const divide = parseKey("[/7]");
  assert.strictEqual(2, divide(15));
  assert.strictEqual(3, divide(21));
});

test("Backspace", () => {
  const bksp = parseKey("[bksp]");
  assert.strictEqual(1, bksp(15));
  assert.strictEqual(2, bksp(21));
});
