import assert from "node:assert/strict";
import fs from "fs";
import path from "path";

type KeyFunc = (input: number) => number;
type KeyType = {
  matches: (key: string) => boolean;
  create: (key: string) => KeyFunc;
};
const keyTypes: KeyType[] = [
  {
    matches: (key) => key === "oct",
    create: () => (input: number) => parseInt(input.toString(8)),
  },
  {
    matches: (key) => key.startsWith("*"),
    create: (key) => {
      const multiplier = parseInt(key.substring(1));
      return (input: number) => input * multiplier;
    },
  },
  {
    matches: (key) => key.startsWith("/"),
    create: (key) => {
      const divisor = parseInt(key.substring(1));
      return (input: number) => Math.floor(input / divisor);
    },
  },
  {
    matches: (key) => key === "bksp",
    create: () => (input: number) => {
      if (input < 10) {
        return 0;
      }
      const strung = input.toString();
      return parseInt(strung.substring(0, strung.length - 1));
    },
  },
  {
    matches: (key) => /^\d+$/.test(key),
    create: (key) => {
      const append = parseInt(key);
      return (input: number) =>
        input == 0 ? append : parseInt(input.toString() + "" + append);
    },
  },
  {
    matches: (key) => key.indexOf("->") > 0,
    create: (key) => {
      const [from, to] = key.split("->");
      return (input: number) => parseInt(input.toString().replaceAll(from, to));
    },
  },
];

const parseKey = (key: string) => {
  assert.ok(key.length > 2);
  assert.ok(key.charAt(0) == "[");
  assert.ok(key.charAt(key.length - 1) == "]");
  const command = key.substring(1, key.length - 1);
  const keyType = keyTypes.find((keyType) => keyType.matches(command));
  assert.ok(keyType !== undefined);
  return keyType.create(command);
};

const buildCalculator = (keys: string[]) => {
  return keys.map((key) => parseKey(key));
};

const pressButtons = (calculator: KeyFunc[], set: Set<number>) => {
  const nextSet = new Set(set);
  set.forEach((input) => {
    calculator.forEach((buttonFn) => {
      nextSet.add(buttonFn(input));
    });
  });
  return nextSet;
};

if (import.meta.main) {
  console.log("PROBLEM 05.1");
  const keys: string[] = fs
    .readFileSync(path.resolve(import.meta.dirname, "five.txt"), "utf8")
    .split(" ");
  const calculator = buildCalculator(keys);
  let curSet = new Set([0]);
  for (let i = 0; i < 3; i++) {
    curSet = pressButtons(calculator, curSet);
  }
  console.log(curSet);
  const sum = Array.from(curSet).reduce((agg, cur) => agg + cur, 0);
  console.log(sum);
}

export { parseKey, buildCalculator, KeyFunc };
