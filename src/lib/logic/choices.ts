import type { LogicCard } from "./types";

// Graphs, heaps, intervals, greedy.
export const choices: LogicCard[] = [
  // ---------- Graphs ----------
  {
    lc: 133, name: "Clone Graph", topic: "Graphs", level: "Medium",
    title: "Copying a circle of friends",
    story: "You must build an exact copy of a friend group, with new people and the same friendships. The trouble is that A knows B, who knows C, who knows A, and you could go on copying forever.",
    ask: "Before you copy a person's friends, what must you already have done?",
    tiles: "1-2 2-3 3-4 4-1", tail: "A ring of four",
    hint: "Keep a guest book of who has been copied, and into whom.",
    key: "Register the copy first, then follow the friendships. Known people come from the register.",
    steps: ["If someone is in the register, use the existing copy.", "Otherwise make a copy and register it at once.", "Then copy each neighbour and attach them."],
    desc: "Make a deep copy of a connected undirected graph.",
    code: `def cloneGraph(self, node):
    copies = {}

    def copy(n):
        if n not in copies:
            copies[n] = Node(n.val)
            copies[n].neighbors = [copy(m) for m in n.neighbors]
        return copies[n]

    return copy(node) if node else None`,
    time: "O(nodes + edges)", space: "O(nodes)",
  },
  {
    lc: 994, name: "Rotting Oranges", topic: "Graphs", level: "Medium",
    title: "The spreading rumour",
    story: "People sit in a grid of seats. Several already know a rumour, and every minute each of them tells the neighbours in front, behind and to the sides. Some seats are empty.",
    ask: "Why must you start from everyone who knows at once?",
    tiles: "2 1 1 | 1 1 0 | 0 1 1", tail: "2 knows, 0 is empty: 4 minutes",
    hint: "The rumour spreads in rings, one ring a minute.",
    key: "Spread out in waves from all sources together. The number of waves is the time.",
    steps: ["Put every rotten cell in the first wave and count the fresh ones.", "Each minute, the wave infects its fresh neighbours, who make the next wave.", "When it stops, any fresh one left means -1."],
    desc: "Each minute, fresh oranges next to rotten ones go rotten. Return how long until none are fresh, or -1 if some never will.",
    code: `def orangesRotting(self, grid):
    rows, cols = len(grid), len(grid[0])
    cells = [(r, c) for r in range(rows) for c in range(cols)]
    wave = [(r, c) for r, c in cells if grid[r][c] == 2]
    fresh = sum(grid[r][c] == 1 for r, c in cells)
    minutes = 0
    while wave and fresh:
        minutes += 1
        nxt = []
        for r, c in wave:
            for y, x in ((r+1, c), (r-1, c), (r, c+1), (r, c-1)):
                if 0 <= y < rows and 0 <= x < cols and grid[y][x] == 1:
                    grid[y][x] = 2
                    fresh -= 1
                    nxt.append((y, x))
        wave = nxt
    return -1 if fresh else minutes`,
    time: "O(rows · cols)", space: "O(rows · cols)",
  },
  {
    lc: 207, name: "Course Schedule", topic: "Graphs", level: "Medium",
    title: "The to-do list that waits for itself",
    story: "Some chores can't start until others are done. You suspect the list is impossible: the dishes wait for the shopping, the shopping for the car, and the car for the dishes.",
    ask: "What can you do right now, and what does getting stuck prove?",
    tiles: "0→1 1→2 2→0", tail: "Impossible",
    hint: "Start with anything that waits for nothing. Doing it frees others.",
    key: "Keep doing whatever is unblocked. If some chores never unblock, there's a circle.",
    steps: ["Count how many things each course is waiting for.", "Take every course waiting for nothing, and lower the count of those that depend on it.", "If all get taken, it's possible. If not, the rest form a circle."],
    desc: "Given course prerequisites, decide whether all the courses can be finished.",
    code: `def canFinish(self, numCourses, prerequisites):
    unlocks = [[] for _ in range(numCourses)]
    waiting = [0] * numCourses
    for course, before in prerequisites:
        unlocks[before].append(course)
        waiting[course] += 1
    ready = [c for c in range(numCourses) if waiting[c] == 0]
    done = 0
    while ready:
        done += 1
        for course in unlocks[ready.pop()]:
            waiting[course] -= 1
            if waiting[course] == 0:
                ready.append(course)
    return done == numCourses`,
    time: "O(courses + pairs)", space: "O(courses + pairs)",
  },
  {
    lc: 417, name: "Pacific Atlantic Water Flow", topic: "Graphs", level: "Medium",
    title: "Rain that reaches both seas",
    story: "An island has one sea along its top and left shores, and another along its bottom and right. Rain flows to neighbours of equal or lower height. You want the spots whose rain can reach both seas.",
    ask: "Following every raindrop down is slow. Where could you start instead?",
    tiles: "1 2 | 4 3", tail: "2, 4 and 3 reach both",
    hint: "Let the seas do the walking, uphill.",
    key: "Climb inland from each sea. Places reached from both are the answer.",
    steps: ["Start from every cell on the first sea's shores and climb to equal or higher cells.", "Do the same from the second sea.", "Return the cells in both sets."],
    desc: "Find the cells of a height grid from which water can flow to both the top-left and the bottom-right ocean.",
    code: `def pacificAtlantic(self, heights):
    rows, cols = len(heights), len(heights[0])

    def climb(shore):
        seen, stack = set(shore), list(shore)
        while stack:
            r, c = stack.pop()
            for y, x in ((r+1, c), (r-1, c), (r, c+1), (r, c-1)):
                if (0 <= y < rows and 0 <= x < cols and (y, x) not in seen
                        and heights[y][x] >= heights[r][c]):
                    seen.add((y, x))
                    stack.append((y, x))
        return seen

    top_left = [(0, c) for c in range(cols)] + [(r, 0) for r in range(rows)]
    bottom_right = ([(rows - 1, c) for c in range(cols)]
                    + [(r, cols - 1) for r in range(rows)])
    return [list(p) for p in climb(top_left) & climb(bottom_right)]`,
    time: "O(rows · cols)", space: "O(rows · cols)",
  },
  {
    lc: 743, name: "Network Delay Time", topic: "Graphs", level: "Medium",
    title: "Lighting the beacons",
    story: "One beacon is lit, and riders set out along one-way roads of different lengths to light the others. Every newly lit beacon sends out its own riders. You want the moment the last one lights up.",
    ask: "Of all the riders on the road, whose arrival can you be completely sure about?",
    tiles: "2→1:1 2→3:1 3→4:1", tail: "From 2: all lit at 2",
    hint: "The earliest arrival can't be beaten by anyone still on the road.",
    key: "Always deal with the earliest arrival next. The first arrival at a place is the best one.",
    steps: ["Keep arrivals in a heap, ordered by time.", "Take the earliest. If that place is already lit, ignore it.", "Otherwise note the time and send riders on. The last time noted is the answer."],
    desc: "Find how long a signal takes to reach every node of a directed weighted graph, or -1 if it can't.",
    code: `import heapq

def networkDelayTime(self, times, n, k):
    roads = {i: [] for i in range(1, n + 1)}
    for a, b, cost in times:
        roads[a].append((b, cost))
    heap, lit = [(0, k)], {}
    while heap:
        time, place = heapq.heappop(heap)
        if place in lit:
            continue
        lit[place] = time
        for nxt, cost in roads[place]:
            if nxt not in lit:
                heapq.heappush(heap, (time + cost, nxt))
    return max(lit.values()) if len(lit) == n else -1`,
    time: "O(E log E), E = edges", space: "O(nodes + edges)",
  },
  {
    lc: 127, name: "Word Ladder", topic: "Graphs", level: "Hard",
    title: "From cold to warm",
    story: "You turn one word into another by changing a single letter at a time. Every step must be a real word from your list. You want the shortest chain.",
    ask: "How do you find a word's neighbours without comparing it to the whole list?",
    tiles: "hit hot dot dog cog", tail: "5 words",
    hint: "“h_t” is a door that both hit and hot can open.",
    key: "Words are towns, one-letter changes are roads. Search outwards in rings for the shortest way.",
    steps: ["Group the words by pattern, blanking out one letter at a time.", "Starting from the first word, visit all unseen neighbours, ring by ring.", "The ring in which the target shows up is the length."],
    desc: "Find the number of words in the shortest chain from one word to another, changing one letter at a time through a word list.",
    code: `from collections import defaultdict

def ladderLength(self, beginWord, endWord, wordList):
    def patterns(word):
        return [word[:i] + "_" + word[i + 1:] for i in range(len(word))]

    doors = defaultdict(list)
    for word in wordList:
        for p in patterns(word):
            doors[p].append(word)
    ring, seen, length = [beginWord], {beginWord}, 1
    while ring:
        if endWord in ring:
            return length
        nxt = []
        for word in ring:
            for p in patterns(word):
                for other in doors.pop(p, []):
                    if other not in seen:
                        seen.add(other)
                        nxt.append(other)
        ring, length = nxt, length + 1
    return 0`,
    time: "O(n · L²), L = word length", space: "O(n · L²)",
  },
  {
    lc: 684, name: "Redundant Connection", topic: "Graphs", level: "Medium",
    title: "One bridge too many",
    story: "Islands are being joined by bridges, one at a time. Someone built one bridge more than needed, and now there's a way to walk in a circle. You read the building log in order.",
    ask: "What makes a new bridge pointless?",
    tiles: "1-2 1-3 2-3", tail: "Pointless: 2-3",
    hint: "Give each connected group of islands one leader.",
    key: "A bridge is redundant if both ends already have the same leader.",
    steps: ["At first every island leads itself.", "For each bridge, find both leaders. If they're the same, this is the extra bridge.", "If not, merge the groups. Shorten the paths to the leaders as you go."],
    desc: "A tree had one extra edge added. Return the edge that can be removed, choosing the last one if there are several.",
    code: `def findRedundantConnection(self, edges):
    boss = list(range(len(edges) + 1))

    def find(x):
        while boss[x] != x:
            boss[x] = boss[boss[x]]
            x = boss[x]
        return x

    for a, b in edges:
        ra, rb = find(a), find(b)
        if ra == rb:
            return [a, b]
        boss[ra] = rb`,
    time: "O(n log n), close to O(n)", space: "O(n)",
  },
  {
    lc: 547, name: "Number of Provinces", topic: "Graphs", level: "Medium",
    title: "How many separate parties?",
    story: "You have a chart of who knows whom. A friend of a friend counts as the same party. You want to know how many separate parties there are in the building.",
    ask: "You pick a random person. How do you make sure their whole party is counted once?",
    tiles: "1 1 0 | 1 1 0 | 0 0 1", tail: "2 parties",
    hint: "Ask them to bring all their friends, who bring all their friends.",
    key: "Each time you meet a stranger, that's a new party. Clear out everyone they can reach.",
    steps: ["Go through people one at a time.", "If someone hasn't been seen, add 1 to the count.", "Follow the friendships and mark everyone reachable as seen."],
    desc: "Given a matrix of direct connections between cities, count the groups of connected cities.",
    code: `def findCircleNum(self, isConnected):
    n, seen, count = len(isConnected), set(), 0
    for city in range(n):
        if city in seen:
            continue
        count += 1
        seen.add(city)
        stack = [city]
        while stack:
            a = stack.pop()
            for b in range(n):
                if isConnected[a][b] and b not in seen:
                    seen.add(b)
                    stack.append(b)
    return count`,
    time: "O(n²)", space: "O(n)",
  },
  {
    lc: 1584, name: "Min Cost to Connect All Points", topic: "Graphs", level: "Medium",
    title: "The cheapest cable plan",
    story: "Houses are dotted across a city of straight streets, and all of them need to be joined by cable. The first house is connected. Cable costs by the block.",
    ask: "Which house should you connect next?",
    tiles: "0,0 2,2 3,10 5,2 7,0", tail: "Cheapest: 20 blocks",
    hint: "Every unconnected house knows its distance to the nearest connected one.",
    key: "Grow one network, always adding the house that's closest to it.",
    steps: ["For each house, keep its cheapest link to the network.", "Connect the cheapest one and pay for it.", "Use the new house to improve the others' links, and repeat."],
    desc: "Connect all points on a grid at the lowest total cost, where a link costs the horizontal plus vertical distance.",
    code: `def minCostConnectPoints(self, points):
    link = {i: float("inf") for i in range(1, len(points))}
    here, total = 0, 0
    while link:
        x, y = points[here]
        for i in link:
            px, py = points[i]
            link[i] = min(link[i], abs(px - x) + abs(py - y))
        here = min(link, key=link.get)
        total += link.pop(here)
    return total`,
    time: "O(n²)", space: "O(n)",
  },
  // ---------- Heaps ----------
  {
    lc: 215, name: "Kth Largest Element in an Array", topic: "Heaps", level: "Medium",
    title: "The bronze medal without a ranking",
    story: "You need the third fastest runner out of thousands, and nobody cares about the rest of the order. You pick a random runner and split everyone into faster, equal and slower.",
    ask: "You count the faster group. How does that tell you which group to throw away?",
    tiles: "3 2 1 5 6 4", tail: "Bronze: 4",
    hint: "If at least three are faster than your runner, the bronze is among them.",
    key: "Split around a random value and keep only the group that holds the k-th place.",
    steps: ["Choose a random pivot and split into larger, equal and smaller.", "If there are at least k larger, search there.", "If k falls in the equal group, that's it. Otherwise search the smaller group with k reduced. A heap of size k also works, in O(n log k)."],
    desc: "Find the k-th largest element of an unsorted array without fully sorting it.",
    code: `import random

def findKthLargest(self, nums, k):
    while True:
        pivot = random.choice(nums)
        larger = [n for n in nums if n > pivot]
        equal = nums.count(pivot)
        if k <= len(larger):
            nums = larger
        elif k <= len(larger) + equal:
            return pivot
        else:
            k -= len(larger) + equal
            nums = [n for n in nums if n < pivot]`,
    time: "O(n) average", space: "O(n)",
  },
  {
    lc: 1046, name: "Last Stone Weight", topic: "Heaps", level: "Easy",
    title: "The two heaviest always fight",
    story: "In a stone-smashing game, the two heaviest stones collide each round. The lighter one is destroyed, and the heavier one goes back into the pile weighing only the difference. Equal stones destroy each other.",
    ask: "What must your pile be good at, round after round?",
    tiles: "2 7 4 1 8 1", tail: "Last stone: 1",
    hint: "Sorting again after every round is wasteful.",
    key: "Use a pile that always hands you its heaviest: a max-heap.",
    steps: ["Put all the weights in a heap (negated, as Python's heap gives the smallest).", "Take out the two heaviest.", "Put back the difference if there is one. Stop when at most one is left."],
    desc: "Repeatedly smash the two heaviest stones together and return the weight of the last one, or 0.",
    code: `import heapq

def lastStoneWeight(self, stones):
    heap = [-s for s in stones]
    heapq.heapify(heap)
    while len(heap) > 1:
        first = heapq.heappop(heap)
        second = heapq.heappop(heap)
        if first != second:
            heapq.heappush(heap, first - second)
    return -heap[0] if heap else 0`,
    time: "O(n log n)", space: "O(n)",
  },
  {
    lc: 23, name: "Merge k Sorted Lists", topic: "Heaps", level: "Hard",
    title: "Many queues, one gate",
    story: "Fifty queues, each lined up from shortest to tallest, must merge into one through a single gate. Checking all fifty fronts for every person is exhausting.",
    ask: "How do you always know the shortest front person without looking at everyone?",
    tiles: "1 4 5 | 1 3 4 | 2 6", tail: "1 1 2 3 4 4 5 6",
    hint: "When someone goes through, only one front person changes.",
    key: "Keep just the front person of each queue in a heap.",
    steps: ["Put the first node of every list in a heap. Add the list's number to settle ties.", "Take out the smallest and attach it to the result.", "Put in the next node from the same list."],
    desc: "Merge k sorted linked lists into one sorted list.",
    code: `import heapq

def mergeKLists(self, lists):
    heap = [(node.val, i, node) for i, node in enumerate(lists) if node]
    heapq.heapify(heap)
    start = tail = ListNode()
    while heap:
        _, i, node = heapq.heappop(heap)
        tail.next = node
        tail = node
        if node.next:
            heapq.heappush(heap, (node.next.val, i, node.next))
    return start.next`,
    time: "O(n log k)", space: "O(k)",
  },
  {
    lc: 703, name: "Kth Largest Element in a Stream", topic: "Heaps", level: "Easy",
    title: "The VIP room for k",
    story: "A club has a VIP room for exactly k people: the highest scorers so far. New people arrive all night. After each arrival you must name the lowest score in the room.",
    ask: "Who do you need to be able to throw out quickly?",
    tiles: "4 5 8 2", tail: "k = 3: lowest VIP is 4",
    hint: "The k-th largest overall is the weakest person in the room.",
    key: "Keep only the top k, in a heap with the smallest on top.",
    steps: ["Let the newcomer in.", "If the room has more than k people, remove the lowest.", "The one now on top is the k-th largest."],
    desc: "Design a class that returns the k-th largest value so far each time a number is added.",
    code: `import heapq

class KthLargest:
    def __init__(self, k, nums):
        self.k, self.room = k, []
        for n in nums:
            self.add(n)

    def add(self, val):
        heapq.heappush(self.room, val)
        if len(self.room) > self.k:
            heapq.heappop(self.room)
        return self.room[0]`,
    time: "O(log k) per add", space: "O(k)",
  },
  {
    lc: 1845, name: "Seat Reservation Manager", topic: "Heaps", level: "Medium",
    title: "The front-row usher",
    story: "An usher always gives out the lowest-numbered free seat. People come and go all evening, handing seats back in no particular order.",
    ask: "How does the usher know the lowest free seat without walking the rows?",
    tiles: "1 2 3 4 5", tail: "2 comes back: 2 is next",
    hint: "Only returned seats are out of order. The rest are simply “the next one”.",
    key: "Keep the returned seats in a min-heap, and count up for new ones.",
    steps: ["If any seat has been returned, give out the smallest from the heap.", "Otherwise give out the next number never used.", "A returned seat goes into the heap."],
    desc: "Design a system that reserves the lowest-numbered free seat and lets seats be released.",
    code: `import heapq

class SeatManager:
    def __init__(self, n):
        self.returned, self.fresh = [], 1

    def reserve(self):
        if self.returned:
            return heapq.heappop(self.returned)
        self.fresh += 1
        return self.fresh - 1

    def unreserve(self, seatNumber):
        heapq.heappush(self.returned, seatNumber)`,
    time: "O(log n) per call", space: "O(n)",
  },
  // ---------- Intervals ----------
  {
    lc: 56, name: "Merge Intervals", topic: "Intervals", level: "Medium",
    title: "The overlapping naps",
    story: "A cat's naps were logged by several people, so the entries overlap. You want one clean list of when it was asleep.",
    ask: "In what order do you read the log so that you only compare with the last entry?",
    tiles: "1-3 2-6 8-10 15-18", tail: "1-6 8-10 15-18",
    hint: "If they're sorted by start, an overlap can only be with the one just before.",
    key: "Sort by start. Then each nap either extends the last one or begins a new one.",
    steps: ["Sort by start time.", "If a nap starts before the last one ends, stretch that end if needed.", "Otherwise add it as a new entry."],
    desc: "Combine all overlapping intervals and return the ones that remain.",
    code: `def merge(self, intervals):
    out = []
    for start, end in sorted(intervals):
        if out and start <= out[-1][1]:
            out[-1][1] = max(out[-1][1], end)
        else:
            out.append([start, end])
    return out`,
    time: "O(n log n)", space: "O(n)",
  },
  {
    lc: 57, name: "Insert Interval", topic: "Intervals", level: "Medium",
    title: "The meeting that swallows others",
    story: "Your calendar is tidy, in order and has no overlaps. Then the boss adds one long meeting. Anything it touches gets absorbed into it.",
    ask: "Your old meetings fall into three groups. What are they?",
    tiles: "1-3 6-9", tail: "Add 2-5: 1-5 6-9",
    hint: "Finished before it, touching it, or starting after it.",
    key: "Copy those before, absorb those touching, copy those after.",
    steps: ["Keep every interval that ends before the new one starts.", "While intervals overlap, stretch the new one to cover them.", "Add it, then copy the rest."],
    desc: "Insert an interval into a sorted, non-overlapping list, merging where needed.",
    code: `def insert(self, intervals, newInterval):
    start, end = newInterval
    before = [i for i in intervals if i[1] < start]
    after = [i for i in intervals if i[0] > end]
    touching = intervals[len(before):len(intervals) - len(after)]
    if touching:
        start = min(start, touching[0][0])
        end = max(end, touching[-1][1])
    return before + [[start, end]] + after`,
    time: "O(n)", space: "O(n)",
  },
  {
    lc: 435, name: "Non-overlapping Intervals", topic: "Intervals", level: "Medium",
    title: "One stage, too many bands",
    story: "A festival has one stage, and the bands' time slots clash. You want to cancel as few as possible.",
    ask: "Which band should you book first: the earliest to start, the shortest, or something else?",
    tiles: "1-2 2-3 3-4 1-3", tail: "Cancel 1",
    hint: "Which choice leaves the stage free the soonest?",
    key: "Always book the one that ends first. It leaves the most room for the rest.",
    steps: ["Sort by end time.", "Book a band if it starts at or after the end of the last one booked.", "Otherwise cancel it and count it."],
    desc: "Find the fewest intervals to remove so that none of the rest overlap.",
    code: `def eraseOverlapIntervals(self, intervals):
    removed, free_at = 0, float("-inf")
    for start, end in sorted(intervals, key=lambda i: i[1]):
        if start >= free_at:
            free_at = end
        else:
            removed += 1
    return removed`,
    time: "O(n log n)", space: "O(n)",
  },
  {
    lc: 452, name: "Minimum Number of Arrows to Burst Balloons", topic: "Intervals", level: "Medium",
    title: "One arrow, many balloons",
    story: "Balloons float along a wall, each covering a stretch of it. An arrow fired straight up pops everything above it. Arrows are expensive.",
    ask: "How far right can you aim and still be sure of the balloon that ends first?",
    tiles: "10-16 2-8 1-6 7-12", tail: "2 arrows",
    hint: "The balloon that ends first must be popped by somebody.",
    key: "Shoot at the very end of the balloon that ends first. That catches the most others.",
    steps: ["Sort by right edge.", "If a balloon starts after the last arrow, fire a new one at its right edge.", "Otherwise the last arrow already popped it."],
    desc: "Find the fewest vertical arrows needed to burst all balloons, given each one's horizontal span.",
    code: `def findMinArrowShots(self, points):
    arrows, last = 0, float("-inf")
    for start, end in sorted(points, key=lambda p: p[1]):
        if start > last:
            arrows += 1
            last = end
    return arrows`,
    time: "O(n log n)", space: "O(n)",
  },
  // ---------- Greedy ----------
  {
    lc: 55, name: "Jump Game", topic: "Greedy", level: "Medium",
    title: "Stepping stones",
    story: "Each stone in a river has a number: the farthest you can jump from it. Some stones say 0. You only want to know whether you can reach the far bank.",
    ask: "What single number do you update on every stone?",
    tiles: "2 3 1 1 4", tail: "Reachable",
    hint: "You don't have to choose a route. Just know how far you could get.",
    key: "Track the farthest stone you can reach. If you ever stand beyond it, you're stuck.",
    steps: ["Start with a reach of 0.", "If the current stone is past your reach, the answer is no.", "Otherwise reach = max(reach, position + jump)."],
    desc: "Each number is the longest jump from that position. Decide whether you can get from the first to the last.",
    code: `def canJump(self, nums):
    reach = 0
    for i, jump in enumerate(nums):
        if i > reach:
            return False
        reach = max(reach, i + jump)
    return True`,
    time: "O(n)", space: "O(1)",
  },
  {
    lc: 45, name: "Jump Game II", topic: "Greedy", level: "Medium",
    title: "Fewest jumps to the bank",
    story: "Each stone in a river has a number: the farthest you can jump from it. You already know you can get across. You want to do it in the fewest jumps.",
    ask: "With one more jump, which stones could you be on? And with one more after that?",
    tiles: "2 3 1 1 4", tail: "2 jumps",
    hint: "Think in ranges: everything reachable in 1 jump, then in 2 jumps.",
    key: "Each jump covers a range. Only count a jump when you walk out of the current range.",
    steps: ["Track the farthest point reachable from the stones so far.", "When you reach the end of the current range, you must have jumped: add 1.", "The new range ends at the farthest point."],
    desc: "Each number is the longest jump from that position. Find the fewest jumps to the last position.",
    code: `def jump(self, nums):
    jumps = end = far = 0
    for i in range(len(nums) - 1):
        far = max(far, i + nums[i])
        if i == end:
            jumps += 1
            end = far
    return jumps`,
    time: "O(n)", space: "O(1)",
  },
  {
    lc: 134, name: "Gas Station", topic: "Greedy", level: "Medium",
    title: "The lap of fuel stops",
    story: "A circular track has fuel stops, each with some fuel and a cost to reach the next. Your tank is empty. Exactly one stop lets you finish the lap, if any does.",
    ask: "You start at A and run dry before D. Is it worth trying to start at B or C?",
    tiles: "1 2 3 4 5 | 3 4 5 1 2", tail: "Fuel | cost. Start at the fourth stop",
    hint: "You arrived at B with fuel left or none. Starting there with an empty tank isn't better.",
    key: "If you run dry, every stop so far is ruled out. Start again from the next one.",
    steps: ["If total fuel is less than total cost, nobody can do it.", "Drive along keeping the tank level.", "When it drops below zero, reset it and set the start to the next stop."],
    desc: "Find the station on a circular route from which you can drive all the way round, or -1.",
    code: `def canCompleteCircuit(self, gas, cost):
    if sum(gas) < sum(cost):
        return -1
    start = tank = 0
    for i in range(len(gas)):
        tank += gas[i] - cost[i]
        if tank < 0:
            start, tank = i + 1, 0
    return start`,
    time: "O(n)", space: "O(1)",
  },
  {
    lc: 122, name: "Best Time to Buy and Sell Stock II", topic: "Greedy", level: "Medium",
    title: "The dealer who never stops",
    story: "A dealer trades one classic car. They may buy and sell it as often as they like, but can own only one at a time. The full price chart is on the wall.",
    ask: "Looking at the chart as a hiking trail, which parts of it do you want?",
    tiles: "7 1 5 3 6 4", tail: "Best profit: 7",
    hint: "A long climb is worth the same as all its small steps added together.",
    key: "Collect every uphill step and skip every downhill one.",
    steps: ["Compare each day with the day before.", "If the price went up, add the difference.", "That total equals buying at each valley and selling at each peak."],
    desc: "Find the largest profit when you may trade a stock any number of times but hold at most one share.",
    code: `def maxProfit(self, prices):
    profit = 0
    for i in range(1, len(prices)):
        profit += max(0, prices[i] - prices[i - 1])
    return profit`,
    time: "O(n)", space: "O(1)",
  },
  {
    lc: 763, name: "Partition Labels", topic: "Greedy", level: "Medium",
    title: "Cutting the beaded string",
    story: "A string of coloured beads must be cut into as many pieces as possible, but beads of the same colour must all stay in one piece.",
    ask: "You pick up the first bead. What is the earliest place you could cut?",
    tiles: "a b a c d c", tail: "aba and cdc",
    hint: "Not before the last bead of that colour. And what about the beads in between?",
    key: "A piece must stretch to the last appearance of everything in it.",
    steps: ["Note the last position of each letter.", "Walk along, pushing the end of the piece to the farthest last position seen.", "When you arrive at that end, cut."],
    desc: "Split a string into as many parts as possible so that no letter appears in more than one, and return their sizes.",
    code: `def partitionLabels(self, s):
    last = {ch: i for i, ch in enumerate(s)}
    out, start, end = [], 0, 0
    for i, ch in enumerate(s):
        end = max(end, last[ch])
        if i == end:
            out.append(end - start + 1)
            start = i + 1
    return out`,
    time: "O(n)", space: "O(1), 26 letters",
  },
  {
    lc: 621, name: "Task Scheduler", topic: "Greedy", level: "Medium",
    title: "The bored gym-goer",
    story: "You have a list of gym exercises, some repeated. After doing one, you must wait n turns before the same one again. You may do others or rest in between.",
    ask: "Which exercise decides how long the whole session takes?",
    tiles: "A A A B B B", tail: "n = 2: 8 turns",
    hint: "Lay out the most frequent one first, with its gaps. Where does everything else go?",
    key: "The most frequent task sets the frame, and the others fill its gaps.",
    steps: ["Find the highest count m, and how many tasks share it.", "The frame is (m - 1) blocks of n + 1 turns, plus one last turn for each of those tasks.", "If there are more tasks than that, no rest is needed: the answer is the number of tasks."],
    desc: "Find the fewest time slots to finish all tasks when identical ones must be at least n slots apart.",
    code: `from collections import Counter

def leastInterval(self, tasks, n):
    counts = Counter(tasks).values()
    most = max(counts)
    ties = sum(c == most for c in counts)
    return max(len(tasks), (most - 1) * (n + 1) + ties)`,
    time: "O(n)", space: "O(1), 26 letters",
  },
  {
    lc: 455, name: "Assign Cookies", topic: "Greedy", level: "Easy",
    title: "Cookies for the fussy",
    story: "Each child will only accept a cookie of at least a certain size, and gets at most one. You want as many happy children as possible.",
    ask: "Who do you serve first, and with which cookie?",
    tiles: "1 2 | 1 2 3", tail: "2 happy children",
    hint: "Don't waste a big cookie on someone easy to please.",
    key: "Serve the least fussy child with the smallest cookie that will do.",
    steps: ["Sort the children by demand and the cookies by size.", "Offer each cookie to the least fussy child still waiting.", "If it's big enough, move on to the next child. If not, nobody wants it."],
    desc: "Give each child at most one cookie that is at least as big as they need. Return the most children you can satisfy.",
    code: `def findContentChildren(self, g, s):
    g.sort()
    happy = 0
    for cookie in sorted(s):
        if happy < len(g) and cookie >= g[happy]:
            happy += 1
    return happy`,
    time: "O(n log n + m log m)", space: "O(m)",
  },
  {
    lc: 135, name: "Candy", topic: "Greedy", level: "Hard",
    title: "Jealous neighbours",
    story: "Children sit in a row, each with a score. Everyone gets at least one sweet, and anyone who scored more than the child beside them must get more sweets than that child. You want to buy as few as possible.",
    ask: "Two neighbours, two demands. How do you handle one side at a time?",
    tiles: "1 0 2", tail: "2 1 2: five sweets",
    hint: "First satisfy only the complaints about the child on the left.",
    key: "Sweep left to right for left neighbours, then right to left for right ones, keeping the larger number.",
    steps: ["Give everyone 1.", "Going right, if you beat your left neighbour, take one more than they have.", "Going left, if you beat your right neighbour, raise yours to at least one more than theirs."],
    desc: "Hand out the fewest candies so that each child has at least one, and more than any neighbour with a lower rating.",
    code: `def candy(self, ratings):
    n = len(ratings)
    sweets = [1] * n
    for i in range(1, n):
        if ratings[i] > ratings[i - 1]:
            sweets[i] = sweets[i - 1] + 1
    for i in range(n - 2, -1, -1):
        if ratings[i] > ratings[i + 1]:
            sweets[i] = max(sweets[i], sweets[i + 1] + 1)
    return sum(sweets)`,
    time: "O(n)", space: "O(n)",
  },
  {
    lc: 860, name: "Lemonade Change", topic: "Greedy", level: "Easy",
    title: "The lemonade stand",
    story: "Lemonade costs 5. Customers pay with a 5, a 10 or a 20, and you start with no change at all.",
    ask: "Someone pays with a 20. Which change do you prefer to give, and why?",
    tiles: "5 5 5 10 20", tail: "Everyone gets change",
    hint: "One kind of note is useful for everybody. The other helps with only one kind of customer.",
    key: "Hold on to your 5s. Give back a 10 whenever you can.",
    steps: ["For a 5, keep it.", "For a 10, give back a 5.", "For a 20, give a 10 and a 5 if you can, or three 5s. If you can't, you fail."],
    desc: "Each lemonade costs 5. Decide whether you can give correct change to every customer in order.",
    code: `def lemonadeChange(self, bills):
    fives = tens = 0
    for bill in bills:
        if bill == 5:
            fives += 1
        elif bill == 10:
            fives, tens = fives - 1, tens + 1
        elif tens:
            fives, tens = fives - 1, tens - 1
        else:
            fives -= 3
        if fives < 0:
            return False
    return True`,
    time: "O(n)", space: "O(1)",
  },
  {
    lc: 767, name: "Reorganize String", topic: "Greedy", level: "Medium",
    title: "Keep the twins apart",
    story: "Guests from several families must sit in a row, and nobody may sit beside a relative. One family is very large.",
    ask: "Which family do you seat first, and which chairs do they take?",
    tiles: "a a b", tail: "a b a",
    hint: "Every second chair can never put two relatives together.",
    key: "Seat the largest family in every other chair, then fill the gaps with the rest.",
    steps: ["Count the letters. If one needs more than half the chairs, rounded up, it's impossible.", "Line the letters up in groups, the largest group first.", "Fill chairs 0, 2, 4 and so on, then 1, 3, 5."],
    desc: "Rearrange a string so that no two equal characters are next to each other, or return an empty string.",
    code: `from collections import Counter

def reorganizeString(self, s):
    groups = Counter(s).most_common()
    if groups[0][1] > (len(s) + 1) // 2:
        return ""
    line = [ch for ch, count in groups for _ in range(count)]
    out = [""] * len(s)
    half = (len(s) + 1) // 2
    out[::2], out[1::2] = line[:half], line[half:]
    return "".join(out)`,
    time: "O(n)", space: "O(n)",
  },
];
