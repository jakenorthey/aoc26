import fs from "fs";

const tryWildcardPattern = (pattern: string, barcode: string) => {
  let curPattern = pattern;
  for (let i = 0; i <= barcode.length / pattern.length; i++) {
    for (let j = 0; j < pattern.length; j++) {
      if (pattern.length * i + j >= barcode.length) {
        break;
      }
      const curBarcodeChar = barcode.charAt(pattern.length * i + j);
      if (curBarcodeChar === "?") {
        continue;
      }
      const curPatternChar = curPattern.charAt(j);
      // a?c a???bc
      if (curPatternChar === "?") {
        if (curBarcodeChar !== "?") {
          // update pattern with discovered char
          curPattern =
            curPattern.slice(0, j) + curBarcodeChar + curPattern.slice(j + 1);
        } else {
          continue;
        }
      } else if (curPatternChar !== curBarcodeChar) {
        return false;
      }
    }
  }
  return true;
};

const findMinimimumInstructionLength = (barcode: string) => {
  for (let len = 1; len <= barcode.length; len++) {
    console.log("trying len", len);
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

// if (import.meta.main) {
console.log("PROBLEM 4.2");
const barcodes: string[] = fs
  .readFileSync("four.txt", "utf8")
  .split(/\r?\n/)
  .filter((line) => line.trim() !== "");

const oneBarcode = barcodes.join("");

const count = countBarcodeInstructions(barcodes);
console.log(count);
console.log(oneBarcode);
console.log(countBarcodeInstructions([oneBarcode]));
// }
export { tryPattern, tryWildcardPattern };
