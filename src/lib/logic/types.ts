export const TOPICS = ["Arrays", "Strings", "Hash maps", "Two pointers", "Sliding window", "Stacks", "Linked lists", "Binary search", "Trees", "Graphs", "Heaps", "Intervals", "Greedy", "Backtracking", "Dynamic programming", "Bits and math"] as const;
export type Topic = (typeof TOPICS)[number];
export type Level = "Easy" | "Medium" | "Hard";

export type LogicCard = {
  lc: number; // LeetCode problem number
  name: string;
  topic: Topic;
  level: Level;
  title: string;
  story: string;
  rules?: string[]; // daily cards spell out their rules
  ask: string;
  tiles: string; // the example, one tile per space-separated piece
  tail: string; // text after the tiles
  why?: string; // daily cards explain the example
  hint: string;
  key: string; // the idea in one line
  steps: string[];
  desc: string; // the LeetCode problem in our own words
  code: string; // plain functions; pythonOf() adds the "class Solution" wrapper
  time: string;
  space: string;
};
