import assert from "node:assert/strict";
import fs from "fs";
import path from "path";
import { buildGraph, findLights, LightNode } from "./six.ts";

const graphToGrid = (lightGraph: Map<number, LightNode>, start: LightNode) => {
  const second = lightGraph.get(Array.from(start.edges)[0])!;
  const firstRow = [start, second];
  const rows = [firstRow];
  let cur = second;
  while (cur.edges.size == 3) {
    const nextEdgeNode = Array.from(cur.edges).find(
      (edge) =>
        lightGraph.get(edge)!.edges.size < 4 &&
        firstRow[firstRow.length - 2].id !== edge,
    )!;
    cur = lightGraph.get(nextEdgeNode)!;
    firstRow.push(cur);
  }
  while (true) {
    const curRowNum = rows.length;
    let col = 0;
    const curRow: LightNode[] = [];
    rows.push(curRow);
    while (rows[curRowNum].length < rows[curRowNum - 1].length) {
      const prevRow = rows[curRowNum - 1];
      const nodeAbove = prevRow[col];
      const usedEdges: number[] = [];
      if (col > 0) {
        usedEdges.push(prevRow[col - 1].id);
      }
      if (col < prevRow.length - 1) {
        usedEdges.push(prevRow[col + 1].id);
      }
      if (curRowNum > 1) {
        usedEdges.push(rows[curRowNum - 2][col].id);
      }
      const thisCellNode = Array.from(nodeAbove.edges).find(
        (edge) => !usedEdges.includes(edge),
      );
      assert.ok(thisCellNode !== undefined);
      curRow.push(lightGraph.get(thisCellNode)!);
      col++;
    }
    if (curRow[col - 1].edges.size == 2) {
      break;
    }
  }
  return rows;
};

if (import.meta.main) {
  console.log("PROBLEM 06.2");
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
  const start = corners[0];
  const lightGrid = graphToGrid(lightGraph, start);
  console.log(lightGrid[0][0].id, Array.from(lightGrid[0][0].edges));
  console.log(
    lightGrid[0][lightGrid[0].length - 1].id,
    Array.from(lightGrid[0][lightGrid[0].length - 1].edges),
  );
  console.log(
    lightGrid[lightGrid.length - 1][0].id,
    Array.from(lightGrid[lightGrid.length - 1][0].edges),
  );
  console.log(
    lightGrid[lightGrid.length - 1][lightGrid[0].length - 1].id,
    Array.from(lightGrid[lightGrid.length - 1][lightGrid[0].length - 1].edges),
  );

  console.log(lightGrid.length, lightGrid[0].length);

  for (let row = 0; row < lightGrid.length; row++) {
    for (let col = 0; col < lightGrid.length; col++) {
      if ([1, 2, 3, 2026].includes(lightGrid[row][col].id)) {
        console.log(`${lightGrid[row][col].id}: ${row}, ${col}`);
      }
    }
  }
  // x+20, y+26

  /*
   * The light with ID 1 goes at coordinates 47,30.
   * The light with ID 2 goes at coordinates 29,59.
   * The light with ID 3 goes at coordinates 56,35.
   * 7+20 = 27, 28+26 = 54
   */
}
