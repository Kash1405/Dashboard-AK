import type { LogicCard } from "./types";

// Backtracking, dynamic programming, bits and math.
export const recursion: LogicCard[] = [
  // ---------- Backtracking ----------
  {
    lc: 78, name: "Subsets", topic: "Backtracking", level: "Medium",
    title: "Every possible sandwich",
    story: "You have a few fillings and want to list every sandwich you could make, including the one with nothing in it.",
    ask: "When a new filling arrives, how does your list change?",
    tiles: "1 2 3", tail: "8 sandwiches",
    hint: "Every sandwich you had is still possible. And there's one more version of each.",
    key: "Each item doubles the list: every old choice, without it and with it.",
    steps: ["Start with one empty set.", "For each item, copy every set so far and add the item to the copy.", "After n items there are 2ⁿ sets."],
    desc: "Return every subset of a set of distinct integers.",
    code: `def subsets(self, nums):
    out = [[]]
    for n in nums:
        out += [group + [n] for group in out]
    return out`,
    time: "O(n · 2ⁿ), the output size", space: "O(1) beyond the output",
  },
  {
    lc: 46, name: "Permutations", topic: "Backtracking", level: "Medium",
    title: "Everyone in the photo",
    story: "Three friends want a photo in every possible order. You fill the places from left to right, and once a photo is taken, somebody steps out so another can step in.",
    ask: "What must be exactly the same before and after you try each person in a place?",
    tiles: "1 2 3", tail: "6 photos",
    hint: "Leave the room as you found it.",
    key: "Choose, go deeper, undo. The undo makes room for the next choice.",
    steps: ["For the current place, try each person not yet used.", "Swap them in and fill the places after it.", "Swap them back before trying the next."],
    desc: "Return every ordering of an array of distinct integers.",
    code: `def permute(self, nums):
    out = []

    def fill(i):
        if i == len(nums):
            out.append(nums[:])
            return
        for j in range(i, len(nums)):
            nums[i], nums[j] = nums[j], nums[i]
            fill(i + 1)
            nums[i], nums[j] = nums[j], nums[i]

    fill(0)
    return out`,
    time: "O(n · n!), the output size", space: "O(n) beyond the output",
  },
  {
    lc: 39, name: "Combination Sum", topic: "Backtracking", level: "Medium",
    title: "Exact change only",
    story: "A machine takes exact payment. You have an endless supply of a few coin types and want every different way to pay. 2 + 3 and 3 + 2 count as the same way.",
    ask: "How do you stop yourself from listing the same handful in a different order?",
    tiles: "2 3 6 7", tail: "Pay 7: 2+2+3 or 7",
    hint: "After you've moved on to 3s, are you allowed to go back to 2s?",
    key: "Only ever move forward through the coin types. Use this one again, or something later.",
    steps: ["Sort the coins, so you can stop as soon as one is too big.", "Take a coin and carry on with the amount left, from the same coin type.", "At 0, save the handful. Then remove the coin and try the next type."],
    desc: "Find every unique combination of numbers, each usable any number of times, that adds up to a target.",
    code: `def combinationSum(self, candidates, target):
    candidates.sort()
    out, hand = [], []

    def pay(start, left):
        if left == 0:
            out.append(hand[:])
            return
        for i in range(start, len(candidates)):
            if candidates[i] > left:
                break
            hand.append(candidates[i])
            pay(i, left - candidates[i])
            hand.pop()

    pay(0, target)
    return out`,
    time: "Exponential, about O(n^(t/m)), t = target, m = smallest", space: "O(t/m)",
  },
  {
    lc: 22, name: "Generate Parentheses", topic: "Backtracking", level: "Medium",
    title: "Doors that must close",
    story: "You walk through n doors, opening and closing each. You can never close a door that isn't open, and all must be closed at the end. You want every valid order.",
    ask: "At each step, what two simple rules tell you what is allowed?",
    tiles: "( ( ) )", tail: "n = 2: also ()()",
    hint: "One rule uses how many you've opened. The other compares opened with closed.",
    key: "Never build a bad string: open while some remain, close only if one is open.",
    steps: ["If you've opened fewer than n, try an opening.", "If more are open than closed, try a closing.", "At 2n characters, save it. Everything that gets there is valid."],
    desc: "Return every valid arrangement of n pairs of parentheses.",
    code: `def generateParenthesis(self, n):
    out = []

    def build(text, opened, closed):
        if closed == n:
            out.append(text)
            return
        if opened < n:
            build(text + "(", opened + 1, closed)
        if closed < opened:
            build(text + ")", opened, closed + 1)

    build("", 0, 0)
    return out`,
    time: "O(4ⁿ / √n), the output size", space: "O(n) beyond the output",
  },
  {
    lc: 17, name: "Letter Combinations of a Phone Number", topic: "Backtracking", level: "Medium",
    title: "What the old phone could spell",
    story: "On an old phone, 2 is ABC and 3 is DEF. A friend sends only digits, and you want every combination of letters they could have meant.",
    ask: "You know everything the first digit could mean. What does the next digit do to that list?",
    tiles: "2 3", tail: "9 combinations: ad ae af …",
    hint: "Each word so far branches into three or four.",
    key: "Extend every word so far with every letter of the next key.",
    steps: ["Start with one empty word. No digits means no words.", "For each digit, take every word so far and add each of its letters.", "The list after the last digit is the answer."],
    desc: "Return every letter combination a string of digits from 2 to 9 could stand for on a phone keypad.",
    code: `def letterCombinations(self, digits):
    keys = {"2": "abc", "3": "def", "4": "ghi", "5": "jkl",
            "6": "mno", "7": "pqrs", "8": "tuv", "9": "wxyz"}
    words = [""] if digits else []
    for d in digits:
        words = [word + ch for word in words for ch in keys[d]]
    return words`,
    time: "O(n · 4ⁿ), the output size", space: "O(1) beyond the output",
  },
  {
    lc: 79, name: "Word Search", topic: "Backtracking", level: "Medium",
    title: "A snake in the letters",
    story: "A snake crawls over a board of letters, moving to touching squares, and wants to spell a word. It can't cross its own body.",
    ask: "The snake hits a dead end and backs out. What must it clean up?",
    tiles: "A B C E | S F C S", tail: "Spells “ABCC”",
    hint: "A square used on a failed route could still be useful on another.",
    key: "Mark a square while you stand on it, and unmark it when you back out.",
    steps: ["Try starting from every square.", "If the letter fits, block the square and try all four neighbours for the next letter.", "If none of them works, restore the letter and step back."],
    desc: "Decide whether a word can be traced through neighbouring cells of a letter grid without reusing a cell.",
    code: `def exist(self, board, word):
    rows, cols = len(board), len(board[0])

    def crawl(r, c, i):
        if i == len(word):
            return True
        if not (0 <= r < rows and 0 <= c < cols) or board[r][c] != word[i]:
            return False
        board[r][c] = "#"
        found = (crawl(r + 1, c, i + 1) or crawl(r - 1, c, i + 1)
                 or crawl(r, c + 1, i + 1) or crawl(r, c - 1, i + 1))
        board[r][c] = word[i]
        return found

    return any(crawl(r, c, 0) for r in range(rows) for c in range(cols))`,
    time: "O(cells · 3^L), L = word length", space: "O(L)",
  },
  {
    lc: 51, name: "N-Queens", topic: "Backtracking", level: "Hard",
    title: "Queens who can't stand each other",
    story: "You must seat n queens on an n by n board so that no two share a row, a column or a diagonal. You seat them one row at a time.",
    ask: "How can you check a diagonal without looking along it?",
    tiles: ". Q . .", tail: "n = 4: 2 ways",
    hint: "On one kind of diagonal, row minus column never changes. And on the other?",
    key: "Each queen blocks one column, one row - column and one row + column.",
    steps: ["Go row by row, so rows never clash.", "Try each column whose column and two diagonals are free.", "Block them, go to the next row, then free them again."],
    desc: "Return every way to place n queens on an n by n chessboard so that none attack each other.",
    code: `def solveNQueens(self, n):
    out, spots, taken = [], [], set()

    def seat(r):
        if r == n:
            out.append(["." * c + "Q" + "." * (n - c - 1) for c in spots])
            return
        for c in range(n):
            lines = {("col", c), ("down", r - c), ("up", r + c)}
            if lines & taken:
                continue
            taken.update(lines)
            spots.append(c)
            seat(r + 1)
            spots.pop()
            taken.difference_update(lines)

    seat(0)
    return out`,
    time: "O(n!)", space: "O(n) beyond the output",
  },
  // ---------- Dynamic programming ----------
  {
    lc: 70, name: "Climbing Stairs", topic: "Dynamic programming", level: "Easy",
    title: "One step or two",
    story: "You climb a staircase taking one or two steps at a time. You wonder how many different ways there are to reach the top.",
    ask: "Stand on the top step and look back. Where could you have come from?",
    tiles: "1 2 3 5 8", tail: "5 steps: 8 ways",
    hint: "There are only two places you could have been just before.",
    key: "Ways to get here = ways to the step below + ways to the one below that.",
    steps: ["There is one way to stand at the bottom, and one way to the first step.", "Each step's count is the sum of the previous two.", "So you only need to remember two numbers."],
    desc: "Count the ways to climb n stairs taking 1 or 2 at a time.",
    code: `def climbStairs(self, n):
    before, here = 0, 1
    for _ in range(n):
        before, here = here, before + here
    return here`,
    time: "O(n)", space: "O(1)",
  },
  {
    lc: 746, name: "Min Cost Climbing Stairs", topic: "Dynamic programming", level: "Easy",
    title: "The toll staircase",
    story: "Every stair charges a toll when you leave it, and then you may go up one or two. You can start on either of the first two stairs. You want to reach the top cheaply.",
    ask: "To know the cheapest way to a stair, what do you need to know about the ones below?",
    tiles: "10 15 20", tail: "Cheapest: 15",
    hint: "You arrived from one stair down or two stairs down, having paid there.",
    key: "The cheapest way here is the cheaper of the two ways in, toll included.",
    steps: ["Reaching either of the first two stairs costs nothing.", "Cost to reach a stair = min(cost of one below + its toll, cost of two below + its toll).", "The top is the spot just past the last stair."],
    desc: "Each step has a cost. Find the least you can pay to get past the last step, climbing 1 or 2 at a time.",
    code: `def minCostClimbingStairs(self, cost):
    two_below = one_below = 0
    for i in range(2, len(cost) + 1):
        two_below, one_below = one_below, min(
            one_below + cost[i - 1], two_below + cost[i - 2])
    return one_below`,
    time: "O(n)", space: "O(1)",
  },
  {
    lc: 118, name: "Pascal's Triangle", topic: "Dynamic programming", level: "Easy",
    title: "The human pyramid",
    story: "In a pyramid of numbers, everyone on the edge holds a 1. Everybody else holds the sum of the two people directly above them.",
    ask: "How do you write a new row knowing only the one above it?",
    tiles: "1 | 1 1 | 1 2 1 | 1 3 3 1", tail: "Four rows",
    hint: "Slide a copy of the row over by one and add.",
    key: "Each row comes from the last: add neighbours, with a 1 on both ends.",
    steps: ["Start with a single 1.", "Add up each neighbouring pair of the last row.", "Put a 1 at both ends."],
    desc: "Return the first n rows of Pascal's triangle.",
    code: `def generate(self, numRows):
    rows = [[1]]
    while len(rows) < numRows:
        last = rows[-1]
        rows.append([1] + [a + b for a, b in zip(last, last[1:])] + [1])
    return rows`,
    time: "O(n²), the output size", space: "O(1) beyond the output",
  },
  {
    lc: 213, name: "House Robber II", topic: "Dynamic programming", level: "Medium",
    title: "The circular street",
    story: "A collector may accept money from any house on a street, but never from two next door to each other. This street is a circle, so the first and last houses are neighbours too.",
    ask: "On a straight street this is easier. How can you turn the circle into straight streets?",
    tiles: "2 3 2", tail: "Best total: 3",
    hint: "In every valid plan, at least one of two particular houses is skipped.",
    key: "Either the first house is out or the last one is. Solve both straight streets and take the better.",
    steps: ["Solve the street without the last house.", "Solve it without the first house.", "Return the larger. A single house is its own answer."],
    desc: "Find the most money you can take from houses in a circle without taking from two neighbours.",
    code: `def rob(self, nums):
    def straight(street):
        older = best = 0
        for n in street:
            older, best = best, max(best, older + n)
        return best

    if len(nums) == 1:
        return nums[0]
    return max(straight(nums[1:]), straight(nums[:-1]))`,
    time: "O(n)", space: "O(n) for the slices",
  },
  {
    lc: 322, name: "Coin Change", topic: "Dynamic programming", level: "Medium",
    title: "The lightest purse",
    story: "You must pay an exact amount with as few coins as possible, and you have plenty of every type. Grabbing the biggest coin first seems clever, but with coins of 1, 3 and 4, paying 6 catches you out.",
    ask: "If you knew the best way to pay every smaller amount, how would you choose the last coin?",
    tiles: "1 3 4", tail: "Pay 6: two coins",
    hint: "The last coin was one of the types. Try each.",
    key: "Best for an amount = 1 + the best for that amount minus some coin.",
    steps: ["Paying 0 takes 0 coins.", "For each amount going up, try every coin as the last one.", "Keep the smallest result. An amount never reached gives -1."],
    desc: "Find the fewest coins that make up an amount, or -1 if it can't be done.",
    code: `def coinChange(self, coins, amount):
    best = [0] + [float("inf")] * amount
    for a in range(1, amount + 1):
        for coin in coins:
            if coin <= a:
                best[a] = min(best[a], best[a - coin] + 1)
    return best[amount] if best[amount] < float("inf") else -1`,
    time: "O(amount · coins)", space: "O(amount)",
  },
  {
    lc: 518, name: "Coin Change II", topic: "Dynamic programming", level: "Medium",
    title: "How many ways to pay?",
    story: "You want to count the different handfuls of coins that pay a bill exactly, with plenty of every type. A handful is the same whatever order you drop the coins in.",
    ask: "Should you go through the amounts first or the coin types first?",
    tiles: "1 2 5", tail: "Pay 5: 4 ways",
    hint: "If you finish with one coin type before starting the next, can 1+2 and 2+1 both appear?",
    key: "Introduce the coin types one at a time. Each new type adds ways on top of the old ones.",
    steps: ["There is one way to pay 0.", "Take one coin type and go through all the amounts.", "Ways for an amount grow by the ways for that amount minus the coin."],
    desc: "Count the combinations of coins that make up an amount, with unlimited coins of each type.",
    code: `def change(self, amount, coins):
    ways = [1] + [0] * amount
    for coin in coins:
        for a in range(coin, amount + 1):
            ways[a] += ways[a - coin]
    return ways[amount]`,
    time: "O(amount · coins)", space: "O(amount)",
  },
  {
    lc: 300, name: "Longest Increasing Subsequence", topic: "Dynamic programming", level: "Medium",
    title: "Patience with cards",
    story: "You deal cards into piles. Each card goes on the leftmost pile whose top card is not smaller. If there isn't one, you start a new pile on the right.",
    ask: "Why does the number of piles tell you the longest rising run you could pick out?",
    tiles: "10 9 2 5 3 7 101 18", tail: "Longest: 4",
    hint: "The top of pile 3 is the lowest number that can end a rising run of three.",
    key: "For each length, remember the lowest possible ending. Lower endings are easier to extend.",
    steps: ["Keep the pile tops. They are always in order.", "Binary search for the first top that isn't smaller than the card.", "Replace it, or add a new pile. The number of piles is the answer."],
    desc: "Find the length of the longest strictly increasing subsequence of an array.",
    code: `from bisect import bisect_left

def lengthOfLIS(self, nums):
    tops = []
    for n in nums:
        i = bisect_left(tops, n)
        if i == len(tops):
            tops.append(n)
        else:
            tops[i] = n
    return len(tops)`,
    time: "O(n log n)", space: "O(n)",
  },
  {
    lc: 139, name: "Word Break", topic: "Dynamic programming", level: "Medium",
    title: "Themessagewithoutspaces",
    story: "A message arrived with no spaces. You have a small dictionary and want to know whether the message can be cut up entirely into words from it.",
    ask: "At which positions could a cut safely be made?",
    tiles: "leetcode", tail: "leet + code: yes",
    hint: "A cut is safe if a word ends there and that word began at another safe cut.",
    key: "Mark every safe cut from left to right. The message works if its end is one.",
    steps: ["The very start is a safe cut.", "For each position, look for a dictionary word that ends there.", "If that word started at a safe cut, this one is safe too."],
    desc: "Decide whether a string can be split into words from a dictionary, which may be reused.",
    code: `def wordBreak(self, s, wordDict):
    safe = [True] + [False] * len(s)
    for i in range(1, len(s) + 1):
        for word in wordDict:
            start = i - len(word)
            if start >= 0 and safe[start] and s[start:i] == word:
                safe[i] = True
                break
    return safe[-1]`,
    time: "O(n · total dictionary letters)", space: "O(n)",
  },
  {
    lc: 62, name: "Unique Paths", topic: "Dynamic programming", level: "Medium",
    title: "The taxi that only goes south and east",
    story: "A taxi in a grid city drives only south or east, from the top left to the bottom right. The driver wonders how many different routes there are.",
    ask: "Every route is a list of the same moves. So what makes two routes different?",
    tiles: "3 7", tail: "3 rows, 7 columns: 28 routes",
    hint: "It always makes the same number of moves down. The only choice is when.",
    key: "Out of all the moves, choose which ones go down.",
    steps: ["There are (rows - 1) moves down and (cols - 1) moves right.", "The routes are the ways to choose the down moves from the total.", "Filling a grid, where each cell is the one above plus the one to the left, gives the same in O(rows · cols)."],
    desc: "Count the paths from the top left to the bottom right of a grid, moving only right or down.",
    code: `from math import comb

def uniquePaths(self, m, n):
    return comb(m + n - 2, m - 1)`,
    time: "O(min(rows, cols))", space: "O(1)",
  },
  {
    lc: 1143, name: "Longest Common Subsequence", topic: "Dynamic programming", level: "Medium",
    title: "Two witnesses, one story",
    story: "Two witnesses list what they saw, in order, each leaving things out. You want the longest list of events that both of them mention in the same order.",
    ask: "Compare their last events. What do you do if they match, and what if they don't?",
    tiles: "abcde ace", tail: "Longest: 3",
    hint: "If the last events differ, at least one of them isn't needed.",
    key: "A match extends the answer for both shorter lists. If not, drop one end and take the better.",
    steps: ["Build a table comparing every beginning of one with every beginning of the other.", "On a match, take the diagonal value plus 1.", "Otherwise take the larger of the one above and the one to the left. One row is enough memory."],
    desc: "Find the length of the longest sequence of characters that appears in both strings in the same order.",
    code: `def longestCommonSubsequence(self, text1, text2):
    row = [0] * (len(text2) + 1)
    for a in text1:
        diagonal = 0
        for j, b in enumerate(text2, 1):
            above = row[j]
            row[j] = diagonal + 1 if a == b else max(above, row[j - 1])
            diagonal = above
    return row[-1]`,
    time: "O(n · m)", space: "O(m)",
  },
  {
    lc: 416, name: "Partition Equal Subset Sum", topic: "Dynamic programming", level: "Medium",
    title: "Sharing the treasure fairly",
    story: "Two pirates want to split some gold bars into two piles of equal weight. The bars can't be cut.",
    ask: "You really only need to build one pile. What weight must it be, and which weights can you reach?",
    tiles: "1 5 11 5", tail: "11 and 1 + 5 + 5",
    hint: "Each bar either stays out of the pile or raises every reachable weight.",
    key: "Look for a pile of exactly half. Track every weight you can reach, bar by bar.",
    steps: ["If the total is odd, it's impossible.", "Start with the reachable set {0}.", "For each bar, add its weight to everything reachable. Check for half at the end. An integer's bits hold the set neatly."],
    desc: "Decide whether an array of positive integers can be split into two parts with equal sums.",
    code: `def canPartition(self, nums):
    total = sum(nums)
    if total % 2:
        return False
    reach = 1  # bit w is on if weight w is reachable
    for n in nums:
        reach |= reach << n
    return bool(reach >> (total // 2) & 1)`,
    time: "O(n · sum)", space: "O(sum)",
  },
  {
    lc: 72, name: "Edit Distance", topic: "Dynamic programming", level: "Medium",
    title: "The typo doctor",
    story: "You want to turn one word into another by adding, removing or replacing one letter at a time, in as few strokes as you can.",
    ask: "Look only at the last letters of both words. What are your options?",
    tiles: "horse ros", tail: "3 strokes",
    hint: "If the last letters match, they cost nothing. If not, there are exactly three things to try.",
    key: "Matching ends are free. Otherwise it's 1 + the cheapest of replace, remove or add.",
    steps: ["Turning a word into nothing costs its length.", "Fill a table for every pair of beginnings.", "Equal letters copy the diagonal. Otherwise take 1 + the smallest of diagonal, above and left."],
    desc: "Find the fewest insertions, deletions and replacements that turn one word into another.",
    code: `def minDistance(self, word1, word2):
    row = list(range(len(word2) + 1))
    for i, a in enumerate(word1, 1):
        diagonal, row[0] = row[0], i
        for j, b in enumerate(word2, 1):
            above = row[j]
            if a == b:
                row[j] = diagonal
            else:
                row[j] = 1 + min(diagonal, above, row[j - 1])
            diagonal = above
    return row[-1]`,
    time: "O(n · m)", space: "O(m)",
  },
  {
    lc: 152, name: "Maximum Product Subarray", topic: "Dynamic programming", level: "Medium",
    title: "The villain who becomes a hero",
    story: "You multiply a run of neighbouring numbers and want the largest result. A terrible negative total can become wonderful in one step.",
    ask: "Besides the best product so far, what else must you keep alive?",
    tiles: "2 3 -2 4 -1", tail: "Best product: 48",
    hint: "What does a negative number do to the worst product?",
    key: "Carry both the highest and the lowest. A negative number swaps their roles.",
    steps: ["At each number, consider it alone, times the highest, and times the lowest.", "The new highest and lowest are the largest and smallest of those three.", "Remember the best highest you ever see."],
    desc: "Find the contiguous part of an array with the largest product.",
    code: `def maxProduct(self, nums):
    best = high = low = nums[0]
    for n in nums[1:]:
        options = (n, high * n, low * n)
        high, low = max(options), min(options)
        best = max(best, high)
    return best`,
    time: "O(n)", space: "O(1)",
  },
  {
    lc: 91, name: "Decode Ways", topic: "Dynamic programming", level: "Medium",
    title: "The spy who used numbers",
    story: "A spy writes A as 1, B as 2, up to Z as 26, with no gaps. The message 12 could be “AB” or “L”. You want to know how many ways a message can be read.",
    ask: "Look at the last one or two digits. When does each of them make a letter?",
    tiles: "2 2 6", tail: "3 ways",
    hint: "0 on its own is nothing. Two digits only count from 10 to 26.",
    key: "Ways up to here = ways if the last digit stands alone + ways if the last two form a pair.",
    steps: ["There's one way to read nothing.", "If the digit isn't 0, add the ways up to the digit before.", "If the last two digits make 10 to 26, add the ways up to two before."],
    desc: "Count the ways to decode a string of digits where 1 to 26 stand for A to Z.",
    code: `def numDecodings(self, s):
    before, here, last = 0, 1, ""
    for ch in s:
        now = here if ch != "0" else 0
        if last and 10 <= int(last + ch) <= 26:
            now += before
        before, here, last = here, now, ch
    return here`,
    time: "O(n)", space: "O(1)",
  },
  // ---------- Bits and math ----------
  {
    lc: 136, name: "Single Number", topic: "Bits and math", level: "Easy",
    title: "The sock without a partner",
    story: "A drawer of numbered socks: every number appears twice, except one. You have a magic lamp that turns off whenever it's shown the same number a second time.",
    ask: "What operation cancels a number when it's applied twice?",
    tiles: "4 1 2 1 2", tail: "Alone: 4",
    hint: "x XOR x is 0, and the order doesn't matter.",
    key: "XOR everything. Pairs cancel, and the loner is left.",
    steps: ["Start at 0.", "XOR in each number.", "Every pair becomes 0, so what remains is the single one."],
    desc: "Every number in an array appears twice except one. Find it with constant extra space.",
    code: `def singleNumber(self, nums):
    left = 0
    for n in nums:
        left ^= n
    return left`,
    time: "O(n)", space: "O(1)",
  },
  {
    lc: 191, name: "Number of 1 Bits", topic: "Bits and math", level: "Easy",
    title: "Counting lit windows",
    story: "A tower has 32 windows, and only a few are lit. You have a trick that switches off the lowest lit window, wherever it is.",
    ask: "How many times can you use the trick before it's dark?",
    tiles: "1 0 1 1", tail: "Three lit",
    hint: "Subtracting 1 flips the lowest 1 and every 0 below it.",
    key: "n & (n - 1) removes the lowest 1. Count how often you can do that.",
    steps: ["While n isn't 0, replace it by n & (n - 1).", "Add 1 each time.", "You take one step per lit bit, not one per position."],
    desc: "Count the 1 bits in the binary form of a positive integer.",
    code: `def hammingWeight(self, n):
    count = 0
    while n:
        n &= n - 1
        count += 1
    return count`,
    time: "O(number of 1 bits)", space: "O(1)",
  },
  {
    lc: 338, name: "Counting Bits", topic: "Bits and math", level: "Easy",
    title: "Lights for every floor",
    story: "Each floor from 0 to n shows its number in lights, in binary. You need to know how many bulbs each floor uses, and you'd rather not count each from scratch.",
    ask: "Which earlier floor looks almost exactly like this one?",
    tiles: "0 1 1 2 1 2", tail: "Floors 0 to 5",
    hint: "Chop off the last bulb. What number is left?",
    key: "A number has the bulbs of its half, plus one more if it's odd.",
    steps: ["Floor 0 uses none.", "Dropping the last bit of i gives i // 2, which is already solved.", "Add 1 if i is odd."],
    desc: "For every number from 0 to n, return how many 1 bits it has.",
    code: `def countBits(self, n):
    bits = [0] * (n + 1)
    for i in range(1, n + 1):
        bits[i] = bits[i >> 1] + (i & 1)
    return bits`,
    time: "O(n)", space: "O(1) beyond the output",
  },
  {
    lc: 268, name: "Missing Number", topic: "Bits and math", level: "Easy",
    title: "The absent student",
    story: "Students numbered 0 to n should be in class, and exactly one is missing. They won't sit in order, and you don't want to tick names off a list.",
    ask: "What one number about the whole class tells you who's away?",
    tiles: "3 0 1", tail: "Missing: 2",
    hint: "You know what all their numbers should add up to.",
    key: "The missing one is the difference between the expected sum and the real one.",
    steps: ["The full class adds up to n(n + 1) / 2.", "Add up the students who came.", "Subtract."],
    desc: "An array holds n different numbers from 0 to n. Find the one that's missing.",
    code: `def missingNumber(self, nums):
    n = len(nums)
    return n * (n + 1) // 2 - sum(nums)`,
    time: "O(n)", space: "O(1)",
  },
  {
    lc: 50, name: "Pow(x, n)", topic: "Bits and math", level: "Medium",
    title: "Folding paper to the moon",
    story: "You want 3 to the power of 1,000. Multiplying by 3 a thousand times is dull. But if someone gave you 3 to the 500th, you'd need only one more multiplication.",
    ask: "How do you use that idea all the way down, and what about odd powers?",
    tiles: "2 4 16 256", tail: "2⁸ in 3 squarings",
    hint: "x¹⁰ = (x²)⁵. And x⁵ = x · x⁴.",
    key: "Square the base and halve the power. When the power is odd, set one x aside.",
    steps: ["For a negative power, use 1/x and a positive power.", "If the power is odd, multiply the result by x.", "Square x, halve the power, and repeat until it's 0."],
    desc: "Calculate x raised to the integer power n.",
    code: `def myPow(self, x, n):
    if n < 0:
        x, n = 1 / x, -n
    out = 1
    while n:
        if n % 2:
            out *= x
        x *= x
        n //= 2
    return out`,
    time: "O(log n)", space: "O(1)",
  },
  {
    lc: 66, name: "Plus One", topic: "Bits and math", level: "Easy",
    title: "The odometer rolls over",
    story: "An old car's odometer ticks up by one. Usually only the last wheel turns, but sometimes it's 999.",
    ask: "When can you stop turning wheels?",
    tiles: "1 2 9", tail: "Becomes 1 3 0",
    hint: "Only a 9 bothers its neighbour.",
    key: "Turn 9s into 0s from the right until a wheel can simply go up by one.",
    steps: ["Start at the last digit.", "If it's below 9, add 1 and stop.", "If it's 9, make it 0 and move left. If you run out of wheels, put a 1 in front."],
    desc: "Add one to a number given as an array of digits.",
    code: `def plusOne(self, digits):
    for i in range(len(digits) - 1, -1, -1):
        if digits[i] < 9:
            digits[i] += 1
            return digits
        digits[i] = 0
    return [1] + digits`,
    time: "O(n)", space: "O(1) unless it grows",
  },
  {
    lc: 231, name: "Power of Two", topic: "Bits and math", level: "Easy",
    title: "The perfectly foldable ribbon",
    story: "A ribbon can be folded in half again and again until it's exactly one unit long, or it can't. You'd like to know without folding.",
    ask: "Write the length in binary. What do all the perfect ribbons have in common?",
    tiles: "1 0 0 0 0", tail: "16 is perfect",
    hint: "How many 1s can there be?",
    key: "A power of two has exactly one 1 bit, so removing it leaves nothing.",
    steps: ["Zero and negative numbers are never powers of two.", "n & (n - 1) removes the lowest 1 bit.", "If that leaves 0, there was only one."],
    desc: "Decide whether an integer is a power of two.",
    code: `def isPowerOfTwo(self, n):
    return n > 0 and n & (n - 1) == 0`,
    time: "O(1)", space: "O(1)",
  },
  {
    lc: 9, name: "Palindrome Number", topic: "Bits and math", level: "Easy",
    title: "The number in the mirror",
    story: "A number wants to know if it reads the same backwards. You may use only arithmetic, and you'd like to do just half the work.",
    ask: "You peel digits off the end and build a new number. When have you peeled enough?",
    tiles: "1 2 3 2 1", tail: "Reads the same",
    hint: "Compare what you've built with what's left.",
    key: "Reverse only the back half, and compare it with the front.",
    steps: ["Negative numbers fail, and so does anything ending in 0 except 0 itself.", "Move the last digit onto the reversed half until it's at least as big as what remains.", "They should match. With an odd number of digits, drop the middle one first."],
    desc: "Decide whether an integer reads the same forwards and backwards.",
    code: `def isPalindrome(self, x):
    if x < 0 or (x % 10 == 0 and x != 0):
        return False
    back = 0
    while x > back:
        x, digit = divmod(x, 10)
        back = back * 10 + digit
    return x == back or x == back // 10`,
    time: "O(log n), its digits", space: "O(1)",
  },
];
