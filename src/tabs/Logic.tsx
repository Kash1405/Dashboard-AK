import { useEffect, useLayoutEffect, useMemo, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { Icon, Panel } from "../components/ui";
import { CARDS, TOPICS, leetcodeUrl, pythonOf, type LogicCard, type Topic } from "../lib/logic";
import { DAILY, challengeDay, dailyProgress, dailySet } from "../lib/logicDaily";
import { RESET_ALL, answerRow, carryOverTotals, deal, resetRow, statsOf, useLogicDeck, useLogicLog, worth, type Deck, type Result } from "../lib/logicGame";
import { dateKey, parseDateKey, useNow } from "../lib/utils";

const levels: Deck["level"][] = ["All", "Easy", "Medium", "Hard"];
const byNumber = new Map([...CARDS, ...DAILY.flatMap((set) => set.cards)].map((card) => [card.lc, card]));
const PYTHON = /(#.*$)|("[^"\n]*")|\b(class|def|return|for|in|if|elif|else|while|not|and|or|is|from|import|as|lambda|nonlocal|break|continue|None|True|False|self)\b|\b(\d+)\b/gm;

function Python({ code }: { code: string }) {
  const out: ReactNode[] = [];
  let end = 0;
  for (const match of code.matchAll(PYTHON)) {
    out.push(code.slice(end, match.index));
    const kind = match[1] ? "comment" : match[2] ? "string" : match[3] ? "keyword" : "number";
    out.push(<span key={match.index} className={`py-${kind}`}>{match[0]}</span>);
    end = match.index + match[0].length;
  }
  out.push(code.slice(end));
  return <pre tabIndex={0}><code>{out}</code></pre>;
}

function CopyButton({ text }: { text: string }) {
  const [label, setLabel] = useState("Copy");
  const copy = () => navigator.clipboard.writeText(text).then(() => setLabel("Copied"), () => setLabel("Couldn't copy"));
  return <button className="text-button" onClick={copy}>{label}</button>;
}

type CardProps = {
  card: LogicCard;
  showTopic: boolean;
  hinted: boolean;
  onHint: () => void;
  onResult: (result: Result) => void;
};

function FlashCard({ card, showTopic, hinted, onHint, onResult }: CardProps) {
  const [flipped, setFlipped] = useState(false);
  const [plain, setPlain] = useState(false); // the same question without the story
  const [height, setHeight] = useState<number>();
  const front = useRef<HTMLElement>(null);
  const back = useRef<HTMLElement>(null);
  const code = pythonOf(card);
  const value = worth(card, hinted);

  // The faces overlap, so the card takes the height of whichever one is showing.
  useLayoutEffect(() => {
    const face = (flipped ? back : front).current!;
    const fit = () => setHeight(face.offsetHeight);
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(face);
    return () => observer.disconnect();
  }, [flipped]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey || event.repeat || document.querySelector("dialog[open]")) return;
      const target = event.target as HTMLElement;
      if (target.closest("input, textarea, select")) return;
      if (event.key === " " && !target.closest("button, a")) {
        event.preventDefault();
        setFlipped(!flipped);
      } else if (event.key.toLowerCase() === "h" && !flipped && !hinted) onHint();
      else if (event.key.toLowerCase() === "p" && !flipped) setPlain(!plain);
      else if (flipped && ["1", "2", "3"].includes(event.key)) onResult((["missed", "nearly", "got"] as const)[Number(event.key) - 1]);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const onClick = (event: MouseEvent) => {
    if ((event.target as HTMLElement).closest("button, a, pre") || String(window.getSelection())) return;
    setFlipped(!flipped);
  };

  return (
    <div className={`logic-card ${flipped ? "flipped" : ""}`} style={{ height }} onClick={onClick}>
      <section className="logic-face logic-front" ref={front} inert={flipped} aria-label="Riddle">
        <div className="logic-meta">
          <span><b className={`logic-${card.level.toLowerCase()}`}>{card.level}</b> · {showTopic || hinted ? card.topic : "Topic hidden"}</span>
          <span>Worth {value} points</span>
        </div>
        <div className="logic-riddle">
          <h2>{card.title}</h2>
          <p>{card.story}</p>
          {card.rules && <ul>{card.rules.map((rule) => <li key={rule}>{rule}</li>)}</ul>}
          <p className="logic-ask">{card.ask}</p>
          <div className="logic-tiles">
            {card.tiles.split(" ").map((tile, i) => (tile === "|" ? <i key={i} className="gap"/> : <i key={i}>{tile}</i>))}
            <span>{card.tail}</span>
          </div>
          {card.why && <p className="logic-why">{card.why}</p>}
        </div>
        {plain && <p className="logic-plain"><b>In plain words</b>{card.desc}</p>}
        {hinted && <p className="logic-hint">{card.hint}</p>}
        <div className="logic-actions">
          <button className="secondary-button" onClick={() => setPlain(!plain)} aria-expanded={plain}>{plain ? "Hide plain version" : "Plain version"}</button>
          <button className="secondary-button" onClick={onHint} disabled={hinted}><Icon name="bulb" size={16}/>{hinted ? "Hint used" : "Hint, half points"}</button>
          <button className="secondary-button logic-skip" onClick={() => onResult("skipped")}>Skip</button>
          <button className="primary-button" onClick={() => setFlipped(true)}><Icon name="refresh" size={15}/>Flip card</button>
        </div>
      </section>

      <section className="logic-face logic-back" ref={back} inert={!flipped} aria-label="Answer">
        <div className="logic-back-title">
          <div>
            <h2><b>LC {card.lc}</b> {card.name}</h2>
            <p>{card.desc}</p>
          </div>
          <a href={leetcodeUrl(card)} target="_blank" rel="noreferrer">Open on LeetCode</a>
        </div>
        <div className="logic-answer">
          <div>
            <h3>The logic</h3>
            <p className="logic-key">{card.key}</p>
            <ol>{card.steps.map((step) => <li key={step}>{step}</li>)}</ol>
          </div>
          <div>
            <div className="logic-code-head"><h3>Best solution, Python 3</h3><CopyButton text={code}/></div>
            <Python code={code}/>
            <div className="logic-cost"><div><span>Time</span><b>{card.time}</b></div><div><span>Space</span><b>{card.space}</b></div></div>
          </div>
        </div>
        <div className="logic-rate">
          <p>Did you find the idea?</p>
          <button className="secondary-button" onClick={() => onResult("missed")}>Missed it</button>
          <button className="secondary-button" onClick={() => onResult("nearly")}>Nearly +{value / 2}</button>
          <button className="primary-button" onClick={() => onResult("got")}>Got it +{value}</button>
        </div>
      </section>
    </div>
  );
}

export default function Logic() {
  const [log, setLog] = useLogicLog();
  const now = useNow(60000);
  const today = dateKey(now);
  const day = challengeDay(now);
  const todaySet = dailySet(day);
  const daily = useMemo(() => dailyProgress(log, day), [log, day]);
  const doneToday = todaySet?.cards.filter((c) => daily.done.includes(c.lc)).length ?? 0;
  // Past daily cards join the normal decks. Today's stay out, so Random can't spoil them.
  const pool = useMemo(() => [...CARDS, ...DAILY.filter((set) => set.date < day).flatMap((set) => set.cards)], [day]);
  const stats = useMemo(() => statsOf(log, (lc) => byNumber.get(lc)?.topic), [log, today]); // today: the streak can lapse at midnight
  const [stored, setDeck] = useLogicDeck();
  const dealDaily = (date: string, again = false): Deck => {
    const order = (dailySet(date)?.cards ?? []).map((c) => c.lc).filter((lc) => again || !daily.done.includes(lc));
    return { picked: [], level: "All", order, at: 0, results: [], hinted: false, daily: date, dealt: day };
  };
  const [first] = useState(() => (todaySet && doneToday < todaySet.cards.length ? dealDaily(day) : deal(pool, [], "All", stats.solved)));
  const deck = stored ?? first;
  const card = byNumber.get(deck.order[deck.at]);
  const tries = deck.results.filter((r) => r !== "skipped").length;
  const got = deck.results.filter((r) => r === "got").length;

  useEffect(() => carryOverTotals(CARDS), []);
  // On the first visit of each day, today's set replaces whatever deck was left open.
  useEffect(() => {
    if (deck.dealt !== day && (deck.daily || (todaySet && doneToday < todaySet.cards.length))) setDeck(dealDaily(day));
  }, [deck.daily, deck.dealt, day]);

  const redeal = (picked: Topic[], level: Deck["level"]) => setDeck({ ...deal(pool, picked, level, stats.solved), dealt: day });
  const toggle = (topic: Topic) => redeal(deck.picked.includes(topic) ? deck.picked.filter((t) => t !== topic) : [...deck.picked, topic], deck.level);
  const reset = (what: Topic | typeof RESET_ALL) => {
    const all = what === RESET_ALL;
    if (!window.confirm(all ? "Reset your Logic points, streak and mastery to zero on all your devices?" : `Reset your ${what} mastery on all your devices? Your points and streak stay.`)) return;
    setLog((rows) => [...rows, resetRow(what)]);
    if (all) setDeck({ ...deal(pool, deck.picked, deck.level, []), dealt: day });
  };
  const answer = (result: Result) => {
    if (!card) return;
    if (result !== "skipped") setLog((rows) => [...rows, answerRow(card, result, deck.hinted)]);
    setDeck({ ...deck, order: result === "missed" ? [...deck.order, card.lc] : deck.order, results: [...deck.results, result], at: deck.at + 1, hinted: false });
  };

  const dailyPanel = (date: string) => {
    const set = dailySet(date);
    if (!set) return <Panel className="logic-done"><h2>No set for today</h2><p>{DAILY.some((s) => s.date > date) ? "The next one opens at 5 AM." : "The evening top-up hasn't added one yet."}</p><button className="primary-button" onClick={() => redeal([], "All")}>Play random</button></Panel>;
    const left = set.cards.filter((c) => !daily.done.includes(c.lc)).length;
    if (left) return <Panel className="logic-done"><h2>{left} still to do</h2><p>Skipped cards don't count until you score them.</p><button className="primary-button" onClick={() => setDeck(dealDaily(date))}>Finish the set</button></Panel>;
    return (
      <Panel className="logic-done">
        <h2>{date === day ? "Today's five are done" : "All caught up on this set"}</h2>
        <p>{date === day ? `Daily streak: ${daily.streak}. The next set opens at 5 AM.` : "Late sets don't add to the daily streak."}</p>
        <div className="logic-actions"><button className="secondary-button" onClick={() => setDeck(dealDaily(date, true))}>Go through them again</button><button className="primary-button" onClick={() => redeal([], "All")}>Play random</button></div>
      </Panel>
    );
  };

  return (
    <main className="page logic-page">
      <div className="welcome">
        <div><p className="eyebrow red">LOGIC TRAINING</p><h1>Logic.</h1><p>Find the idea first. The code comes after.</p></div>
        <div className="logic-score">
          <div><span>Points</span><b>{stats.points}</b></div>
          <div><span>In a row</span><b>{stats.run}</b></div>
          <div><span>Day streak</span><b>{stats.streak}</b></div>
        </div>
      </div>

      <div className="logic-filters">
        <div className="logic-topics" role="group" aria-label="Topics">
          <button className={deck.daily ? "active" : ""} aria-pressed={Boolean(deck.daily)} onClick={() => setDeck(dealDaily(day))}><Icon name="calendar" size={16}/>Daily Challenge{todaySet && <b className="logic-count">{doneToday}/{todaySet.cards.length}</b>}</button>
          <button className={deck.picked.length || deck.daily ? "" : "active"} aria-pressed={!deck.picked.length && !deck.daily} onClick={() => redeal([], deck.level)}><Icon name="shuffle" size={16}/>Random</button>
          {TOPICS.map((topic) => (
            <button key={topic} className={deck.picked.includes(topic) ? "active" : ""} aria-pressed={deck.picked.includes(topic)} onClick={() => toggle(topic)}>{topic}</button>
          ))}
        </div>
        <div className="logic-levels" role="group" aria-label="Difficulty">
          {levels.map((level) => <button key={level} className={!deck.daily && deck.level === level ? "active" : ""} aria-pressed={!deck.daily && deck.level === level} onClick={() => redeal(deck.picked, level)}>{level}</button>)}
        </div>
      </div>

      <div className="logic-table">
        <div className="logic-stage">
          {card ? (
            <FlashCard key={`${deck.at}-${card.lc}`} card={card} showTopic={deck.picked.length > 0} hinted={deck.hinted} onHint={() => setDeck({ ...deck, hinted: true })} onResult={answer}/>
          ) : deck.daily ? (
            dailyPanel(deck.daily)
          ) : deck.order.length ? (
            <Panel className="logic-done"><h2>Deck cleared</h2><p>You found the idea on {got} of {tries} tries.</p><button className="primary-button" onClick={() => redeal(deck.picked, deck.level)}>Deal the next deck</button></Panel>
          ) : (
            <Panel className="logic-done"><h2>No cards match</h2><p>There is no {deck.level.toLowerCase()} card in {deck.picked.join(", ")} yet.</p><button className="primary-button" onClick={() => redeal([], "All")}>Back to random</button></Panel>
          )}
        </div>
        <aside className="logic-side">
          <Panel>
            <h2>Daily Challenge</h2>
            {todaySet ? (
              <>
                <div className="logic-pips">{todaySet.cards.map((c) => <i key={c.lc} className={daily.done.includes(c.lc) ? "got" : ""}/>)}</div>
                <p>{doneToday} of {todaySet.cards.length} done today. Daily streak: {daily.streak}.</p>
              </>
            ) : <p>{DAILY.some((set) => set.date > day) ? "The next set opens at 5 AM." : "No set for today."}</p>}
            {daily.unfinished.length > 0 && (
              <div className="logic-late">
                <p>Unfinished from the last week</p>
                {daily.unfinished.map((set) => (
                  <button key={set.date} className="text-button" onClick={() => setDeck(dealDaily(set.date))}>{parseDateKey(set.date).toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "short" })}: {set.left} left</button>
                ))}
              </div>
            )}
          </Panel>
          <Panel>
            <h2>This deck</h2>
            <div className="logic-pips">{deck.order.map((_, i) => <i key={i} className={deck.results[i] ?? (i === deck.at ? "now" : "")}/>)}</div>
            <p>{card ? `Card ${deck.at + 1} of ${deck.order.length}. Missed cards come back at the end.` : "Nothing left in this deck."}</p>
            <p className="logic-keys">Space flips, P shows the plain version, H gives a hint, and 1 to 3 score the card.</p>
          </Panel>
          <Panel>
            <h2>Topic mastery</h2>
            {TOPICS.map((topic) => {
              const all = pool.filter((c) => c.topic === topic);
              const solved = all.filter((c) => stats.solved.includes(c.lc)).length;
              return (
                <div className="logic-mastery" key={topic}>
                  <span>{topic}</span>
                  <span>
                    {solved > 0 && <button className="logic-reset" onClick={() => reset(topic)} aria-label={`Reset ${topic}`} title={`Reset ${topic}`}><Icon name="undo" size={13}/></button>}
                    {solved} of {all.length}
                  </span>
                  <div><i style={{ width: `${(solved / all.length) * 100}%` }}/></div>
                </div>
              );
            })}
            {(stats.points > 0 || stats.solved.length > 0 || stats.streak > 0) && <button className="text-button danger" onClick={() => reset(RESET_ALL)}><Icon name="undo" size={14}/>Reset everything</button>}
          </Panel>
        </aside>
      </div>
    </main>
  );
}
