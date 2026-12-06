import { test } from "node:test";
import assert from "node:assert/strict";
import { parseNode, LightNode } from "./six.ts";

test("Parse node", () => {
  const nodes = new Map<number, LightNode>();
  const node = parseNode(nodes, "636-282");
  assert.strictEqual(636, node.id);
  assert.deepStrictEqual(Array.from(node.edges), [282]);
});
