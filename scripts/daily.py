#!/usr/bin/env python3
"""Daily Challenge sets: what is stocked, whether the cards are sound, and publishing them.

  python3 scripts/daily.py status     dates still to write (as JSON) and the LeetCode numbers already used
  python3 scripts/daily.py check      check every set and run every solution
  python3 scripts/daily.py publish    check, then commit only new daily sets and push them to main

Sets live in src/lib/logic/daily/YYYY-MM-DD.json: a list of five cards (fields in src/lib/logic/types.ts)
plus "check", Python lines that assert on the solution. See REQUIRED and check_card for the rules.
"""
import json, re, subprocess, sys
from datetime import date, datetime, timedelta
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
LOGIC = ROOT / "src/lib/logic"
DAILY = LOGIC / "daily"
AHEAD = 7  # days to keep stocked, not counting today
PER_DAY = 5
REQUIRED = ["name", "topic", "level", "title", "story", "ask", "tiles", "tail", "why", "hint", "key", "desc", "code", "time", "space", "check"]

# Available to every "check", next to the solution itself (s = Solution()).
HELPERS = '''
from collections import *
from functools import *
from itertools import *
import heapq, bisect, math, random
class ListNode:
    def __init__(self, val=0, next=None): self.val, self.next = val, next
class TreeNode:
    def __init__(self, val=0, left=None, right=None): self.val, self.left, self.right = val, left, right
def linked(values):
    head = None
    for v in reversed(values): head = ListNode(v, head)
    return head
def unlinked(node):
    out = []
    while node: out.append(node.val); node = node.next
    return out
def tree(values):
    nodes = [None if v is None else TreeNode(v) for v in values]
    kids = nodes[1:][::-1]
    for n in nodes:
        if n:
            if kids: n.left = kids.pop()
            if kids: n.right = kids.pop()
    return nodes[0] if nodes else None
'''


def topics():
    return json.loads("[" + re.search(r"TOPICS = \[(.*?)\]", (LOGIC / "types.ts").read_text()).group(1) + "]")


def deck_numbers():
    return {int(n) for f in LOGIC.glob("*.ts") for n in re.findall(r"^\s*lc: (\d+)", f.read_text(), re.M)}


def sets():
    return {f.stem: json.loads(f.read_text()) for f in sorted(DAILY.glob("*.json"))}


def python_of(code):
    """Same wrapping as pythonOf() in index.ts."""
    lines = code.split("\n")
    start = next(i for i, line in enumerate(lines) if re.match(r"(def|class) ", line))
    if lines[start].startswith("class "):
        return code
    return "\n".join(lines[:start] + ["class Solution:"] + ["    " + line if line else line for line in lines[start:]])


def check_card(card, allowed):
    bad = [f"missing {k}" for k in REQUIRED if not (isinstance(card.get(k), str) and card[k].strip())]
    if not isinstance(card.get("lc"), int):
        bad.append("lc must be a number")
    if bad:
        return bad
    if card["topic"] not in allowed:
        bad.append(f"unknown topic {card['topic']}")
    if card["level"] not in ("Easy", "Medium", "Hard"):
        bad.append(f"unknown level {card['level']}")
    for key, low, high in (("rules", 2, 4), ("steps", 2, 4)):
        if not (isinstance(card.get(key), list) and low <= len(card[key]) <= high and len(set(card[key])) == len(card[key])):
            bad.append(f"{key} needs {low} to {high} different lines")
    if not card["ask"].endswith("?"):
        bad.append("ask must be one question")
    if len(card["story"].split()) > 60:
        bad.append("story is over 60 words")
    if len(card["tiles"].split(" ")) > 16:
        bad.append("too many tiles")
    front = " ".join([card["title"], card["story"], card["ask"], card["why"], *card.get("rules", [])])
    if re.search(r"leetcode|from before|last time|as before|yesterday's (card|riddle)|another (card|riddle)", front, re.I):
        bad.append("the front must stand alone and not name LeetCode")
    if "assert" not in card["check"]:
        bad.append("check has no assert")
    program = f"{HELPERS}\n{python_of(card['code'])}\ns = Solution() if 'Solution' in globals() else None\n{card['check']}"
    try:
        run = subprocess.run([sys.executable, "-I", "-c", program], capture_output=True, text=True, timeout=20)
        if run.returncode:
            bad.append("solution failed: " + " | ".join(run.stderr.strip().split("\n")[-3:]))
    except subprocess.TimeoutExpired:
        bad.append("solution took over 20 seconds")
    return bad


def check():
    problems, seen, allowed = [], {n: "the main deck" for n in deck_numbers()}, topics()
    for day, cards in sets().items():
        try:
            datetime.strptime(day, "%Y-%m-%d")
        except ValueError:
            problems.append(f"{day}: not a date")
        if len(cards) != PER_DAY:
            problems.append(f"{day}: {len(cards)} cards, not {PER_DAY}")
        if len({c.get("topic") for c in cards}) != len(cards):
            problems.append(f"{day}: a topic appears twice")
        for card in cards:
            where = f"{day} LC {card.get('lc')}"
            if card.get("lc") in seen:
                problems.append(f"{where}: already used in {seen[card['lc']]}")
            seen[card.get("lc")] = day
            problems += [f"{where}: {p}" for p in check_card(card, allowed)]
    print("\n".join(problems) or f"All good: {len(sets())} sets, {sum(map(len, sets().values()))} cards")
    return not problems


def status():
    have = sets()
    wanted = [(date.today() + timedelta(days=i)).isoformat() for i in range(1, AHEAD + 1)]
    used = deck_numbers() | {c["lc"] for cards in have.values() for c in cards}
    print(json.dumps({"today": date.today().isoformat(), "to_write": [d for d in wanted if d not in have], "stocked_ahead": [d for d in wanted if d in have], "used": sorted(used)}))


def git(*args):
    return subprocess.run(["git", "-C", str(ROOT), *args], check=True, capture_output=True, text=True).stdout.strip()


def publish():
    if not check():
        sys.exit("Nothing published: fix the problems above first.")
    changes = [line for line in git("status", "--porcelain", "-uall").split("\n") if line]
    allowed = re.compile(r"^\?\? src/lib/logic/daily/\d{4}-\d{2}-\d{2}\.json$")
    other = [line for line in changes if not allowed.match(line)]
    if other:
        sys.exit("Nothing published: only new daily sets may change here, but found:\n" + "\n".join(other))
    if not changes:
        sys.exit("Nothing published: there are no new sets.")
    if git("rev-parse", "HEAD") != git("rev-parse", "origin/main"):
        sys.exit("Nothing published: this copy is not exactly origin/main.")
    days = [line[-15:-5] for line in changes]
    git("add", "src/lib/logic/daily")
    git("commit", "-m", f"Daily Challenge: add {', '.join(days)}\n\nCo-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>")
    git("push", "origin", "HEAD:main")
    print("Published", ", ".join(days), git("rev-parse", "HEAD"))


if __name__ == "__main__":
    command = sys.argv[1] if len(sys.argv) > 1 else ""
    if command == "check":
        sys.exit(0 if check() else 1)
    elif command in ("status", "publish"):
        {"status": status, "publish": publish}[command]()
    else:
        sys.exit(__doc__)
