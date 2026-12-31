import type { LogicCard } from "./types";

// Arrays, strings, hash maps, two pointers, sliding window.
export const basics: LogicCard[] = [
  // ---------- Arrays ----------
  {
    lc: 53, name: "Maximum Subarray", topic: "Arrays", level: "Medium",
    title: "The mood diary",
    story: "Every day in your diary has a mood score, some good and some bad. You want the best unbroken stretch of days. Yesterday's stretch is on offer, baggage included.",
    ask: "Each morning, how do you decide whether to continue the stretch or start fresh?",
    tiles: "-2 1 -3 4 -1 2 1 -5 4", tail: "Best stretch: 6",
    hint: "If everything up to yesterday adds up to less than zero, is it helping you?",
    key: "Drop the past the moment it becomes a burden.",
    steps: ["Keep the best sum of a stretch that ends today.", "It is either today alone, or today added to yesterday's stretch.", "Remember the largest value you ever see."],
    desc: "Given an integer array, find the contiguous part with the largest sum and return that sum.",
    code: `def maxSubArray(self, nums):
    best = here = nums[0]
    for n in nums[1:]:
        here = max(n, here + n)
        best = max(best, here)
    return best`,
    time: "O(n)", space: "O(1)",
  },
  {
    lc: 189, name: "Rotate Array", topic: "Arrays", level: "Medium",
    title: "The round table shuffle",
    story: "Guests sit in a row, and the last three must move to the front with everyone keeping their order. There are no spare chairs. The only move you have is telling a group to reverse itself.",
    ask: "Which three reversals do the job?",
    tiles: "1 2 3 4 5 6 7", tail: "By 3: 5 6 7 1 2 3 4",
    hint: "Reverse the whole row first. Who is at the front now, and what is wrong with them?",
    key: "Reverse everything, then reverse each of the two groups back into order.",
    steps: ["Take k modulo the length, since full turns change nothing.", "Reverse the whole array. The right groups are now in the right places, but backwards.", "Reverse the first k, then reverse the rest."],
    desc: "Shift an array to the right by k places, wrapping around, and do it in place.",
    code: `def rotate(self, nums, k):
    def flip(i, j):
        while i < j:
            nums[i], nums[j] = nums[j], nums[i]
            i, j = i + 1, j - 1

    k %= len(nums)
    flip(0, len(nums) - 1)
    flip(0, k - 1)
    flip(k, len(nums) - 1)`,
    time: "O(n)", space: "O(1)",
  },
  {
    lc: 169, name: "Majority Element", topic: "Arrays", level: "Easy",
    title: "The last party standing",
    story: "One party holds more than half the seats in a hall. Members of rival parties pair up and walk out together, two at a time. You can only remember one party name and one number.",
    ask: "Who is still in the hall at the end, and why?",
    tiles: "2 2 1 1 1 2 2", tail: "Winner: 2",
    hint: "Even if every rival takes out one of theirs, can the majority run out first?",
    key: "Cancel different votes against each other. A true majority always survives.",
    steps: ["Keep a candidate and a count.", "When the count is 0, take the current value as the candidate.", "Add 1 for a match, subtract 1 for a rival. The final candidate wins."],
    desc: "Find the element that appears more than half the time in an array. It is guaranteed to exist.",
    code: `def majorityElement(self, nums):
    leader, count = None, 0
    for n in nums:
        if count == 0:
            leader = n
        count += 1 if n == leader else -1
    return leader`,
    time: "O(n)", space: "O(1)",
  },
  {
    lc: 41, name: "First Missing Positive", topic: "Arrays", level: "Hard",
    title: "The hotel with numbered keys",
    story: "A hotel has n rooms, numbered from 1. Then n guests arrive holding slips of paper, some with silly numbers like -7 or 900. You need the lowest number from 1 upwards that nobody is holding, and you have no notepad.",
    ask: "How can the rooms themselves keep the record?",
    tiles: "3 4 -1 1", tail: "Lowest missing: 2",
    hint: "With n guests, the answer can never be bigger than n + 1.",
    key: "Send every guest to their own room. The first room with the wrong guest is the answer.",
    steps: ["Swap each value v between 1 and n into position v - 1.", "Ignore anything out of range, and duplicates already in place.", "Scan once: the first position i not holding i + 1 gives the answer."],
    desc: "Given an unsorted integer array, find the smallest positive integer not in it, in O(n) time and constant extra space.",
    code: `def firstMissingPositive(self, nums):
    n = len(nums)
    for i in range(n):
        while 1 <= nums[i] <= n and nums[nums[i] - 1] != nums[i]:
            j = nums[i] - 1
            nums[i], nums[j] = nums[j], nums[i]
    for i in range(n):
        if nums[i] != i + 1:
            return i + 1
    return n + 1`,
    time: "O(n)", space: "O(1)",
  },
  {
    lc: 31, name: "Next Permutation", topic: "Arrays", level: "Medium",
    title: "The next page in the book",
    story: "A book lists every ordering of some digits, from the smallest number to the largest. You are shown one page and must write the next, so you leave as many digits on the left untouched as you can.",
    ask: "Where is the first digit from the right that still has room to grow?",
    tiles: "1 3 5 4 2", tail: "Next: 1 4 2 3 5",
    hint: "A tail that only goes down is already at its maximum.",
    key: "Find the last climb, raise that digit by the smallest step, then reset the tail to its smallest.",
    steps: ["From the right, find the first digit smaller than the one after it.", "Swap it with the smallest larger digit in the tail.", "Reverse the tail. If there was no climb, the whole array reverses to the start."],
    desc: "Rearrange numbers in place into the next larger ordering, or into the smallest one if there is no larger.",
    code: `def nextPermutation(self, nums):
    i = len(nums) - 2
    while i >= 0 and nums[i] >= nums[i + 1]:
        i -= 1
    if i >= 0:
        j = len(nums) - 1
        while nums[j] <= nums[i]:
            j -= 1
        nums[i], nums[j] = nums[j], nums[i]
    l, r = i + 1, len(nums) - 1
    while l < r:
        nums[l], nums[r] = nums[r], nums[l]
        l, r = l + 1, r - 1`,
    time: "O(n)", space: "O(1)",
  },
  {
    lc: 48, name: "Rotate Image", topic: "Arrays", level: "Medium",
    title: "Turning the mosaic",
    story: "A square floor mosaic must be turned a quarter turn clockwise. The tiles are heavy, so you can only swap them, never lay out a second floor. A mirror gives you an idea.",
    ask: "Which two mirror flips add up to one quarter turn?",
    tiles: "1 2 | 3 4", tail: "Becomes 3 1 | 4 2",
    hint: "After the turn, the first column has become the first row. What flip swaps rows and columns?",
    key: "Flip across the diagonal, then mirror every row.",
    steps: ["Swap each cell above the diagonal with its twin below it.", "Rows and columns have now traded places.", "Reverse each row to finish the clockwise turn."],
    desc: "Rotate an n by n matrix 90 degrees clockwise in place.",
    code: `def rotate(self, matrix):
    n = len(matrix)
    for r in range(n):
        for c in range(r + 1, n):
            matrix[r][c], matrix[c][r] = matrix[c][r], matrix[r][c]
    for row in matrix:
        row.reverse()`,
    time: "O(n²), every cell once", space: "O(1)",
  },
  {
    lc: 54, name: "Spiral Matrix", topic: "Arrays", level: "Medium",
    title: "Mowing the lawn inwards",
    story: "You mow a rectangular lawn along the outer edge first, turning right at each corner and spiralling to the middle. Each finished strip is fenced off behind you.",
    ask: "What four numbers tell you exactly when to turn?",
    tiles: "1 2 3 | 4 5 6 | 7 8 9", tail: "1 2 3 6 9 8 7 4 5",
    hint: "Each strip you finish moves exactly one fence inwards.",
    key: "Keep four walls and pull one in after every strip.",
    steps: ["Walk the top row, then lower the top wall.", "Walk the right column and pull in the right wall. Do the bottom and left the same way.", "Before the bottom and left strips, check that a row or column is still there."],
    desc: "Return all the elements of a matrix in spiral order, starting at the top left and going clockwise.",
    code: `def spiralOrder(self, matrix):
    out = []
    top, bottom = 0, len(matrix) - 1
    left, right = 0, len(matrix[0]) - 1
    while top <= bottom and left <= right:
        for c in range(left, right + 1):
            out.append(matrix[top][c])
        top += 1
        for r in range(top, bottom + 1):
            out.append(matrix[r][right])
        right -= 1
        if top <= bottom:
            for c in range(right, left - 1, -1):
                out.append(matrix[bottom][c])
            bottom -= 1
        if left <= right:
            for r in range(bottom, top - 1, -1):
                out.append(matrix[r][left])
            left += 1
    return out`,
    time: "O(rows · cols)", space: "O(1) beyond the output",
  },
  {
    lc: 73, name: "Set Matrix Zeroes", topic: "Arrays", level: "Medium",
    title: "The power cut",
    story: "In a grid of lit windows, one dark window means its whole row and whole column must go dark. If you switch them off as you go, you can no longer tell an old dark window from a new one.",
    ask: "Where can you write your notes without any paper?",
    tiles: "1 1 1 | 1 0 1 | 1 1 1", tail: "Middle row and column go dark",
    hint: "The first row and first column have exactly one spot for each column and row.",
    key: "Use the first row and first column as the notepad, and deal with them last.",
    steps: ["Note whether the first column itself has a zero.", "For each zero, mark the start of its row and the top of its column.", "Fill in from the bottom right backwards, so the notes are read before they are overwritten."],
    desc: "If a cell of a matrix is 0, set its entire row and column to 0, in place.",
    code: `def setZeroes(self, matrix):
    rows, cols = len(matrix), len(matrix[0])
    first_col = any(row[0] == 0 for row in matrix)
    for r in range(rows):
        for c in range(1, cols):
            if matrix[r][c] == 0:
                matrix[r][0] = matrix[0][c] = 0
    for r in range(rows - 1, -1, -1):
        for c in range(cols - 1, 0, -1):
            if matrix[r][0] == 0 or matrix[0][c] == 0:
                matrix[r][c] = 0
        if first_col:
            matrix[r][0] = 0`,
    time: "O(rows · cols)", space: "O(1)",
  },
  // ---------- Strings ----------
  {
    lc: 125, name: "Valid Palindrome", topic: "Strings", level: "Easy",
    title: "The mirror sentence",
    story: "A sentence claims to read the same in a mirror. Spaces, commas and capitals don't count. Two readers start at opposite ends and walk towards each other.",
    ask: "What do they do at each step, and when can they stop?",
    tiles: "n u r s e s r u n", tail: "Reads the same both ways",
    hint: "The first letter only ever needs to agree with one other letter.",
    key: "Compare from both ends and skip anything that isn't a letter or digit.",
    steps: ["Put one pointer at each end.", "Move each past any symbol that doesn't count.", "If the lowercase characters differ, stop: it's false. If the pointers meet, it's true."],
    desc: "Decide whether a string reads the same forwards and backwards, ignoring case and anything that isn't a letter or digit.",
    code: `def isPalindrome(self, s):
    l, r = 0, len(s) - 1
    while l < r:
        if not s[l].isalnum():
            l += 1
        elif not s[r].isalnum():
            r -= 1
        elif s[l].lower() != s[r].lower():
            return False
        else:
            l, r = l + 1, r - 1
    return True`,
    time: "O(n)", space: "O(1)",
  },
  {
    lc: 242, name: "Valid Anagram", topic: "Strings", level: "Easy",
    title: "Same letters, new outfit",
    story: "Two fridge-magnet words hang side by side. Someone says the second was made from exactly the magnets of the first. You may not rearrange anything.",
    ask: "What do you count to prove it?",
    tiles: "listen silent", tail: "Same magnets",
    hint: "Order is irrelevant. What is left once you ignore it?",
    key: "Two words are anagrams when every letter appears equally often in both.",
    steps: ["If the lengths differ, stop.", "Count each letter of the first word.", "Take letters away using the second. Going below zero means no."],
    desc: "Decide whether one string is a rearrangement of another.",
    code: `def isAnagram(self, s, t):
    if len(s) != len(t):
        return False
    count = {}
    for ch in s:
        count[ch] = count.get(ch, 0) + 1
    for ch in t:
        if not count.get(ch):
            return False
        count[ch] -= 1
    return True`,
    time: "O(n)", space: "O(1), fixed alphabet",
  },
  {
    lc: 205, name: "Isomorphic Strings", topic: "Strings", level: "Easy",
    title: "The secret alphabet",
    story: "A spy swaps every letter for another, always the same way. You have a message and its supposed coded version, and you suspect the spy got sloppy.",
    ask: "Why is checking the swap in one direction not enough?",
    tiles: "egg add", tail: "Valid: e→a, g→d",
    hint: "“badc” to “baba” looks fine from left to right. Look at who ends up as b.",
    key: "The mapping must hold in both directions: no letter gets two codes, and no code serves two letters.",
    steps: ["Walk both strings together.", "Remember what each letter maps to, and what each code came from.", "Any disagreement in either map means the code is broken."],
    desc: "Decide whether the characters of one string can be consistently replaced to produce another, with no two characters sharing a replacement.",
    code: `def isIsomorphic(self, s, t):
    there, back = {}, {}
    for a, b in zip(s, t):
        if there.setdefault(a, b) != b or back.setdefault(b, a) != a:
            return False
    return True`,
    time: "O(n)", space: "O(1), fixed alphabet",
  },
  {
    lc: 383, name: "Ransom Note", topic: "Strings", level: "Easy",
    title: "Letters cut from a magazine",
    story: "A dramatic roommate wants to write a note using letters cut from one magazine. Each printed letter can be cut out only once.",
    ask: "How do you know before cutting whether the magazine has enough?",
    tiles: "note: aab", tail: "Magazine “baa” is enough",
    hint: "Think of the magazine as a stock cupboard.",
    key: "Count the supply, then spend it letter by letter.",
    steps: ["Count every letter in the magazine.", "For each letter of the note, use up one.", "If a letter has run out, the note can't be made."],
    desc: "Decide whether a note can be built from the letters of a magazine, using each letter at most once.",
    code: `from collections import Counter

def canConstruct(self, ransomNote, magazine):
    stock = Counter(magazine)
    for ch in ransomNote:
        if stock[ch] == 0:
            return False
        stock[ch] -= 1
    return True`,
    time: "O(n + m)", space: "O(1), fixed alphabet",
  },
  {
    lc: 14, name: "Longest Common Prefix", topic: "Strings", level: "Easy",
    title: "The family resemblance",
    story: "Several names are written one under another, lined up on the left. You read down the first column, then the second, then the third.",
    ask: "What makes you stop reading?",
    tiles: "flower flow flight", tail: "Shared start: fl",
    hint: "One stranger in a column is enough to end it for everybody.",
    key: "Read by column, not by word. The first mismatch or short word ends the prefix.",
    steps: ["Take each position of the first word in turn.", "Check that every other word has the same character there.", "On the first failure, return everything before it."],
    desc: "Find the longest starting piece shared by every string in a list.",
    code: `def longestCommonPrefix(self, strs):
    for i, ch in enumerate(strs[0]):
        for word in strs[1:]:
            if i == len(word) or word[i] != ch:
                return strs[0][:i]
    return strs[0]`,
    time: "O(total letters)", space: "O(1)",
  },
  {
    lc: 151, name: "Reverse Words in a String", topic: "Strings", level: "Medium",
    title: "The backwards telegram",
    story: "A telegram arrived with its words in reverse order and random gaps between them. The words themselves are spelled correctly.",
    ask: "How do you restore the order without scrambling the words?",
    tiles: "blue is sky the", tail: "the sky is blue",
    hint: "Treat each word as one sealed envelope.",
    key: "Break into words, reverse the order of the words, and join with single spaces.",
    steps: ["Split on any run of spaces, which also trims the ends.", "Reverse the list of words, not their letters.", "Join them with one space each."],
    desc: "Reverse the order of the words in a string, removing extra spaces.",
    code: `def reverseWords(self, s):
    return " ".join(reversed(s.split()))`,
    time: "O(n)", space: "O(n)",
  },
  {
    lc: 392, name: "Is Subsequence", topic: "Strings", level: "Easy",
    title: "Hidden in plain sight",
    story: "A long banner scrolls past, one letter at a time. You hold a short secret word and want to spot its letters in order, with any amount of nonsense in between.",
    ask: "When you see the letter you need, should you take it or wait for a later one?",
    tiles: "a h b g d c", tail: "Contains “abc”",
    hint: "Does taking a letter early ever leave you with less banner than waiting?",
    key: "Always take the earliest match. It leaves the most banner for the rest.",
    steps: ["Point at the first letter of the short word.", "Move through the long string. On a match, step the pointer.", "If the pointer reaches the end, every letter was found in order."],
    desc: "Decide whether one string can be made from another by deleting characters without changing the order.",
    code: `def isSubsequence(self, s, t):
    i = 0
    for ch in t:
        if i < len(s) and s[i] == ch:
            i += 1
    return i == len(s)`,
    time: "O(n)", space: "O(1)",
  },
  // ---------- Hash maps ----------
  {
    lc: 217, name: "Contains Duplicate", topic: "Hash maps", level: "Easy",
    title: "The doorman's memory",
    story: "Guests show their ticket number at the door. One ticket may have been photocopied. The doorman can't compare each ticket with every other one in the queue.",
    ask: "What should the doorman keep, and what does he ask at each ticket?",
    tiles: "1 2 3 1", tail: "Ticket 1 was copied",
    hint: "The only question is “have I seen this before?”",
    key: "Remember everything you have seen in a set, where looking up is instant.",
    steps: ["Start with an empty set.", "If the number is already in it, you've found a copy.", "Otherwise add it and carry on."],
    desc: "Decide whether any value appears more than once in an array.",
    code: `def containsDuplicate(self, nums):
    seen = set()
    for n in nums:
        if n in seen:
            return True
        seen.add(n)
    return False`,
    time: "O(n)", space: "O(n)",
  },
  {
    lc: 128, name: "Longest Consecutive Sequence", topic: "Hash maps", level: "Medium",
    title: "House numbers in a hat",
    story: "House numbers are drawn from a hat in random order. You want the longest run of neighbours, like 1, 2, 3, 4. Sorting them all would take too long.",
    ask: "From which houses is it worth starting to count?",
    tiles: "100 4 200 1 3 2", tail: "Longest run: 4",
    hint: "If the house just below exists, somebody else will count this run.",
    key: "Only start counting at a number whose left neighbour is missing.",
    steps: ["Put every number in a set.", "Skip any number n where n - 1 is also in the set.", "Otherwise count up n + 1, n + 2 and so on. Every number is visited about twice in total."],
    desc: "Find the length of the longest run of consecutive integers in an unsorted array, in O(n).",
    code: `def longestConsecutive(self, nums):
    pool, best = set(nums), 0
    for n in pool:
        if n - 1 in pool:
            continue
        end = n
        while end + 1 in pool:
            end += 1
        best = max(best, end - n + 1)
    return best`,
    time: "O(n)", space: "O(n)",
  },
  {
    lc: 560, name: "Subarray Sum Equals K", topic: "Hash maps", level: "Medium",
    title: "The hiker's altimeter",
    story: "A hiker notes how many metres they climbed on each stage, with a minus for going down. They want to know how many unbroken stretches of the hike climbed exactly k metres in total.",
    ask: "Standing at today's height, which earlier heights are you looking for?",
    tiles: "1 2 3", tail: "k = 3: two stretches",
    hint: "The climb of a stretch is the height at its end minus the height at its start.",
    key: "Count how many earlier running totals equal today's total minus k.",
    steps: ["Keep a running total, and a count of every total seen, starting with one 0.", "At each step, add the number of times (total - k) has been seen.", "Then record the current total."],
    desc: "Count the contiguous parts of an integer array that sum to k. Numbers can be negative.",
    code: `def subarraySum(self, nums, k):
    seen = {0: 1}
    total = count = 0
    for n in nums:
        total += n
        count += seen.get(total - k, 0)
        seen[total] = seen.get(total, 0) + 1
    return count`,
    time: "O(n)", space: "O(n)",
  },
  {
    lc: 347, name: "Top K Frequent Elements", topic: "Hash maps", level: "Medium",
    title: "The jukebox charts",
    story: "A jukebox logged every song played tonight. You want the k most played, but sorting the whole chart is more work than needed. No song was played more times than there are lines in the log.",
    ask: "How can the shelves you put songs on do the sorting for you?",
    tiles: "1 1 1 2 2 3", tail: "Top 2: 1 and 2",
    hint: "Label the shelves with play counts.",
    key: "Put each item on the shelf numbered with its count, then read shelves from the top.",
    steps: ["Count how often each value appears.", "Drop each value into the bucket for its count. Counts go up to n at most.", "Walk the buckets from high to low until you have k values."],
    desc: "Return the k most frequent values in an array.",
    code: `from collections import Counter

def topKFrequent(self, nums, k):
    shelves = [[] for _ in range(len(nums) + 1)]
    for value, count in Counter(nums).items():
        shelves[count].append(value)
    out = []
    for shelf in reversed(shelves):
        out.extend(shelf)
        if len(out) >= k:
            return out[:k]`,
    time: "O(n)", space: "O(n)",
  },
  {
    lc: 36, name: "Valid Sudoku", topic: "Hash maps", level: "Medium",
    title: "The sudoku inspector",
    story: "You are handed a half-finished sudoku. You don't have to solve it, only say whether anyone has broken a rule so far. You'd like to look at each square just once.",
    ask: "Which three clubs does every digit belong to?",
    tiles: "5 3 . . 7 . . . .", tail: "First row, no clash yet",
    hint: "Row, column, and one more. How do you number the 3 by 3 boxes?",
    key: "Each digit signs three guest lists: its row, its column and its box.",
    steps: ["Skip the empty squares.", "For each digit, build three keys: row, column, and box (row // 3, column // 3).", "If any key has been signed already, the board is invalid."],
    desc: "Check whether the filled cells of a 9 by 9 sudoku break any rule. The board does not need to be solvable.",
    code: `def isValidSudoku(self, board):
    seen = set()
    for r in range(9):
        for c in range(9):
            d = board[r][c]
            if d == ".":
                continue
            keys = {("row", r, d), ("col", c, d), ("box", r // 3, c // 3, d)}
            if keys & seen:
                return False
            seen |= keys
    return True`,
    time: "O(1), always 81 cells", space: "O(1)",
  },
  {
    lc: 146, name: "LRU Cache", topic: "Hash maps", level: "Medium",
    title: "The tiny desk",
    story: "Your desk holds only a few books. Whenever you use a book, it goes on top of the pile. When a new one arrives and the desk is full, the book you've ignored the longest must go.",
    ask: "How do you find any book at once and also know which has been ignored the longest?",
    tiles: "A B C", tail: "Use A, add D: B leaves",
    hint: "One structure is good at finding, another is good at order. You need both.",
    key: "Join a map (to find) with a linked order (oldest to newest).",
    steps: ["Reading a key moves it to the newest end.", "Writing a key does the same, and adds it if it's new.", "If you are over capacity, remove from the oldest end. Python's OrderedDict is this pairing, ready made."],
    desc: "Design a fixed-size cache where get and put take constant time, and the least recently used key is removed when it is full.",
    code: `from collections import OrderedDict

class LRUCache:
    def __init__(self, capacity):
        self.cap = capacity
        self.data = OrderedDict()  # oldest first

    def get(self, key):
        if key not in self.data:
            return -1
        self.data.move_to_end(key)
        return self.data[key]

    def put(self, key, value):
        self.data[key] = value
        self.data.move_to_end(key)
        if len(self.data) > self.cap:
            self.data.popitem(last=False)`,
    time: "O(1) per call", space: "O(capacity)",
  },
  {
    lc: 380, name: "Insert Delete GetRandom O(1)", topic: "Hash maps", level: "Medium",
    title: "The fair raffle",
    story: "People join and leave a raffle all day, and at any moment you may have to draw a fair winner. The tickets sit in numbered slots with no gaps allowed, but shuffling everyone along when somebody leaves is too slow.",
    ask: "Someone in the middle leaves. How do you close the gap in one move?",
    tiles: "Ana Raj Kim Lee", tail: "Raj leaves",
    hint: "Slot order doesn't matter in a raffle.",
    key: "Fill the gap with the last person, then drop the last slot.",
    steps: ["Keep a list for drawing and a map from value to its slot.", "To insert, append to the list and note the slot.", "To remove, move the last value into the gap, update its slot, and pop the end."],
    desc: "Design a set that can insert, remove and return a uniformly random element, each in constant average time.",
    code: `import random

class RandomizedSet:
    def __init__(self):
        self.items, self.slot = [], {}

    def insert(self, val):
        if val in self.slot:
            return False
        self.slot[val] = len(self.items)
        self.items.append(val)
        return True

    def remove(self, val):
        if val not in self.slot:
            return False
        i, last = self.slot[val], self.items[-1]
        self.items[i], self.slot[last] = last, i
        self.items.pop()
        del self.slot[val]
        return True

    def getRandom(self):
        return random.choice(self.items)`,
    time: "O(1) average per call", space: "O(n)",
  },
  {
    lc: 202, name: "Happy Number", topic: "Hash maps", level: "Easy",
    title: "The number that might be lost",
    story: "A number replaces itself with the sum of the squares of its digits, over and over. Happy numbers reach 1 and rest. The others wander forever, but there are only so many places to wander.",
    ask: "How do you tell that a number is lost and not just slow?",
    tiles: "19 82 68 100 1", tail: "19 is happy",
    hint: "What does it mean to arrive somewhere you've already been?",
    key: "Endless wandering in a small world must repeat. Spot the repeat.",
    steps: ["Replace the number with the sum of its squared digits.", "If you reach 1, it's happy.", "If you see a number again, it's going round in circles."],
    desc: "Decide whether repeatedly replacing a number by the sum of the squares of its digits ends at 1.",
    code: `def isHappy(self, n):
    seen = set()
    while n != 1 and n not in seen:
        seen.add(n)
        n = sum(int(d) ** 2 for d in str(n))
    return n == 1`,
    time: "O(log n)", space: "O(log n)",
  },
  // ---------- Two pointers ----------
  {
    lc: 167, name: "Two Sum II - Input Array Is Sorted", topic: "Two pointers", level: "Medium",
    title: "The balanced dance",
    story: "Dancers line up from shortest to tallest. You need one couple whose heights add up to an exact number. You start with the shortest and the tallest.",
    ask: "The couple is too tall. Who do you replace, and why is nobody missed?",
    tiles: "2 7 11 15", tail: "Target 9: first two",
    hint: "If the tallest is too much even with the shortest partner, who could they ever dance with?",
    key: "Each wrong sum rules out one person for good.",
    steps: ["Point at both ends of the sorted list.", "If the sum is too big, step the right pointer down.", "If it's too small, step the left pointer up. Stop when it matches."],
    desc: "In a sorted array, find the 1-based positions of two numbers that add up to the target, using constant space.",
    code: `def twoSum(self, numbers, target):
    l, r = 0, len(numbers) - 1
    while l < r:
        total = numbers[l] + numbers[r]
        if total == target:
            return [l + 1, r + 1]
        if total < target:
            l += 1
        else:
            r -= 1`,
    time: "O(n)", space: "O(1)",
  },
  {
    lc: 15, name: "3Sum", topic: "Two pointers", level: "Medium",
    title: "Three friends split the bill",
    story: "Everyone in the room is owed money or owes money. You want every trio whose debts cancel to exactly zero, and no trio listed twice.",
    ask: "If you fix one friend, what easier problem is left?",
    tiles: "-1 0 1 2 -1 -4", tail: "Trios: -1 -1 2 and -1 0 1",
    hint: "Line everyone up by amount first. Identical people will stand next to each other.",
    key: "Sort, fix one number, then close in on the other two from both ends.",
    steps: ["Sort. Fix each number in turn, skipping repeats of the one before.", "Use two pointers on the rest to find pairs that cancel it.", "After a hit, move on past equal values so no trio repeats."],
    desc: "Find all unique triples in an array that sum to zero.",
    code: `def threeSum(self, nums):
    nums.sort()
    out = []
    for i, a in enumerate(nums):
        if a > 0:
            break
        if i and a == nums[i - 1]:
            continue
        l, r = i + 1, len(nums) - 1
        while l < r:
            total = a + nums[l] + nums[r]
            if total < 0:
                l += 1
            elif total > 0:
                r -= 1
            else:
                out.append([a, nums[l], nums[r]])
                l += 1
                while l < r and nums[l] == nums[l - 1]:
                    l += 1
    return out`,
    time: "O(n²)", space: "O(1) beyond sorting",
  },
  {
    lc: 283, name: "Move Zeroes", topic: "Two pointers", level: "Easy",
    title: "Empty chairs to the back",
    story: "Some chairs in a row are empty. Everyone should sit together at the front, in the same order, with the empty chairs at the back.",
    ask: "As you walk along the row, what one place do you keep your finger on?",
    tiles: "0 1 0 3 12", tail: "1 3 12 0 0",
    hint: "Your finger marks where the next person will sit.",
    key: "One pointer looks for people, the other marks the first free chair.",
    steps: ["Start the free-chair pointer at 0.", "When you meet a non-zero, swap it into the free chair.", "Move the free-chair pointer on by one."],
    desc: "Move all zeroes in an array to the end in place, keeping the order of the other numbers.",
    code: `def moveZeroes(self, nums):
    free = 0
    for i in range(len(nums)):
        if nums[i] != 0:
            nums[free], nums[i] = nums[i], nums[free]
            free += 1`,
    time: "O(n)", space: "O(1)",
  },
  {
    lc: 75, name: "Sort Colors", topic: "Two pointers", level: "Medium",
    title: "Sorting the flag",
    story: "Red, white and blue balls are mixed in one long tray. You want all reds, then whites, then blues. You may walk along the tray only once.",
    ask: "You pick up a ball. Where does each colour go, and when should you not step forward?",
    tiles: "2 0 2 1 1 0", tail: "0 0 1 1 2 2",
    hint: "A ball swapped in from the far end hasn't been looked at yet.",
    key: "Grow a red zone from the left and a blue zone from the right. White takes care of itself.",
    steps: ["Red: swap to the left zone and step forward.", "White: step forward.", "Blue: swap to the right zone and look again at what came back."],
    desc: "Sort an array of 0s, 1s and 2s in place in a single pass.",
    code: `def sortColors(self, nums):
    red, i, blue = 0, 0, len(nums) - 1
    while i <= blue:
        if nums[i] == 0:
            nums[red], nums[i] = nums[i], nums[red]
            red, i = red + 1, i + 1
        elif nums[i] == 2:
            nums[blue], nums[i] = nums[i], nums[blue]
            blue -= 1
        else:
            i += 1`,
    time: "O(n)", space: "O(1)",
  },
  {
    lc: 26, name: "Remove Duplicates from Sorted Array", topic: "Two pointers", level: "Easy",
    title: "The stuttering list",
    story: "An alphabetical guest list was printed with stutters: some names appear several times in a row. You need each name once, at the top of the same sheet.",
    ask: "Which single name do you compare each new one with?",
    tiles: "0 0 1 1 2 3 3", tail: "0 1 2 3",
    hint: "Copies always sit next to each other here.",
    key: "Only copy a name forward when it differs from the last one you kept.",
    steps: ["Keep a pointer to where the next unique value goes.", "For each value, compare it with the last one kept.", "If it's different, write it there and step the pointer."],
    desc: "Remove repeats from a sorted array in place and return how many unique values remain.",
    code: `def removeDuplicates(self, nums):
    keep = 1
    for i in range(1, len(nums)):
        if nums[i] != nums[keep - 1]:
            nums[keep] = nums[i]
            keep += 1
    return keep`,
    time: "O(n)", space: "O(1)",
  },
  {
    lc: 977, name: "Squares of a Sorted Array", topic: "Two pointers", level: "Easy",
    title: "Distance from the lamp post",
    story: "People stand along a street in order, some to the left of a lamp post and some to the right. You want them listed by the square of their distance from it, smallest first.",
    ask: "Who could possibly be the farthest away?",
    tiles: "-4 -1 0 3 10", tail: "0 1 9 16 100",
    hint: "The middle is never the farthest.",
    key: "The biggest square is always at one of the two ends, so fill the answer from the back.",
    steps: ["Point at both ends.", "Take whichever has the larger absolute value and write its square in the last free place.", "Move that pointer inwards and repeat."],
    desc: "Given a sorted array, return the squares of its numbers, also sorted, in O(n).",
    code: `def sortedSquares(self, nums):
    l, r = 0, len(nums) - 1
    out = [0] * len(nums)
    for i in range(len(nums) - 1, -1, -1):
        if abs(nums[l]) > abs(nums[r]):
            out[i] = nums[l] ** 2
            l += 1
        else:
            out[i] = nums[r] ** 2
            r -= 1
    return out`,
    time: "O(n)", space: "O(1) beyond the output",
  },
  {
    lc: 287, name: "Find the Duplicate Number", topic: "Two pointers", level: "Medium",
    title: "The treasure hunt with a copied clue",
    story: "Each numbered box holds a note with the number of the next box to open. You start at box 0, which no note mentions. One number is written on more than one note. You can't mark the boxes or write anything down.",
    ask: "What shape does your path make, and where is the copied number in it?",
    tiles: "1 3 4 2 2", tail: "Copied: 2",
    hint: "If two boxes both send you to the same place, the path must loop back into it.",
    key: "Following the notes is a linked list with a loop. The duplicate is where the loop begins.",
    steps: ["Send a slow and a fast walker along the notes until they meet.", "Start a second walker from the beginning, and move both one step at a time.", "Where they meet is the entrance to the loop: the duplicate."],
    desc: "An array of n + 1 integers from 1 to n has one repeated number. Find it without changing the array, using constant space.",
    code: `def findDuplicate(self, nums):
    slow = fast = 0
    while True:
        slow, fast = nums[slow], nums[nums[fast]]
        if slow == fast:
            break
    finder = 0
    while finder != slow:
        finder, slow = nums[finder], nums[slow]
    return finder`,
    time: "O(n)", space: "O(1)",
  },
  // ---------- Sliding window ----------
  {
    lc: 424, name: "Longest Repeating Character Replacement", topic: "Sliding window", level: "Medium",
    title: "The painter with a small tin",
    story: "A fence has boards of different colours. Your tin has enough paint for only k boards. You want the longest stretch of a single colour.",
    ask: "For any stretch, how many boards would need painting?",
    tiles: "A A B A B B A", tail: "k = 1: longest is 4",
    hint: "You'd never repaint the most common colour.",
    key: "A stretch works if its length minus its most common colour is at most k.",
    steps: ["Grow the window to the right, counting colours.", "Track the highest count any colour has reached.", "If length minus that count is more than k, slide the left edge by one."],
    desc: "You may change up to k characters of a string. Find the longest run of one repeated letter you can get.",
    code: `def characterReplacement(self, s, k):
    count, top, l = {}, 0, 0
    for r, ch in enumerate(s):
        count[ch] = count.get(ch, 0) + 1
        top = max(top, count[ch])
        if r - l + 1 - top > k:
            count[s[l]] -= 1
            l += 1
    return len(s) - l`,
    time: "O(n)", space: "O(1), 26 letters",
  },
  {
    lc: 567, name: "Permutation in String", topic: "Sliding window", level: "Medium",
    title: "The scrambled password",
    story: "Somewhere in a long string of letters hides your password, with its letters shuffled but still side by side. You slide a frame exactly as wide as the password along the string.",
    ask: "When the frame moves one step, how much really changes?",
    tiles: "e i d b a o o o", tail: "“ab” is there as “ba”",
    hint: "One letter comes in and one goes out.",
    key: "Compare letter counts, and update them by one letter in and one letter out.",
    steps: ["Count the letters you need.", "Slide a window of that length: spend the entering letter, give back the leaving one.", "Track how many letters are still missing. When none are, you've found it."],
    desc: "Decide whether a string contains any rearrangement of another string as a contiguous piece.",
    code: `from collections import Counter

def checkInclusion(self, s1, s2):
    need, missing = Counter(s1), len(s1)
    for i, ch in enumerate(s2):
        if need[ch] > 0:
            missing -= 1
        need[ch] -= 1
        if i >= len(s1):
            out = s2[i - len(s1)]
            need[out] += 1
            if need[out] > 0:
                missing += 1
        if missing == 0:
            return True
    return False`,
    time: "O(n)", space: "O(1), 26 letters",
  },
  {
    lc: 76, name: "Minimum Window Substring", topic: "Sliding window", level: "Hard",
    title: "The shortest shopping street",
    story: "Shops line a street, and your list needs certain shops, some of them twice. You want the shortest stretch of street that covers the whole list.",
    ask: "When should your stretch grow, and when should it shrink?",
    tiles: "A D O B E C O D E B A N C", tail: "For ABC: BANC",
    hint: "Growing makes it valid. Shrinking makes it good.",
    key: "Extend the right end until everything is covered, then pull in the left end while it still is.",
    steps: ["Count what you need and how many are still missing.", "Move right, ticking items off, until nothing is missing.", "Move left as far as you can, record the length, then give up one item and continue."],
    desc: "Find the shortest piece of a string that contains every character of another string, including repeats.",
    code: `from collections import Counter

def minWindow(self, s, t):
    need, missing = Counter(t), len(t)
    l, best = 0, ""
    for r, ch in enumerate(s):
        if need[ch] > 0:
            missing -= 1
        need[ch] -= 1
        while missing == 0:
            if not best or r - l + 1 < len(best):
                best = s[l:r + 1]
            need[s[l]] += 1
            if need[s[l]] > 0:
                missing += 1
            l += 1
    return best`,
    time: "O(n + m)", space: "O(1), fixed alphabet",
  },
  {
    lc: 239, name: "Sliding Window Maximum", topic: "Sliding window", level: "Hard",
    title: "The tallest in the photo booth",
    story: "People file past a camera that always sees the latest k of them. For each photo you must name the tallest. When a tall person walks in, some of those ahead will never be named again.",
    ask: "Who can you forget the moment a taller person arrives?",
    tiles: "1 3 -1 -3 5 3 6 7", tail: "k = 3: 3 3 5 5 6 7",
    hint: "Someone shorter who also leaves sooner has no chance.",
    key: "Keep only people who could still be the tallest: a line that goes from tall to short.",
    steps: ["Before adding someone, drop everyone shorter from the back of the line.", "Drop the front person once they have left the view.", "The front of the line is always the tallest."],
    desc: "Return the largest value in each window of size k as it slides across an array.",
    code: `from collections import deque

def maxSlidingWindow(self, nums, k):
    line, out = deque(), []  # positions, tallest first
    for i, n in enumerate(nums):
        while line and nums[line[-1]] <= n:
            line.pop()
        line.append(i)
        if line[0] == i - k:
            line.popleft()
        if i >= k - 1:
            out.append(nums[line[0]])
    return out`,
    time: "O(n)", space: "O(k)",
  },
  {
    lc: 209, name: "Minimum Size Subarray Sum", topic: "Sliding window", level: "Medium",
    title: "Filling the bucket quickly",
    story: "Taps in a row pour fixed amounts. You need a block of neighbouring taps that fills a bucket, using as few taps as you can.",
    ask: "Once the bucket is full, what do you try before going on?",
    tiles: "2 3 1 2 4 3", tail: "Bucket of 7: two taps",
    hint: "All the amounts are positive, so removing a tap always lowers the total.",
    key: "Open taps on the right until it's full, then close taps on the left while it stays full.",
    steps: ["Add the next tap on the right.", "While the total is enough, record the width and drop the leftmost tap.", "Each tap is opened once and closed once."],
    desc: "Find the length of the shortest contiguous part of a positive array whose sum is at least a target, or 0.",
    code: `def minSubArrayLen(self, target, nums):
    l = total = 0
    best = len(nums) + 1
    for r, n in enumerate(nums):
        total += n
        while total >= target:
            best = min(best, r - l + 1)
            total -= nums[l]
            l += 1
    return best if best <= len(nums) else 0`,
    time: "O(n)", space: "O(1)",
  },
  {
    lc: 1004, name: "Max Consecutive Ones III", topic: "Sliding window", level: "Medium",
    title: "Patching the road",
    story: "A road has good sections and potholes. You have k patches. You want the longest smooth drive you can make.",
    ask: "What rule tells you whether a stretch of road is fixable?",
    tiles: "1 1 0 0 1 1 1 0 1", tail: "2 patches: 7 long",
    hint: "Turn the question around: find the longest stretch with at most k potholes.",
    key: "You never have to choose which holes to fix. Just allow k of them inside the window.",
    steps: ["Extend right and count the potholes.", "If there are more than k, slide the left edge forward by one.", "The window never shrinks, so its final width is the answer."],
    desc: "In an array of 0s and 1s, find the longest run of 1s you can get by flipping at most k zeroes.",
    code: `def longestOnes(self, nums, k):
    l = 0
    for n in nums:
        k -= n == 0
        if k < 0:
            k += nums[l] == 0
            l += 1
    return len(nums) - l`,
    time: "O(n)", space: "O(1)",
  },
  {
    lc: 219, name: "Contains Duplicate II", topic: "Sliding window", level: "Easy",
    title: "Déjà vu on the bus",
    story: "You see the same face twice on the bus. It only counts as strange if there were at most k stops between the two sightings.",
    ask: "How many sightings of each face do you really need to remember?",
    tiles: "1 2 3 1", tail: "Within 3 stops: yes",
    hint: "An older sighting is always farther away than a newer one.",
    key: "Only the most recent sighting matters.",
    steps: ["Keep the last position of every value.", "When a value returns, compare the distance with k.", "If it's too far, just update the position."],
    desc: "Decide whether an array has two equal values at most k positions apart.",
    code: `def containsNearbyDuplicate(self, nums, k):
    last = {}
    for i, n in enumerate(nums):
        if n in last and i - last[n] <= k:
            return True
        last[n] = i
    return False`,
    time: "O(n)", space: "O(n)",
  },
  {
    lc: 643, name: "Maximum Average Subarray I", topic: "Sliding window", level: "Easy",
    title: "The best week of sales",
    story: "A shop has its sales for every day of the year and wants its best run of k days in a row. The accountant plans to add up every run from scratch.",
    ask: "How do you save the accountant most of the work?",
    tiles: "1 12 -5 -6 50 3", tail: "k = 4: average 12.75",
    hint: "Two neighbouring runs share all but two days.",
    key: "Slide the total: add the new day and subtract the one that dropped off.",
    steps: ["Add up the first k days.", "For each later day, add it and subtract the day k places back.", "Keep the largest total and divide by k at the end."],
    desc: "Find the largest average of any contiguous part of length k.",
    code: `def findMaxAverage(self, nums, k):
    total = best = sum(nums[:k])
    for i in range(k, len(nums)):
        total += nums[i] - nums[i - k]
        best = max(best, total)
    return best / k`,
    time: "O(n)", space: "O(1)",
  },
];
