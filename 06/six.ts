import assert from "node:assert/strict";
import fs from "fs";
import path from "path";

type LightNode = {
  id: number;
  edges: Set<number>;
};

const parseNode = (nodes: Map<number, LightNode>, nodeDef: string) => {
  const parts = nodeDef.split("-");
  const nodeId = parseInt(parts[0]);
  const edges = parts[1].split(",").map((nodeId) => parseInt(nodeId));
  let node: LightNode | undefined = undefined;
  if (nodes.has(nodeId)) {
    node = nodes.get(nodeId)!;
    edges.forEach(node.edges.add.bind(node.edges));
  } else {
    node = {
      id: nodeId,
      edges: new Set(edges),
    };
  }
  return node;
};

const buildGraph = (nodeDefs: string[]) => {
  const nodes = new Map<number, LightNode>();
  nodeDefs.forEach((nodeDef) => {
    const node = parseNode(nodes, nodeDef);
    nodes.set(node.id, node);
    node.edges.forEach((edge) => {
      if (nodes.has(edge)) {
        const n2 = nodes.get(edge);
        n2?.edges.add(node.id);
      } else {
        const n2 = {
          id: edge,
          edges: new Set([node.id]),
        };
        nodes.set(edge, n2);
      }
    });
  });
  return nodes;
};

const findLights = (
  lightGraph: Map<number, LightNode>,
  criteria: (lightNode: LightNode) => boolean,
) => {
  return Array.from(lightGraph.values()).filter(criteria);
};

const removeEdge = (graph: Map<number, LightNode>, node: LightNode) => {
  graph.delete(node.id);
  node.edges.forEach((edgeNodeId) => {
    const n2 = graph.get(edgeNodeId);
    assert.ok(n2 !== undefined);
    n2.edges.delete(node.id);
  });
};

const removeEdges = (graph: Map<number, LightNode>) => {
  Array.from(graph.values())
    .filter((node) => node.edges.size < 4)
    .forEach((node) => removeEdge(graph, node));
};

if (import.meta.main) {
  console.log("PROBLEM 06.1");
  const connections: string[] = fs
    .readFileSync(path.resolve(import.meta.dirname, "six.txt"), "utf8")
    .split(/\r?\n/);
  const lightGraph = buildGraph(connections);
  const corners = findLights(
    lightGraph,
    (lightNode) => lightNode.edges.size == 2,
  );
  console.log(corners);
  assert.strictEqual(corners.length, 4);
  while (lightGraph.size > 1) {
    removeEdges(lightGraph);
  }
  assert.strictEqual(lightGraph.size, 1);
  console.log(lightGraph.keys().next().value);
}
export { parseNode, LightNode, buildGraph, findLights };
