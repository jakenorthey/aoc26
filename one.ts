import fs from "fs";

const containerIds: number[] = fs
  .readFileSync("one.txt", "utf8")
  .split(/\r?\n/)
  .filter((line) => line.trim() !== "")
  .map((line) => parseInt(line, 10));

const containerIdCounts = new Map<number, number>();

containerIds.forEach((containerId) => {
  containerIdCounts.set(
    containerId,
    (containerIdCounts.get(containerId) ?? 0) + 1,
  );
});

const containerIdCountsDescending = [...containerIdCounts].sort(
  ([, firstCount], [, secondCount]) => secondCount - firstCount,
);

console.log(
  `${containerIdCountsDescending[0][0]} * ${containerIdCountsDescending[1][0]} * ${containerIdCountsDescending[2][0]} = ${containerIdCountsDescending[0][0] * containerIdCountsDescending[1][0] * containerIdCountsDescending[2][0]}`,
);

const containerIdCountsAscending = [...containerIdCounts].sort(
  ([, firstCount], [, secondCount]) => firstCount - secondCount,
);

console.log(
  `${containerIdCountsAscending[0][0]}: ${containerIdCountsAscending[0][1]}\n${containerIdCountsAscending[1][0]}: ${containerIdCountsAscending[1][1]}\n${containerIdCountsAscending[2][0]}: ${containerIdCountsAscending[2][1]}`,
);
console.log(
  `${containerIdCountsAscending[0][0]} * ${containerIdCountsAscending[1][0]} * ${containerIdCountsAscending[2][0]} = ${containerIdCountsAscending[0][0] * containerIdCountsAscending[1][0] * containerIdCountsAscending[2][0]}`,
);
