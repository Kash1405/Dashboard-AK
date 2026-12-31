import type { Level, LogicCard, Topic } from "./logic";
import { useStored } from "./store";
import { dateKey } from "./utils";

export type Result = "got" | "nearly" | "missed" | "skipped";
export type LogicStats = {
  points: number;
  run: number; // "Got it" answers in a row
  streak: number; // days in a row, as of lastDay
  lastDay: string;
  solved: number[]; // LeetCode numbers marked "Got it" at least once
};
export type Deck = { picked: Topic[]; level: Level | "All"; order: number[]; at: number; results: Result[]; hinted: boolean };

export const DECK_SIZE = 10;
export const POINTS: Record<Level, number> = { Easy: 10, Medium: 20, Hard: 30 };

export const useLogicStats = () => useStored<LogicStats>("logic.stats", { points: 0, run: 0, streak: 0, lastDay: "", solved: [] });
export const useLogicDeck = () => useStored<Deck | null>("logic.deck", null);

const yesterday = () => {
  const day = new Date();
  day.setDate(day.getDate() - 1);
  return dateKey(day);
};

// A streak stays alive through the day after the last answer.
export const currentStreak = (stats: LogicStats) => (stats.lastDay === dateKey() || stats.lastDay === yesterday() ? stats.streak : 0);

export function worth(card: LogicCard, hinted: boolean) {
  return POINTS[card.level] / (hinted ? 2 : 1);
}

export function score(stats: LogicStats, card: LogicCard, result: Result, hinted: boolean): LogicStats {
  if (result === "skipped") return stats;
  const today = dateKey();
  const value = worth(card, hinted);
  return {
    points: stats.points + (result === "got" ? value : result === "nearly" ? value / 2 : 0),
    run: result === "got" ? stats.run + 1 : 0,
    streak: stats.lastDay === today ? stats.streak : currentStreak(stats) + 1,
    lastDay: today,
    solved: result === "got" && !stats.solved.includes(card.lc) ? [...stats.solved, card.lc] : stats.solved,
  };
}

function shuffle<T>(list: T[]) {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

// Ten random cards from the chosen topics and level (no topics = random), unsolved ones first.
export function deal(cards: LogicCard[], picked: Topic[], level: Deck["level"], solved: number[]): Deck {
  const pool = shuffle(cards.filter((c) => (!picked.length || picked.includes(c.topic)) && (level === "All" || c.level === level)));
  const fresh = pool.filter((c) => !solved.includes(c.lc));
  const known = pool.filter((c) => solved.includes(c.lc));
  return { picked, level, order: [...fresh, ...known].slice(0, DECK_SIZE).map((c) => c.lc), at: 0, results: [], hinted: false };
}
