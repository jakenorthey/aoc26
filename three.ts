import fs from "fs";

const countSquares = (mapLines: string[]) => {
  let squareCount = 0;
  for (let lineNum = 0; lineNum < mapLines.length; lineNum++) {
    const line = mapLines[lineNum];
    for (let charIndex = 0; charIndex < line.length; charIndex++) {
      if (line.charAt(charIndex) !== "#") {
        continue;
      }
      for (
        let secondCharIndex = charIndex + 1;
        secondCharIndex < line.length;
        secondCharIndex++
      ) {
        if (line.charAt(secondCharIndex) !== "#") {
          continue;
        }
        const length = secondCharIndex - charIndex;
        const nextLine = lineNum + length;
        if (nextLine < mapLines.length) {
          if (
            mapLines[nextLine].charAt(charIndex) === "#" &&
            mapLines[nextLine].charAt(secondCharIndex) === "#"
          ) {
            squareCount++;
          }
        }
      }
    }
  }
  return squareCount;
};

if (import.meta.main) {
  const mapLines: string[] = fs
    .readFileSync("three.txt", "utf8")
    .split(/\r?\n/)
    .filter((line) => line.trim() !== "");

  console.log(countSquares(mapLines));
}

export default countSquares;
