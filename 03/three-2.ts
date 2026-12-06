import fs from "fs";
import { default as countSquares } from "./three.ts";

const isRotatedSquare = (
  mapLines: string[],
  lineNum: number,
  startIndex: number,
  length: number,
  offset: number,
) => {
  if (lineNum + length >= mapLines.length) {
    return false;
  }
  const rightRotated =
    mapLines[lineNum + offset].charAt(startIndex + length) === "#";
  const leftRotated =
    mapLines[lineNum + length - offset].charAt(startIndex) === "#";
  const bottomRotated =
    mapLines[lineNum + length].charAt(startIndex + length - offset) === "#";
  // console.log(
  //   `Checking line ${lineNum}, start ${startIndex}, length ${length}, offset ${offset}`,
  // );
  // console.log(
  //   `right: ${rightRotated}, bottom: ${bottomRotated}, left: ${leftRotated}`,
  // );
  return rightRotated && leftRotated && bottomRotated;
};

const countRotatedSquares = (mapLines: string[]) => {
  let squareCount = 0;

  for (let lineNum = 0; lineNum < mapLines.length; lineNum++) {
    const line = mapLines[lineNum];
    for (let charIndex = 0; charIndex < line.length; charIndex++) {
      for (
        let secondCharIndex = charIndex + 2;
        secondCharIndex < line.length;
        secondCharIndex++
      ) {
        const length = secondCharIndex - charIndex;
        for (
          let offsetCharIndex = charIndex + 1;
          offsetCharIndex < secondCharIndex;
          offsetCharIndex++
        ) {
          if (line.charAt(offsetCharIndex) === "#") {
            if (
              isRotatedSquare(
                mapLines,
                lineNum,
                charIndex,
                length,
                offsetCharIndex - charIndex,
              )
            ) {
              squareCount++;
            }
          }
        }
      }
    }
  }
  return squareCount;
};

const mapLines: string[] = fs
  .readFileSync("three.txt", "utf8")
  .split(/\r?\n/)
  .filter((line) => line.trim() !== "");
const regSquares = countSquares(mapLines);
const rotatedSquares = countRotatedSquares(mapLines);
console.log(
  `${regSquares} + ${rotatedSquares} = ${regSquares + rotatedSquares}`,
);
