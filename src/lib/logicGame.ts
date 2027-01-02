import type { Level, LogicCard, Topic } from "./logic";
import { peekStored, setStored, useStored } from "./store";
import { dateKey, uid } from "./utils";

export type Result = "got" | "nearly" | "missed" | "skipped";
// One row per scored card, synced to the "Logic Answers" tab in Drive. Points, streak and mastery
// are worked out from this log, so answers from several devices add up instead of overwriting.
export type LogicAnswer = {
  id: string;
  at: string; // ISO time
  lc: number; // LeetCode number; 0 for a reset or a points-only row
  name: string; // for a reset: the topic, or "Everything"
  result: "got" | "nearly" | "missed" | "earlier" | "reset"; // earlier: solved before answers were logged
  points: number;
};
export type LogicStats = { points: number; run: number; streak: number; solved: number[] };
export type Deck = { picked: Topic[]; level: Level | "All"; order: number[]; at: number; results: Result[]; hinted: boolean; daily?: string; dealt?: string }; // daily: the set's date; dealt: the day it was opened

export const DECK_SIZE = 10;
export const POINTS: Record<Level, number> = { Easy: 10, Medium: 20, Hard: 30 };

export const LOGIC_LOG = "logic.log";
export const useLogicLog = () => useStored<LogicAnswer[]>(LOGIC_LOG, []);
export const useLogicDeck = () => useStored<Deck | null>("logic.deck", null);

export const sortLog = (log: LogicAnswer[]) => [...log].sort((a, b) => a.at.localeCompare(b.at) || a.id.localeCompare(b.id));

// Everything from Drive, plus any answers only this device has.
export function mergeLogs(remote: LogicAnswer[], local: LogicAnswer[]) {
  const known = new Set(remote.map((a) => a.id));
  return sortLog([...remote, ...local.filter((a) => !known.has(a.id))]);
}

export const RESET_ALL = "Everything";

// A reset is a row like any other, so it reaches every device and older answers can't come back.
// Resetting everything clears it all; resetting a topic only clears that topic's solved cards.
export function resetRow(what: Topic | typeof RESET_ALL): LogicAnswer {
  return { id: uid(), at: new Date().toISOString(), lc: 0, name: what, result: "reset", points: 0 };
}

export function statsOf(log: LogicAnswer[], topicOf: (lc: number) => string | undefined): LogicStats {
  let points = 0;
  let run = 0;
  const days = new Set<string>();
  const solved = new Set<number>();
  for (const row of sortLog(log)) {
    if (row.result === "reset") {
      for (const lc of solved) if (row.name === RESET_ALL || topicOf(lc) === row.name) solved.delete(lc);
      if (row.name === RESET_ALL) {
        points = run = 0;
        days.clear();
      }
      continue;
    }
    points += row.points;
    run = row.result === "got" ? run + 1 : 0;
    days.add(dateKey(new Date(row.at)));
    if (row.lc && (row.result === "got" || row.result === "earlier")) solved.add(row.lc);
  }
  // Days in a row up to today. Yesterday also counts, so the streak lasts until today ends.
  const day = new Date();
  if (!days.has(dateKey(day))) day.setDate(day.getDate() - 1);
  let streak = 0;
  for (; days.has(dateKey(day)); day.setDate(day.getDate() - 1)) streak++;
  return { points, run, streak, solved: [...solved] };
}

export function worth(card: LogicCard, hinted: boolean) {
  return POINTS[card.level] / (hinted ? 2 : 1);
}

export function answerRow(card: LogicCard, result: Exclude<Result, "skipped">, hinted: boolean): LogicAnswer {
  const value = worth(card, hinted);
  return { id: uid(), at: new Date().toISOString(), lc: card.lc, name: card.name, result, points: result === "got" ? value : result === "nearly" ? value / 2 : 0 };
}

// The first release kept only totals. Turn them into log rows once, so no progress is lost.
export function carryOverTotals(cards: LogicCard[]) {
  const old = peekStored<{ points: number; lastDay: string; solved: number[] } | null>("logic.stats");
  if (!old) return;
  setStored("logic.stats", null);
  if (!old.lastDay) return;
  const at = new Date(`${old.lastDay}T00:00:00`).toISOString();
  const rows: LogicAnswer[] = old.solved.map((lc) => ({ id: uid(), at, lc, name: cards.find((c) => c.lc === lc)?.name ?? "", result: "earlier", points: 0 }));
  rows.push({ id: uid(), at, lc: 0, name: "Earlier points", result: "earlier", points: old.points });
  setStored<LogicAnswer[]>(LOGIC_LOG, (log) => sortLog([...log, ...rows]), []);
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
