import fs from "fs";

import colors from "../colors.ts";

const tryPattern = (pattern: string, barcode: string) => {
  for (let i = 0; i <= barcode.length / pattern.length; i++) {
    for (let j = 0; j < pattern.length; j++) {
      if (pattern.length * i + j >= barcode.length) {
        break;
      }
      const curChar = barcode.charAt(pattern.length * i + j);
      if (pattern.charAt(j) !== curChar && curChar !== "?") {
        return false;
      }
    }
  }
  return true;
};

const tryWildcardPattern = (pattern: string, barcode: string) => {
  const firstWildcard = pattern.indexOf("?");
  if (firstWildcard < 0) {
    return tryPattern(pattern, barcode);
  }
  for (let i = 0; i < colors.length; i++) {
    const specificPattern = pattern.replace("?", colors[i]);
    if (tryWildcardPattern(specificPattern, barcode)) {
      return true;
    }
  }
  return false;
};

const findMinimimumInstructionLength = (barcode: string) => {
  for (let len = 1; len <= barcode.length; len++) {
    const pattern = barcode.substring(0, len);
    const matched = tryWildcardPattern(pattern, barcode);
    if (matched) {
      return len;
    }
  }
  return barcode.length;
};

const countBarcodeInstructions = (barcodes: string[]) => {
  let instructionCount = 0;

  for (let lineNum = 0; lineNum < barcodes.length; lineNum++) {
    const matchingLength = findMinimimumInstructionLength(barcodes[lineNum]);
    instructionCount += matchingLength;
  }
  return instructionCount;
};

if (import.meta.main) {
  console.log("PROBLEM 4.1");
  const barcodes: string[] = fs
    .readFileSync("four.txt", "utf8")
    .split(/\r?\n/)
    .filter((line) => line.trim() !== "");

  const count = countBarcodeInstructions(barcodes);
  console.log(count);
}
export { tryPattern, tryWildcardPattern };
