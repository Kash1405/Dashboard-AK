import { basics } from "./basics";
import { choices } from "./choices";
import { more } from "./more";
import { recursion } from "./recursion";
import { starter } from "./starter";
import { structures } from "./structures";
import type { LogicCard } from "./types";

export * from "./types";

export const CARDS: LogicCard[] = [...starter, ...basics, ...structures, ...choices, ...recursion, ...more];

// Python 3 as LeetCode expects it: loose functions go inside "class Solution", below any imports.
export function pythonOf(card: LogicCard) {
  const lines = card.code.split("\n");
  const start = lines.findIndex((line) => /^(def|class) /.test(line));
  if (lines[start].startsWith("class ")) return card.code;
  const body = lines.slice(start).map((line) => (line ? `    ${line}` : line));
  return [...lines.slice(0, start), "class Solution:", ...body].join("\n");
}

export const leetcodeUrl = (card: LogicCard) =>
  `https://leetcode.com/problems/${card.name.toLowerCase().replace(/[^a-z0-9 -]/g, "").replace(/[ -]+/g, "-")}/`;
