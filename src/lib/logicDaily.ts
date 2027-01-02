import type { LogicCard } from "./logic";
import { RESET_ALL, type LogicAnswer } from "./logicGame";
import { addDays, dateKey, parseDateKey } from "./utils";

// One file per day, named by date, holding five cards. An evening job adds them about a week ahead
// (see scripts/daily.py), and each set opens by itself at 5 AM on its date.
export type DailySet = { date: string; cards: LogicCard[] };

const files = import.meta.glob<LogicCard[]>("./logic/daily/*.json", { eager: true, import: "default" });
export const DAILY: DailySet[] = Object.entries(files)
  .map(([path, cards]) => ({ date: path.slice(-15, -5), cards }))
  .sort((a, b) => a.date.localeCompare(b.date));

const OPENS_AT = 5;
const CATCH_UP_DAYS = 7;

// The challenge day runs from 5 AM to 5 AM, so finishing just after midnight still counts.
export function challengeDay(at: Date) {
  const day = new Date(at);
  day.setHours(day.getHours() - OPENS_AT);
  return dateKey(day);
}

export const dailySet = (date?: string) => DAILY.find((set) => set.date === date);

export type DailyProgress = { done: number[]; streak: number; unfinished: { date: string; left: number }[] };

// A card counts as done once it has any score, even a miss. The streak needs all of a day's cards on that day.
export function dailyProgress(log: LogicAnswer[], today: string): DailyProgress {
  const resets = log.filter((row) => row.result === "reset" && row.name === RESET_ALL).map((row) => row.at).sort();
  const since = resets[resets.length - 1] ?? "";
  const scored = new Map<number, Set<string>>();
  for (const row of log) {
    if (!row.lc || row.at <= since || row.result === "earlier") continue;
    scored.set(row.lc, (scored.get(row.lc) ?? new Set()).add(challengeDay(new Date(row.at))));
  }
  const open = DAILY.filter((set) => set.date <= today && (!since || set.date >= challengeDay(new Date(since)))).reverse();
  let streak = 0;
  for (const set of open) {
    if (set.cards.every((card) => scored.get(card.lc)?.has(set.date))) streak++;
    else if (set.date !== today) break;
  }
  const oldest = dateKey(addDays(parseDateKey(today), -CATCH_UP_DAYS));
  return {
    done: [...scored.keys()],
    streak,
    unfinished: open
      .filter((set) => set.date !== today && set.date >= oldest)
      .map((set) => ({ date: set.date, left: set.cards.filter((card) => !scored.has(card.lc)).length }))
      .filter((set) => set.left > 0),
  };
}
