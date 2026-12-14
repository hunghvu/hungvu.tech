import { expect, test } from "vitest";
import { transformerLineNumbers } from "../../src/utils/line-numbers";

function run(meta: string, lines: number) {
  const node = {
    properties: {} as Record<string, unknown>,
    children: Array.from({ length: lines }, () => ({ type: "element" })),
  };
  // @ts-expect-error - only the parts of the Shiki context the transformer reads
  transformerLineNumbers.code?.call({ options: { meta: { __raw: meta } } }, node);
  return node.properties;
}

test("marks blocks that ask for line numbers", () => {
  expect(run("showLineNumbers", 12)).toEqual({
    "data-line-numbers": "",
    "data-line-numbers-max-digits": 2,
  });
});

test("leaves other blocks alone", () => {
  expect(run("", 12)).toEqual({});
});
