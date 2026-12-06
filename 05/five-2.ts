import path from "path";
import fs from "fs";
import { buildCalculator, KeyFunc } from "./five.ts";

const decorateCalculator = (
  calculator: KeyFunc[],
  decorator: (fn: KeyFunc) => KeyFunc,
) => {
  return calculator.map((fn) => {
    return decorator(fn);
  });
};

const pressButtons = (calculator: KeyFunc[], set: Set<number>) => {
  const nextSet = new Set<number>();
  set.forEach((input) => {
    calculator.forEach((buttonFn) => {
      nextSet.add(buttonFn(input));
    });
  });
  return nextSet;
};

const calculateAllNumbers = (calculator: KeyFunc[]) => {
  let wholeSet = new Set<number>();
  let curSet = new Set([0]);
  while (curSet.size > 0) {
    curSet = pressButtons(calculator, curSet);
    Array.from(curSet)
      .filter(wholeSet.has.bind(wholeSet))
      .forEach(curSet.delete.bind(curSet));
    curSet.forEach(wholeSet.add.bind(wholeSet));
  }
  return wholeSet;
};

if (import.meta.main) {
  console.log("PROBLEM 05.2");
  const keys: string[] = fs
    .readFileSync(path.resolve(import.meta.dirname, "five.txt"), "utf8")
    .split(" ");
  const origCalculator = buildCalculator(keys);
  const calculator = decorateCalculator(origCalculator, (fn) => {
    return (input) => {
      const output = fn(input);
      if (output > 9999) {
        return input;
      }
      return output;
    };
  });
  const wholeSet = calculateAllNumbers(calculator);
  const sum = Array.from(wholeSet).reduce((agg, cur) => agg + cur, 0);
  console.log(sum);
}
