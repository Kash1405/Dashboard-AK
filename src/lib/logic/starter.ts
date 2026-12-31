import type { LogicCard } from "./types";

export const starter: LogicCard[] = [
  {
    lc: 1, name: "Two Sum", topic: "Hash maps", level: "Easy",
    title: "The two-key safe",
    story: "A safe opens only when two keys are turned together and their numbers add up to the number on its door. The keys come down a conveyor belt one at a time, and you see each one once.",
    ask: "As each key passes, what do you check so that you never have to compare every pair?",
    tiles: "4 9 2 7", tail: "The door says 16",
    hint: "Every key has exactly one partner. You know its number the moment you see the key.",
    key: "Don't search for a pair. Ask whether this key's partner has already gone by.",
    steps: ["For each number, work out its partner: target minus the number.", "Look the partner up in a map of numbers already seen.", "If it is there, return both positions. If not, store this number with its position."],
    desc: "Given a list of integers and a target, return the positions of the two numbers that add up to the target. Exactly one answer exists.",
    code: `def twoSum(self, nums, target):
    seen = {}  # number -> position
    for i, n in enumerate(nums):
        if target - n in seen:
            return [seen[target - n], i]
        seen[n] = i`,
    time: "O(n)", space: "O(n)",
  },
  {
    lc: 121, name: "Best Time to Buy and Sell Stock", topic: "Arrays", level: "Easy",
    title: "One car, one flip",
    story: "Each morning a dealer chalks the price of the same classic car on the garage door. You may buy it once and sell it once on a later day. You walk past the days in order and can never go back.",
    ask: "Which two numbers are all you need to remember?",
    tiles: "7 1 5 3 6 4", tail: "Best profit: 5",
    hint: "Imagine you must sell today. Which earlier day would you wish you had bought on?",
    key: "Treat every day as the selling day. The best buy is always the cheapest day so far.",
    steps: ["Remember the lowest price seen so far.", "Each day, compare today's price minus that low with your best profit.", "Update the low and move on. If prices only fall, the profit stays 0."],
    desc: "Given a stock's price for each day, find the largest profit from buying on one day and selling on a later one. Return 0 if no profit is possible.",
    code: `def maxProfit(self, prices):
    low, best = float("inf"), 0
    for price in prices:
        best = max(best, price - low)
        low = min(low, price)
    return best`,
    time: "O(n)", space: "O(1)",
  },
  {
    lc: 141, name: "Linked List Cycle", topic: "Linked lists", level: "Easy",
    title: "The road in the fog",
    story: "You are on a one-way road in thick fog. It either ends somewhere or quietly loops back onto itself forever. You can't leave marks, and you have no map. You do have a friend and two cars.",
    ask: "How do the two of you find out which kind of road it is?",
    tiles: "3 2 0 -4", tail: "After -4 the road rejoins at 2",
    hint: "On a circular track, what always happens between a fast car and a slow one?",
    key: "Drive at different speeds. On a loop the fast car must catch the slow one.",
    steps: ["Start both pointers at the head.", "Move slow by one node and fast by two.", "If they ever meet, there is a loop. If fast runs out of road, there isn't."],
    desc: "Given the head of a linked list, decide whether following the next pointers ever brings you back to a node you already visited.",
    code: `def hasCycle(self, head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            return True
    return False`,
    time: "O(n)", space: "O(1)",
  },
  {
    lc: 20, name: "Valid Parentheses", topic: "Stacks", level: "Easy",
    title: "Boxes inside boxes",
    story: "A packer opens and closes boxes of three shapes: round, square and curly. A box may be opened inside another, but it must be closed before the one around it. You only have the packer's log.",
    ask: "Reading the log once, how do you know nothing was closed out of turn?",
    tiles: "( [ ] ) { }", tail: "This log is fine",
    hint: "When a lid goes on, there is only one open box it could belong to.",
    key: "The last box opened must be the first one closed. That is a stack.",
    steps: ["Push every opening bracket onto a stack.", "On a closing bracket, pop the top and check that the shapes match.", "At the end the stack must be empty, or a box was left open."],
    desc: "Given a string made only of the brackets ()[]{}, decide whether every bracket is closed by the same type and in the correct order.",
    code: `def isValid(self, s):
    pair = {")": "(", "]": "[", "}": "{"}
    stack = []
    for ch in s:
        if ch not in pair:
            stack.append(ch)
        elif not stack or stack.pop() != pair[ch]:
            return False
    return not stack`,
    time: "O(n)", space: "O(n)",
  },
  {
    lc: 206, name: "Reverse Linked List", topic: "Linked lists", level: "Easy",
    title: "The conga line turns around",
    story: "Dancers stand in a line, each with both hands on the shoulders of the person ahead. The music changes and the line must face the other way. Nobody moves from their spot. If a dancer lets go too early, the rest of the line is lost.",
    ask: "What must you hold on to while each dancer turns around?",
    tiles: "1 2 3 4", tail: "Becomes 4, 3, 2, 1",
    hint: "Before a dancer lets go, someone has to remember who they were holding.",
    key: "Turn one link at a time, and save the next person before you break the link.",
    steps: ["Keep prev (the part already turned) and node (the current dancer).", "Save node.next, then point node.next back at prev.", "Step both forward. When you run out, prev is the new head."],
    desc: "Given the head of a singly linked list, reverse the list and return its new head.",
    code: `def reverseList(self, head):
    prev, node = None, head
    while node:
        nxt = node.next
        node.next = prev
        prev, node = node, nxt
    return prev`,
    time: "O(n)", space: "O(1)",
  },
  {
    lc: 104, name: "Maximum Depth of Binary Tree", topic: "Trees", level: "Easy",
    title: "How tall is the company?",
    story: "Every manager has at most two direct reports. You are the boss and want to know how many levels the company has, but you may only speak to the people who report straight to you.",
    ask: "What one question do you ask them, and what do you do with the answers?",
    tiles: "Boss Ana Raj Kim Lee", tail: "Kim and Lee report to Raj: 3 levels",
    hint: "They can ask their own reports exactly the same question.",
    key: "Everyone asks “how deep is it below you?”, takes the larger answer and adds one.",
    steps: ["An empty seat has depth 0.", "Ask the left and right side for their depth.", "Return the larger of the two, plus 1 for yourself."],
    desc: "Given the root of a binary tree, return the number of nodes on the longest path from the root down to a leaf.",
    code: `def maxDepth(self, root):
    if not root:
        return 0
    return 1 + max(self.maxDepth(root.left),
                   self.maxDepth(root.right))`,
    time: "O(n)", space: "O(h), tree height",
  },
  {
    lc: 49, name: "Group Anagrams", topic: "Hash maps", level: "Medium",
    title: "The scrambled name tags",
    story: "A box of name tags was dropped and the letters inside each tag were shuffled. Tags that came from the same word must go into the same tray. There are thousands of tags, so comparing them with each other would take all night.",
    ask: "What label can you write on each tray so that every tag finds its own way there?",
    tiles: "eat tea tan ate nat bat", tail: "Three trays",
    hint: "Shuffling changes the order of the letters. What does it leave untouched?",
    key: "Give each word a fingerprint that ignores order: how many of each letter it has.",
    steps: ["Count the 26 letters of a word.", "Use those counts as the key of a map.", "Drop the word into the list under that key. Each list is one group."],
    desc: "Given a list of lowercase words, group together the ones that are rearrangements of each other. The groups can be in any order.",
    code: `from collections import defaultdict

def groupAnagrams(self, strs):
    groups = defaultdict(list)
    for word in strs:
        count = [0] * 26
        for ch in word:
            count[ord(ch) - ord("a")] += 1
        groups[tuple(count)].append(word)
    return list(groups.values())`,
    time: "O(n · k), k = word length", space: "O(n · k)",
  },
  {
    lc: 238, name: "Product of Array Except Self", topic: "Arrays", level: "Medium",
    title: "Everyone but me",
    story: "People stand in a row, each holding a number. Each one wants the product of everybody else's numbers. Division is banned, and one of them might be holding a zero anyway.",
    ask: "How can two whispers travelling along the row answer everyone at once?",
    tiles: "1 2 3 4", tail: "Answers: 24, 12, 8, 6",
    hint: "For any person, “everyone else” is just two groups.",
    key: "Everyone else means everyone on my left times everyone on my right.",
    steps: ["Walk left to right, writing down the product of everything before each spot.", "Walk right to left with a running product of everything after.", "Multiply that into each spot. No division, and zeros take care of themselves."],
    desc: "Given an integer array, return an array where each position holds the product of all the other elements. It must run in O(n) without using division.",
    code: `def productExceptSelf(self, nums):
    out = [1] * len(nums)
    left = 1
    for i in range(len(nums)):
        out[i] = left
        left *= nums[i]
    right = 1
    for i in range(len(nums) - 1, -1, -1):
        out[i] *= right
        right *= nums[i]
    return out`,
    time: "O(n)", space: "O(1) beyond the output",
  },
  {
    lc: 11, name: "Container With Most Water", topic: "Two pointers", level: "Medium",
    title: "Two walls and a flood",
    story: "Walls of different heights stand one metre apart in a row. You may keep two of them and pour water in between. Water spills over the shorter wall. You begin with the outermost pair, the widest pool there is.",
    ask: "You must give up one of the two walls. Which one can you drop without regret?",
    tiles: "1 8 6 2 5 4 8 3 7", tail: "Best pool: 49",
    hint: "Moving inwards always costs width. Which wall is holding the water level down?",
    key: "Drop the shorter wall. Any narrower pool that uses it can only be worse.",
    steps: ["Put one pointer at each end.", "Measure the pool: width times the shorter wall. Keep the best.", "Move the pointer at the shorter wall inwards, and repeat until they meet."],
    desc: "Given an array of line heights, choose two lines that together with the x-axis hold the most water, and return that amount.",
    code: `def maxArea(self, height):
    l, r, best = 0, len(height) - 1, 0
    while l < r:
        best = max(best, (r - l) * min(height[l], height[r]))
        if height[l] < height[r]:
            l += 1
        else:
            r -= 1
    return best`,
    time: "O(n)", space: "O(1)",
  },
  {
    lc: 3, name: "Longest Substring Without Repeating Characters", topic: "Sliding window", level: "Medium",
    title: "No twins on the train",
    story: "Passengers board a train at the back in a fixed order. The rule: no two people aboard may share a first letter. When a twin boards, people must leave from the front until the clash is gone.",
    ask: "How do you know the longest the train ever got, without starting over each time?",
    tiles: "a b c a b c b b", tail: "Longest train: 3",
    hint: "When a twin boards, you know exactly where the first one is sitting.",
    key: "Slide one window along. On a repeat, jump its front to just past the earlier twin.",
    steps: ["Remember the last position of each character.", "If the new one was last seen inside the window, move the start just past that spot.", "Record the position and compare the window's length with the best."],
    desc: "Given a string, find the length of the longest run of consecutive characters that contains no repeats.",
    code: `def lengthOfLongestSubstring(self, s):
    last = {}  # character -> last position
    start = best = 0
    for i, ch in enumerate(s):
        if last.get(ch, -1) >= start:
            start = last[ch] + 1
        last[ch] = i
        best = max(best, i - start + 1)
    return best`,
    time: "O(n)", space: "O(k), distinct characters",
  },
  {
    lc: 739, name: "Daily Temperatures", topic: "Stacks", level: "Medium",
    title: "Waiting for a warmer day",
    story: "Each day a guest checks into a hotel and says: “Wake me on the first day warmer than today.” The receptionist sees only one new temperature each morning and has a queue of sleeping guests.",
    ask: "On a warm morning, whose doors should be knocked on, and when can the knocking stop?",
    tiles: "73 74 75 71 69 72 76 73", tail: "Waits: 1 1 4 2 1 1 0 0",
    hint: "Whoever arrived most recently is always the easiest to wake.",
    key: "Sleeping guests are always in order, coolest on top. Wake from the top, and stop at the first guest whose day was at least as warm as today.",
    steps: ["Keep a stack of days still waiting for something warmer.", "While today beats the day on top, pop it and record how long it waited.", "Push today. Whoever is left at the end gets 0."],
    desc: "Given daily temperatures, return for each day how many days you have to wait for a warmer one, or 0 if none comes.",
    code: `def dailyTemperatures(self, temperatures):
    wait = [0] * len(temperatures)
    stack = []  # days still waiting
    for i, t in enumerate(temperatures):
        while stack and temperatures[stack[-1]] < t:
            j = stack.pop()
            wait[j] = i - j
        stack.append(i)
    return wait`,
    time: "O(n)", space: "O(n)",
  },
  {
    lc: 875, name: "Koko Eating Bananas", topic: "Binary search", level: "Medium",
    title: "The slowest snack",
    story: "The guard is away for a few hours. A gorilla wants to finish every pile of bananas before the guard returns, eating as slowly as possible. She picks one speed, and works on only one pile in any hour.",
    ask: "How do you find the slowest safe speed without trying them all?",
    tiles: "3 6 7 11", tail: "8 hours: 4 an hour is enough",
    hint: "If a speed is fast enough, what do you know about every faster speed?",
    key: "Speeds go too slow, too slow, fine, fine, fine. Binary search for the first fine one.",
    steps: ["The answer lies between 1 and the largest pile.", "Try the middle speed and add up the hours, rounding each pile up.", "If she makes it, look slower. If not, look faster."],
    desc: "Given pile sizes and h hours, find the smallest whole number of bananas per hour that finishes every pile in time. Only one pile can be eaten from in each hour.",
    code: `def minEatingSpeed(self, piles, h):
    lo, hi = 1, max(piles)
    while lo < hi:
        mid = (lo + hi) // 2
        hours = sum((p + mid - 1) // mid for p in piles)
        if hours <= h:
            hi = mid
        else:
            lo = mid + 1
    return lo`,
    time: "O(n log m), m = largest pile", space: "O(1)",
  },
  {
    lc: 200, name: "Number of Islands", topic: "Graphs", level: "Medium",
    title: "Counting islands from a helicopter",
    story: "You fly over a map square by square, row by row. Some squares are land and some are sea. Land touching up, down, left or right is one island. You carry a counter and an endless supply of paint.",
    ask: "How do you make sure no island is ever counted twice?",
    tiles: "1 1 0 0 1", tail: "One row, two islands",
    hint: "What could you do to a whole island the first time you spot it?",
    key: "Count an island at first sight, then paint all of it so you never notice it again.",
    steps: ["Scan every square.", "On unpainted land, add 1 to the count and spread out to all connected land.", "Paint each square as you reach it. The scan skips it from then on."],
    desc: "Given a grid of '1' (land) and '0' (water), count the islands. Land cells joined horizontally or vertically belong to the same island.",
    code: `def numIslands(self, grid):
    rows, cols, count = len(grid), len(grid[0]), 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] != "1":
                continue
            count += 1
            grid[r][c] = "0"
            stack = [(r, c)]
            while stack:
                y, x = stack.pop()
                for a, b in ((y+1, x), (y-1, x), (y, x+1), (y, x-1)):
                    if 0 <= a < rows and 0 <= b < cols and grid[a][b] == "1":
                        grid[a][b] = "0"
                        stack.append((a, b))
    return count`,
    time: "O(rows · cols)", space: "O(rows · cols)",
  },
  {
    lc: 198, name: "House Robber", topic: "Dynamic programming", level: "Medium",
    title: "The nervous collector",
    story: "A collector walks down a street of generous houses, each offering a known sum. The catch: accept from two houses next door to each other and the neighbours talk, and all the money goes back.",
    ask: "At each door, which two totals from earlier are enough to decide?",
    tiles: "2 7 9 3 1", tail: "Best total: 12",
    hint: "There are only two choices at a door. What does each one let you build on?",
    key: "Best so far is either skip this house, or take it on top of the best from two doors back.",
    steps: ["Carry two totals: best up to the previous house, and best up to the one before it.", "At each house choose the larger: the previous best, or the older best plus this house.", "Shift both totals along by one."],
    desc: "Given the money in each house along a street, find the most you can take without ever taking from two adjacent houses.",
    code: `def rob(self, nums):
    older = best = 0
    for n in nums:
        older, best = best, max(best, older + n)
    return best`,
    time: "O(n)", space: "O(1)",
  },
  {
    lc: 42, name: "Trapping Rain Water", topic: "Two pointers", level: "Hard",
    title: "After the storm",
    story: "Columns of stacked bricks stand side by side. It rains all night, and puddles settle in the dips. Two people start at opposite ends and walk towards each other, each remembering the tallest column they have passed.",
    ask: "Which of the two can say for certain how deep the water beside them is?",
    tiles: "4 2 0 3 2 5", tail: "Water held: 9",
    hint: "The water level is set by the lower of the two sides. Do you need to know how tall the other side really is?",
    key: "The walker with the lower wall knows the answer. The other side is already tall enough.",
    steps: ["Track the tallest column seen from the left and from the right.", "Whichever is lower sets the water level on its side, so step that pointer.", "Add that level minus the column's height, and repeat until they meet."],
    desc: "Given an elevation map of bars that are each 1 wide, work out how much water is trapped between them after rain.",
    code: `def trap(self, height):
    l, r = 0, len(height) - 1
    left = right = water = 0
    while l <= r:
        if left <= right:
            left = max(left, height[l])
            water += left - height[l]
            l += 1
        else:
            right = max(right, height[r])
            water += right - height[r]
            r -= 1
    return water`,
    time: "O(n)", space: "O(1)",
  },
  {
    lc: 295, name: "Find Median from Data Stream", topic: "Heaps", level: "Hard",
    title: "The middle of the crowd",
    story: "People keep walking into a room. At any moment someone may ask you: “How tall is the person in the middle?” Lining everybody up again after each arrival is far too slow.",
    ask: "How can you split the room so the answer is always standing at the doorway?",
    tiles: "5 2 9 4", tail: "Middle: 4.5",
    hint: "You never need the full order. You only need the tallest of one group and the shortest of another.",
    key: "Keep a shorter half and a taller half of equal size. The middle is where they meet.",
    steps: ["Hold the shorter half in a max-heap and the taller half in a min-heap.", "Pass each newcomer through the shorter half and send its tallest across. If the taller half gets bigger, send its shortest back.", "The median is the top of the larger half, or the average of both tops."],
    desc: "Design a structure that accepts numbers one at a time and can return the median of everything received so far.",
    code: `import heapq

class MedianFinder:
    def __init__(self):
        self.low = []   # max-heap (values negated)
        self.high = []  # min-heap

    def addNum(self, num):
        top = -heapq.heappushpop(self.low, -num)
        heapq.heappush(self.high, top)
        if len(self.high) > len(self.low):
            heapq.heappush(self.low, -heapq.heappop(self.high))

    def findMedian(self):
        if len(self.low) > len(self.high):
            return float(-self.low[0])
        return (self.high[0] - self.low[0]) / 2`,
    time: "O(log n) add, O(1) median", space: "O(n)",
  },
];
