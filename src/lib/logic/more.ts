import type { LogicCard } from "./types";

// Second batch, across every topic.
export const more: LogicCard[] = [
  // ---------- Arrays ----------
  {
    lc: 228, name: "Summary Ranges", topic: "Arrays", level: "Easy",
    title: "The lazy page list",
    story: "A printer wants page numbers written short: 0, 1, 2, 4, 5, 7 becomes “0->2, 4->5, 7”. The pages are already in order.",
    ask: "Reading along, how do you know a range has just ended?",
    tiles: "0 1 2 4 5 7", tail: "0->2, 4->5, 7",
    hint: "Compare each page with the one after it.",
    key: "A range ends where the next number isn't exactly one more.",
    steps: ["Remember where the current range started.", "If the next number doesn't follow on, close the range.", "Write one number if start and end are equal, or both with an arrow."],
    desc: "Turn a sorted array of distinct integers into the shortest list of ranges that covers them.",
    code: `def summaryRanges(self, nums):
    out = []
    for i, n in enumerate(nums):
        if i == 0 or n != nums[i - 1] + 1:
            start = n
        if i == len(nums) - 1 or nums[i + 1] != n + 1:
            out.append(str(n) if n == start else f"{start}->{n}")
    return out`,
    time: "O(n)", space: "O(1) beyond the output",
  },
  {
    lc: 485, name: "Max Consecutive Ones", topic: "Arrays", level: "Easy",
    title: "The longest good streak",
    story: "Your habit tracker shows a 1 for each day you exercised and a 0 for each day you didn't. You want your record streak.",
    ask: "What happens to your count on a 0, and what must survive it?",
    tiles: "1 1 0 1 1 1", tail: "Record: 3",
    hint: "You need two numbers: today's streak and the record.",
    key: "Count up on a 1, start over on a 0, and remember the best.",
    steps: ["On a 1, add one to the current streak.", "On a 0, set it back to zero.", "Update the record as you go."],
    desc: "Find the longest run of 1s in an array of 0s and 1s.",
    code: `def findMaxConsecutiveOnes(self, nums):
    best = run = 0
    for n in nums:
        run = run + 1 if n else 0
        best = max(best, run)
    return best`,
    time: "O(n)", space: "O(1)",
  },
  {
    lc: 724, name: "Find Pivot Index", topic: "Arrays", level: "Easy",
    title: "Balancing the plank",
    story: "Weights sit along a plank. You want the spot where everything to the left weighs the same as everything to the right, not counting the weight on that spot.",
    ask: "If you know the total and the left side, how do you get the right side for free?",
    tiles: "1 7 3 6 5 6", tail: "Balances at the fourth weight",
    hint: "Total = left + this one + right.",
    key: "Keep a running left sum. The right side is whatever is left of the total.",
    steps: ["Add up everything once.", "At each spot, right = total - left - current.", "If left equals right, stop. Otherwise add the current weight to the left."],
    desc: "Find the first position where the sum to its left equals the sum to its right, or -1.",
    code: `def pivotIndex(self, nums):
    total, left = sum(nums), 0
    for i, n in enumerate(nums):
        if left == total - left - n:
            return i
        left += n
    return -1`,
    time: "O(n)", space: "O(1)",
  },
  {
    lc: 918, name: "Maximum Sum Circular Subarray", topic: "Arrays", level: "Medium",
    title: "The best slice of a ring cake",
    story: "A ring-shaped cake has pieces you love and pieces you hate, each with a score. You want the best connected slice, and it may cross the place where the ring was joined.",
    ask: "If your slice crosses the join, what does the part you leave behind look like?",
    tiles: "5 -3 5", tail: "Best slice: 10",
    hint: "What you leave behind is one ordinary, unbroken stretch.",
    key: "The best wrapping slice is the whole cake minus its worst stretch.",
    steps: ["Find the best ordinary stretch.", "Find the worst ordinary stretch in the same pass.", "Answer with the larger of best and total - worst. If every piece is negative, use the best."],
    desc: "Find the largest sum of a non-empty contiguous part of a circular array.",
    code: `def maxSubarraySumCircular(self, nums):
    best = worst = nums[0]
    high = low = total = 0
    for n in nums:
        high = max(high, 0) + n
        low = min(low, 0) + n
        best, worst = max(best, high), min(worst, low)
        total += n
    return max(best, total - worst) if best > 0 else best`,
    time: "O(n)", space: "O(1)",
  },
  {
    lc: 289, name: "Game of Life", topic: "Arrays", level: "Medium",
    title: "Everyone changes at once",
    story: "A lit window stays lit if two or three of its eight neighbours are lit. A dark one lights up if exactly three are. All of them change at the same instant, but you can only change one at a time, and you have no second grid.",
    ask: "How can one window show both its old state and its new one?",
    tiles: "0 1 0 | 0 1 0 | 0 1 0", tail: "Becomes a flat line of three",
    hint: "A number can hold more than one yes-or-no.",
    key: "Keep the old state in one bit and write the new state in the next.",
    steps: ["Count lit neighbours using only the lowest bit.", "If the cell will be alive, set its second bit.", "At the end, shift every cell right by one to reveal the new state."],
    desc: "Advance Conway's Game of Life by one step, in place.",
    code: `def gameOfLife(self, board):
    rows, cols = len(board), len(board[0])
    for r in range(rows):
        for c in range(cols):
            lit = -(board[r][c] & 1)
            for y in range(max(r - 1, 0), min(r + 2, rows)):
                for x in range(max(c - 1, 0), min(c + 2, cols)):
                    lit += board[y][x] & 1
            if lit == 3 or (lit == 2 and board[r][c] & 1):
                board[r][c] |= 2
    for row in board:
        for c in range(cols):
            row[c] >>= 1`,
    time: "O(rows · cols)", space: "O(1)",
  },
  // ---------- Strings ----------
  {
    lc: 13, name: "Roman to Integer", topic: "Strings", level: "Easy",
    title: "The clock face code",
    story: "Roman numerals usually add up from left to right. But sometimes a small one stands in front of a bigger one, as in IV, and means something else.",
    ask: "What one glance tells you whether to add or subtract a symbol?",
    tiles: "M C M X C I V", tail: "1994",
    hint: "Look at the neighbour on the right.",
    key: "A symbol smaller than the one after it is subtracted. All others are added.",
    steps: ["Give each symbol its value.", "Compare it with the next symbol.", "Subtract if it's smaller, otherwise add."],
    desc: "Convert a Roman numeral to an integer.",
    code: `def romanToInt(self, s):
    value = {"I": 1, "V": 5, "X": 10, "L": 50, "C": 100, "D": 500, "M": 1000}
    total = 0
    for i, ch in enumerate(s):
        if i + 1 < len(s) and value[ch] < value[s[i + 1]]:
            total -= value[ch]
        else:
            total += value[ch]
    return total`,
    time: "O(n)", space: "O(1)",
  },
  {
    lc: 443, name: "String Compression", topic: "Strings", level: "Medium",
    title: "Shorthand on the same page",
    story: "You shorten “aaabb” to “a3b2”, writing over the original as you read it. A letter that appears once gets no number.",
    ask: "Why will your pen never run over letters you haven't read yet?",
    tiles: "a a b b c c c", tail: "a2b2c3",
    hint: "Is the short form of a group ever longer than the group?",
    key: "One pointer reads whole groups. Another writes, and it always stays behind.",
    steps: ["Read to the end of a group of equal letters.", "Write the letter.", "If the group is longer than one, write the digits of its length."],
    desc: "Compress an array of characters in place by replacing each run with the character and its length, and return the new length.",
    code: `def compress(self, chars):
    read = write = 0
    while read < len(chars):
        ch, start = chars[read], read
        while read < len(chars) and chars[read] == ch:
            read += 1
        chars[write] = ch
        write += 1
        if read - start > 1:
            for digit in str(read - start):
                chars[write] = digit
                write += 1
    return write`,
    time: "O(n)", space: "O(1)",
  },
  {
    lc: 1768, name: "Merge Strings Alternately", topic: "Strings", level: "Easy",
    title: "The zip",
    story: "Two rows of teeth close into one zip: one from the left, one from the right. One side has a few teeth too many.",
    ask: "What do you do when one side runs out?",
    tiles: "abc pqrs", tail: "apbqcrs",
    hint: "The extra teeth simply hang on at the end.",
    key: "Take turns while both sides have something, then add what's left.",
    steps: ["Walk both words by position.", "Take the letter from the first word if there is one, then from the second.", "Carry on to the end of the longer word."],
    desc: "Merge two strings by alternating their letters, adding the rest of the longer one at the end.",
    code: `def mergeAlternately(self, word1, word2):
    out = []
    for i in range(max(len(word1), len(word2))):
        out.append(word1[i:i + 1])
        out.append(word2[i:i + 1])
    return "".join(out)`,
    time: "O(n + m)", space: "O(n + m)",
  },
  {
    lc: 387, name: "First Unique Character in a String", topic: "Strings", level: "Easy",
    title: "The guest who came alone",
    story: "Guests walk in one at a time, and some names appear more than once. You want the first person in line whose name nobody else has.",
    ask: "Why can't you decide the moment someone walks in?",
    tiles: "l e e t c o d e", tail: "First alone: l",
    hint: "A copy might still be coming. How many times do you need to read the list?",
    key: "Count first, then look again in order.",
    steps: ["Count every letter.", "Go through the string a second time.", "Return the first position whose count is 1, or -1."],
    desc: "Find the position of the first character that appears only once in a string, or -1.",
    code: `from collections import Counter

def firstUniqChar(self, s):
    count = Counter(s)
    for i, ch in enumerate(s):
        if count[ch] == 1:
            return i
    return -1`,
    time: "O(n)", space: "O(1), 26 letters",
  },
  {
    lc: 1071, name: "Greatest Common Divisor of Strings", topic: "Strings", level: "Easy",
    title: "The shared wallpaper pattern",
    story: "Two strips of wallpaper were each printed by repeating a pattern. You want the longest pattern that could have made both.",
    ask: "What happens if you glue the strips together in either order?",
    tiles: "ABABAB ABAB", tail: "Pattern: AB",
    hint: "If they share a pattern, both orders look the same. Then only the lengths matter.",
    key: "If a + b equals b + a, the pattern's length is the greatest common divisor of the lengths.",
    steps: ["Compare a + b with b + a. If they differ, there is no shared pattern.", "Find the greatest common divisor of the two lengths.", "Cut that many letters from the front."],
    desc: "Find the longest string that, repeated, makes up both given strings.",
    code: `from math import gcd

def gcdOfStrings(self, str1, str2):
    if str1 + str2 != str2 + str1:
        return ""
    return str1[:gcd(len(str1), len(str2))]`,
    time: "O(n + m)", space: "O(n + m)",
  },
  // ---------- Hash maps ----------
  {
    lc: 290, name: "Word Pattern", topic: "Hash maps", level: "Easy",
    title: "The rhyme scheme",
    story: "A poem should follow the scheme “abba”, where each letter stands for one word. You're checking whether the poet cheated.",
    ask: "Two different letters used the same word. Which check catches that?",
    tiles: "dog cat cat dog", tail: "Fits abba",
    hint: "Checking letter to word is only half of it.",
    key: "Letters and words must pair up one to one, in both directions.",
    steps: ["The number of words must match the length of the pattern.", "Remember the word for each letter and the letter for each word.", "Any conflict in either direction breaks the pattern."],
    desc: "Decide whether the words of a string follow a given letter pattern exactly.",
    code: `def wordPattern(self, pattern, s):
    words = s.split()
    if len(words) != len(pattern):
        return False
    word_of, letter_of = {}, {}
    for ch, word in zip(pattern, words):
        if word_of.setdefault(ch, word) != word:
            return False
        if letter_of.setdefault(word, ch) != ch:
            return False
    return True`,
    time: "O(n)", space: "O(n)",
  },
  {
    lc: 454, name: "4Sum II", topic: "Hash maps", level: "Medium",
    title: "Four drawers, zero debt",
    story: "Four drawers each hold numbered cards. You count the ways to take one card from each drawer so that they add up to zero. Trying every foursome takes forever.",
    ask: "What if you split the drawers between two people?",
    tiles: "1 2 | -2 -1 | -1 2 | 0 2", tail: "2 ways",
    hint: "One pair of drawers can be summed up in advance.",
    key: "Count every sum of the first two, then look for its opposite in the last two.",
    steps: ["Count each a + b.", "For each c + d, look up how many a + b equal its negative.", "Add those counts together."],
    desc: "Count the ways to pick one number from each of four arrays so that the sum is zero.",
    code: `from collections import Counter

def fourSumCount(self, nums1, nums2, nums3, nums4):
    pairs = Counter(a + b for a in nums1 for b in nums2)
    return sum(pairs[-(c + d)] for c in nums3 for d in nums4)`,
    time: "O(n²)", space: "O(n²)",
  },
  {
    lc: 525, name: "Contiguous Array", topic: "Hash maps", level: "Medium",
    title: "Equal cats and dogs",
    story: "Cats and dogs stand in a line. You want the longest unbroken stretch with as many cats as dogs. You keep one score: plus one for a dog, minus one for a cat.",
    ask: "What does it mean when your score returns to a value it had before?",
    tiles: "0 1 0 0 1 1 0", tail: "1 is a dog. Longest: 6",
    hint: "Between those two moments, the pluses and minuses cancelled.",
    key: "The same score at two places means a balanced stretch between them.",
    steps: ["Remember the first place each score appeared, with 0 before the start.", "Update the score at each animal.", "If the score was seen before, measure the distance to its first place."],
    desc: "Find the longest contiguous part of a binary array with equal numbers of 0s and 1s.",
    code: `def findMaxLength(self, nums):
    first = {0: -1}
    score = best = 0
    for i, n in enumerate(nums):
        score += 1 if n else -1
        if score in first:
            best = max(best, i - first[score])
        else:
            first[score] = i
    return best`,
    time: "O(n)", space: "O(n)",
  },
  // ---------- Two pointers ----------
  {
    lc: 88, name: "Merge Sorted Array", topic: "Two pointers", level: "Easy",
    title: "Room at the back of the shelf",
    story: "A shelf holds sorted books on the left and just enough empty space on the right. A second sorted stack must join it, without anything being put on the floor.",
    ask: "If you start at the front, you keep shoving books along. Where should you start?",
    tiles: "1 2 3 _ _ _ | 2 5 6", tail: "1 2 2 3 5 6",
    hint: "The empty space is at the back. Which book belongs there?",
    key: "Fill from the back, placing the largest remaining book each time.",
    steps: ["Point at the last book of each group, and at the last space.", "Put the larger of the two in the space and move back.", "Stop when the second stack is used up. The rest is already in place."],
    desc: "Merge a sorted array into another that has enough empty room at its end, in place.",
    code: `def merge(self, nums1, m, nums2, n):
    i, j = m - 1, n - 1
    for k in range(m + n - 1, -1, -1):
        if j < 0:
            break
        if i >= 0 and nums1[i] > nums2[j]:
            nums1[k] = nums1[i]
            i -= 1
        else:
            nums1[k] = nums2[j]
            j -= 1`,
    time: "O(n + m)", space: "O(1)",
  },
  {
    lc: 844, name: "Backspace String Compare", topic: "Two pointers", level: "Easy",
    title: "Two typists with backspace",
    story: "Two typists each press some keys, and # means backspace. You want to know whether they end up with the same text, without typing it out.",
    ask: "Reading forwards, you can't tell whether a letter will survive. What if you read the other way?",
    tiles: "a b # c | a d # c", tail: "Both type “ac”",
    hint: "Reading from the end, you meet each backspace before the letter it deletes.",
    key: "Walk backwards and skip one letter for every # you've met.",
    steps: ["From the end, count the # signs and skip that many letters.", "This gives the next surviving letter of each text.", "Compare them. They must match all the way and finish together."],
    desc: "Decide whether two strings are equal after typing them, where # is a backspace.",
    code: `def backspaceCompare(self, s, t):
    def survivors(text):
        skip = 0
        for ch in reversed(text):
            if ch == "#":
                skip += 1
            elif skip:
                skip -= 1
            else:
                yield ch
        yield None

    return all(a == b for a, b in zip(survivors(s), survivors(t)))`,
    time: "O(n + m)", space: "O(1)",
  },
  {
    lc: 881, name: "Boats to Save People", topic: "Two pointers", level: "Medium",
    title: "Two to a lifeboat",
    story: "Each lifeboat takes at most two people and has a weight limit. You want to use as few boats as possible.",
    ask: "The heaviest person needs a boat anyway. Who is the best candidate to join them?",
    tiles: "3 2 2 1", tail: "Limit 3: 3 boats",
    hint: "If the lightest can't fit beside them, nobody can.",
    key: "Send the heaviest each time, and take the lightest along if they fit.",
    steps: ["Sort by weight and point at both ends.", "The heaviest always takes a boat.", "If the lightest fits too, move both pointers. Otherwise move only the heavy one."],
    desc: "Find the fewest boats needed when each carries at most two people within a weight limit.",
    code: `def numRescueBoats(self, people, limit):
    people.sort()
    light, heavy, boats = 0, len(people) - 1, 0
    while light <= heavy:
        if people[light] + people[heavy] <= limit:
            light += 1
        heavy -= 1
        boats += 1
    return boats`,
    time: "O(n log n)", space: "O(1) beyond sorting",
  },
  {
    lc: 16, name: "3Sum Closest", topic: "Two pointers", level: "Medium",
    title: "Nearly the right price",
    story: "You must buy exactly three items, and the total should come as close as possible to your voucher. Going a little over or under is fine.",
    ask: "Fix one item. How do you steer the other two towards the target?",
    tiles: "-1 2 1 -4", tail: "Voucher 1: total 2",
    hint: "Sorted prices let you make the total bigger or smaller at will.",
    key: "Fix one, then close in from both ends, remembering the nearest total.",
    steps: ["Sort the prices and fix each in turn.", "With two pointers on the rest, compare the total with the best so far.", "If the total is too small, move the left one up. If it's too big, move the right one down."],
    desc: "Find the sum of three numbers in an array that is closest to a target.",
    code: `def threeSumClosest(self, nums, target):
    nums.sort()
    best = sum(nums[:3])
    for i in range(len(nums) - 2):
        l, r = i + 1, len(nums) - 1
        while l < r:
            total = nums[i] + nums[l] + nums[r]
            if abs(total - target) < abs(best - target):
                best = total
            if total == target:
                return total
            if total < target:
                l += 1
            else:
                r -= 1
    return best`,
    time: "O(n²)", space: "O(1) beyond sorting",
  },
  // ---------- Sliding window ----------
  {
    lc: 713, name: "Subarray Product Less Than K", topic: "Sliding window", level: "Medium",
    title: "The photocopier chain",
    story: "Copiers stand in a row, and each multiplies the number of pages. You want to count the groups of neighbouring machines that keep the pile under k.",
    ask: "When a new machine joins a valid group, how many new groups does it create?",
    tiles: "10 5 2 6", tail: "Under 100: 8 groups",
    hint: "Count only the groups that end at the new machine.",
    key: "A valid window of width w adds w new groups, all ending at its right edge.",
    steps: ["Multiply in the next number.", "While the product is too large, divide out the leftmost.", "Add the width of the window to the count."],
    desc: "Count the contiguous parts of a positive array whose product is less than k.",
    code: `def numSubarrayProductLessThanK(self, nums, k):
    if k <= 1:
        return 0
    l, product, count = 0, 1, 0
    for r, n in enumerate(nums):
        product *= n
        while product >= k:
            product //= nums[l]
            l += 1
        count += r - l + 1
    return count`,
    time: "O(n)", space: "O(1)",
  },
  {
    lc: 904, name: "Fruit Into Baskets", topic: "Sliding window", level: "Medium",
    title: "Only two baskets",
    story: "You walk along a row of fruit trees, picking one from each. You have two baskets, and each can hold only one kind. You must stop at a third kind.",
    ask: "You meet a third kind of fruit. Where should your walk have started instead?",
    tiles: "1 2 3 2 2", tail: "Best walk: 4 trees",
    hint: "Give up trees from the start until one kind is completely gone.",
    key: "Find the longest stretch with at most two different kinds.",
    steps: ["Add the next tree to the counts.", "While there are more than two kinds, take one away from the left.", "Record the widest stretch."],
    desc: "Find the longest contiguous part of an array that has at most two distinct values.",
    code: `def totalFruit(self, fruits):
    count, l, best = {}, 0, 0
    for r, kind in enumerate(fruits):
        count[kind] = count.get(kind, 0) + 1
        while len(count) > 2:
            left = fruits[l]
            count[left] -= 1
            if count[left] == 0:
                del count[left]
            l += 1
        best = max(best, r - l + 1)
    return best`,
    time: "O(n)", space: "O(1)",
  },
  {
    lc: 438, name: "Find All Anagrams in a String", topic: "Sliding window", level: "Medium",
    title: "Every hiding place",
    story: "A short word is hidden in a long text several times, its letters shuffled but always side by side. You want the position of every hiding place.",
    ask: "How do you compare each window with the word without recounting it?",
    tiles: "c b a e b a b a c d", tail: "“abc” starts at letters 1 and 7",
    hint: "Each step changes only two letters of the window.",
    key: "Keep the letter balance of a fixed-width window. When nothing is missing, note the start.",
    steps: ["Count the letters needed and how many are missing.", "Spend each letter that comes in, and give back each one that leaves.", "When none are missing, record where the window starts."],
    desc: "Return the start of every piece of a string that is a rearrangement of another string.",
    code: `from collections import Counter

def findAnagrams(self, s, p):
    need, missing, out = Counter(p), len(p), []
    for i, ch in enumerate(s):
        if need[ch] > 0:
            missing -= 1
        need[ch] -= 1
        start = i - len(p)
        if start >= 0:
            need[s[start]] += 1
            if need[s[start]] > 0:
                missing += 1
        if missing == 0:
            out.append(start + 1)
    return out`,
    time: "O(n)", space: "O(1), 26 letters",
  },
  // ---------- Stacks ----------
  {
    lc: 496, name: "Next Greater Element I", topic: "Stacks", level: "Easy",
    title: "The next taller person",
    story: "People stand in a line, all of different heights. Certain people want to know who is the first taller person standing behind them.",
    ask: "When a tall person joins the line, whose question do they answer?",
    tiles: "1 3 4 2", tail: "1→3, 3→4, 2→nobody",
    hint: "They answer for everyone shorter who is still waiting, starting with the most recent.",
    key: "Unanswered people wait on a stack, tallest at the bottom. A taller arrival answers from the top.",
    steps: ["Walk the full line once, keeping a stack of people still waiting.", "While the newcomer is taller than the top, pop it and note the answer.", "Look up the answers for those who asked, using -1 if there's none."],
    desc: "For each number of a subset, find the first larger number to its right in the full array.",
    code: `def nextGreaterElement(self, nums1, nums2):
    answer, stack = {}, []
    for n in nums2:
        while stack and stack[-1] < n:
            answer[stack.pop()] = n
        stack.append(n)
    return [answer.get(n, -1) for n in nums1]`,
    time: "O(n + m)", space: "O(m)",
  },
  {
    lc: 503, name: "Next Greater Element II", topic: "Stacks", level: "Medium",
    title: "Taller, around the campfire",
    story: "People sit in a circle around a campfire. Each looks clockwise for the first person taller than them, all the way round if needed.",
    ask: "How do you let the last person look past the end without building a real circle?",
    tiles: "1 2 1", tail: "2 -1 2",
    hint: "Going round once more is enough for everybody.",
    key: "Walk the circle twice with the same waiting stack.",
    steps: ["Go through positions 0 to 2n - 1, using the remainder by n.", "Pop everyone who is shorter than the current person and note the answer.", "Only add people to the stack on the first lap."],
    desc: "For each element of a circular array, find the next larger element, or -1.",
    code: `def nextGreaterElements(self, nums):
    n = len(nums)
    out, stack = [-1] * n, []
    for i in range(2 * n):
        value = nums[i % n]
        while stack and nums[stack[-1]] < value:
            out[stack.pop()] = value
        if i < n:
            stack.append(i)
    return out`,
    time: "O(n)", space: "O(n)",
  },
  {
    lc: 901, name: "Online Stock Span", topic: "Stacks", level: "Medium",
    title: "How long has it been this good?",
    story: "Every evening you hear the day's price and must say how many days in a row, ending today, the price was no higher than today's.",
    ask: "A new high arrives. Which old days will you never need to look at again?",
    tiles: "100 80 60 70 60 75 85", tail: "1 1 1 2 1 4 6",
    hint: "A day that today beats can be folded into today's answer.",
    key: "Each price on the stack swallows the smaller days before it, along with their counts.",
    steps: ["Start today's span at 1.", "While the top price is no higher than today's, pop it and add its span.", "Push today's price with the total."],
    desc: "Design a class that returns, for each new price, how many consecutive days up to today had a price no higher.",
    code: `class StockSpanner:
    def __init__(self):
        self.stack = []  # (price, span)

    def next(self, price):
        span = 1
        while self.stack and self.stack[-1][0] <= price:
            span += self.stack.pop()[1]
        self.stack.append((price, span))
        return span`,
    time: "O(1) average per call", space: "O(n)",
  },
  {
    lc: 71, name: "Simplify Path", topic: "Stacks", level: "Medium",
    title: "Directions from a rambler",
    story: "Someone gives directions through a house: “into the kitchen, stay where you are, go back, into the hall…” You only want the shortest way to where they end up.",
    ask: "What does “go back” undo?",
    tiles: "/ home . .. etc", tail: "Ends at /etc",
    hint: "It undoes the last room you entered that you're still in.",
    key: "Rooms go on a stack. “..” takes one off, and “.” does nothing.",
    steps: ["Split the path on slashes.", "Ignore empty parts and “.”, and pop on “..” if there's anything to pop.", "Push everything else, and join it with slashes."],
    desc: "Turn an absolute Unix path into its simplest form.",
    code: `def simplifyPath(self, path):
    stack = []
    for part in path.split("/"):
        if part == "..":
            if stack:
                stack.pop()
        elif part and part != ".":
            stack.append(part)
    return "/" + "/".join(stack)`,
    time: "O(n)", space: "O(n)",
  },
  {
    lc: 402, name: "Remove K Digits", topic: "Stacks", level: "Medium",
    title: "The shrinking price tag",
    story: "You may scratch k digits off a price tag, and the rest close up in the same order. You want the lowest price possible.",
    ask: "Which digit hurts you most: the largest one, or something else?",
    tiles: "1 4 3 2 2 1 9", tail: "Scratch 3: 1219",
    hint: "Early digits matter most. When is a digit worse than the one behind it?",
    key: "Remove a digit whenever a smaller one comes right after it.",
    steps: ["Add digits to a stack one at a time.", "While you still have scratches and the top is bigger than the new digit, remove the top.", "Use any scratches left on the end, then drop leading zeroes."],
    desc: "Remove k digits from a number given as text so that the result is as small as possible.",
    code: `def removeKdigits(self, num, k):
    stack = []
    for digit in num:
        while k and stack and stack[-1] > digit:
            stack.pop()
            k -= 1
        stack.append(digit)
    kept = stack[:len(stack) - k]
    return "".join(kept).lstrip("0") or "0"`,
    time: "O(n)", space: "O(n)",
  },
  {
    lc: 1047, name: "Remove All Adjacent Duplicates In String", topic: "Stacks", level: "Easy",
    title: "Twins who vanish",
    story: "In a line of tiles, two equal neighbours vanish with a pop. The line closes up, which may bring two more twins together.",
    ask: "After a pop, which tiles could become new neighbours?",
    tiles: "a b b a c a", tail: "Left: ca",
    hint: "Only the last tile standing and the next one to arrive.",
    key: "Compare each new tile with the top of a stack. If they match, both disappear.",
    steps: ["Take the tiles one by one.", "If the tile equals the top of the stack, pop it.", "Otherwise push it. The stack is what's left."],
    desc: "Keep removing pairs of equal neighbouring letters until none are left.",
    code: `def removeDuplicates(self, s):
    stack = []
    for ch in s:
        if stack and stack[-1] == ch:
            stack.pop()
        else:
            stack.append(ch)
    return "".join(stack)`,
    time: "O(n)", space: "O(n)",
  },
  // ---------- Linked lists ----------
  {
    lc: 234, name: "Palindrome Linked List", topic: "Linked lists", level: "Easy",
    title: "The one-way mirror",
    story: "A chain of beads can only be followed forwards. You want to know if it reads the same both ways, and you're not allowed to write it down.",
    ask: "How can you walk the second half backwards?",
    tiles: "1 2 2 1", tail: "Reads the same",
    hint: "You may turn part of the chain around.",
    key: "Find the middle, reverse the back half, and compare the halves.",
    steps: ["Use a slow and a fast pointer to reach the middle.", "Reverse the list from there.", "Walk from both ends inwards and compare the values."],
    desc: "Decide whether a linked list reads the same forwards and backwards, using constant space.",
    code: `def isPalindrome(self, head):
    slow = fast = head
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next
    back = None
    while slow:
        slow.next, back, slow = back, slow, slow.next
    while back:
        if head.val != back.val:
            return False
        head, back = head.next, back.next
    return True`,
    time: "O(n)", space: "O(1)",
  },
  {
    lc: 328, name: "Odd Even Linked List", topic: "Linked lists", level: "Medium",
    title: "Odds first, please",
    story: "People hold hands in a line. The teacher wants everyone in an odd place first, then everyone in an even place, each group in its original order.",
    ask: "If you build two lines at once, what must you remember to join them?",
    tiles: "1 2 3 4 5", tail: "1 3 5 2 4",
    hint: "The end of the odd line needs to find the start of the even line.",
    key: "Let each person hold on to the one two places ahead, then join the two lines.",
    steps: ["Remember the first even node.", "Link odd to the next odd and even to the next even, moving along together.", "Attach the even line to the end of the odd one."],
    desc: "Regroup a linked list so that nodes at odd positions come before nodes at even positions.",
    code: `def oddEvenList(self, head):
    if not head:
        return None
    odd, even = head, head.next
    evens = even
    while even and even.next:
        odd.next = even.next
        odd = odd.next
        even.next = odd.next
        even = even.next
    odd.next = evens
    return head`,
    time: "O(n)", space: "O(1)",
  },
  {
    lc: 24, name: "Swap Nodes in Pairs", topic: "Linked lists", level: "Medium",
    title: "Change partners",
    story: "Dancers in a line pair off, and each pair swaps places. Nobody may let the rest of the line drift away while they do it.",
    ask: "Which three links change for each swap, and who must be told about it?",
    tiles: "1 2 3 4", tail: "2 1 4 3",
    hint: "The person before the pair is pointing at the wrong dancer afterwards.",
    key: "Stand just before a pair, relink three hands, and step past them.",
    steps: ["Start with a placeholder before the head.", "Link before → second → first → the rest.", "Move on so that first is now the one before the next pair."],
    desc: "Swap every two neighbouring nodes of a linked list by relinking them.",
    code: `def swapPairs(self, head):
    start = before = ListNode(0, head)
    while before.next and before.next.next:
        first = before.next
        second = first.next
        first.next = second.next
        second.next = first
        before.next = second
        before = first
    return start.next`,
    time: "O(n)", space: "O(1)",
  },
  {
    lc: 92, name: "Reverse Linked List II", topic: "Linked lists", level: "Medium",
    title: "Turn only the middle carriages",
    story: "On a long train, only carriages 2 to 4 need to be put in reverse order. The rest of the train stays as it is.",
    ask: "How can you do it by moving one carriage at a time to the front of the section?",
    tiles: "1 2 3 4 5", tail: "2 to 4: 1 4 3 2 5",
    hint: "The first carriage of the section keeps sliding back until it's last.",
    key: "Stay just before the section, and keep moving the next carriage to its front.",
    steps: ["Walk to the node before the section.", "Take out the node after the section's first one.", "Put it at the front of the section. Repeat right - left times."],
    desc: "Reverse the part of a linked list between two positions, in one pass.",
    code: `def reverseBetween(self, head, left, right):
    start = before = ListNode(0, head)
    for _ in range(left - 1):
        before = before.next
    tail = before.next
    for _ in range(right - left):
        moved = tail.next
        tail.next = moved.next
        moved.next = before.next
        before.next = moved
    return start.next`,
    time: "O(n)", space: "O(1)",
  },
  {
    lc: 25, name: "Reverse Nodes in k-Group", topic: "Linked lists", level: "Hard",
    title: "The marching band turns in blocks",
    story: "A marching band turns around in blocks of k. If the last block is too small, it just keeps marching as it was.",
    ask: "What must you check before you start turning a block?",
    tiles: "1 2 3 4 5", tail: "k = 2: 2 1 4 3 5",
    hint: "Turning a block and then finding it's too short means turning it back.",
    key: "Look k ahead first. If the block is complete, reverse it and join both ends.",
    steps: ["From the node before the block, step k ahead. If you run out, stop.", "Reverse the links inside the block, pointing its first node at what comes after.", "Link the previous part to the new front, and continue from the block's new end."],
    desc: "Reverse a linked list k nodes at a time, leaving a shorter final group unchanged.",
    code: `def reverseKGroup(self, head, k):
    start = before = ListNode(0, head)
    while True:
        end = before
        for _ in range(k):
            end = end.next
            if not end:
                return start.next
        first, after = before.next, end.next
        prev, node = after, first
        while node is not after:
            node.next, prev, node = prev, node, node.next
        before.next = end
        before = first`,
    time: "O(n)", space: "O(1)",
  },
  // ---------- Binary search ----------
  {
    lc: 35, name: "Search Insert Position", topic: "Binary search", level: "Easy",
    title: "Where would you stand?",
    story: "A line of people is sorted by height. You arrive late and want to find your place without measuring yourself against everybody.",
    ask: "What are you really looking for if nobody has your exact height?",
    tiles: "1 3 5 6", tail: "5 is third, 2 would be second",
    hint: "Your place is right in front of the first person who isn't shorter.",
    key: "Find the first value that is at least the target.",
    steps: ["Search between 0 and n, as you may belong at the very end.", "If the middle is smaller, your place is after it.", "Otherwise it's here or earlier. The range closes on the answer."],
    desc: "Return the position of a target in a sorted array, or where it would be inserted.",
    code: `def searchInsert(self, nums, target):
    lo, hi = 0, len(nums)
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid
    return lo`,
    time: "O(log n)", space: "O(1)",
  },
  {
    lc: 69, name: "Sqrt(x)", topic: "Binary search", level: "Easy",
    title: "The largest square rug",
    story: "You have x square tiles and want to lay the largest full square you can. You've forgotten how to take square roots.",
    ask: "You guess a side length. How do you know whether to go up or down?",
    tiles: "8", tail: "Side 2, four tiles over",
    hint: "Side times side is either affordable or it isn't.",
    key: "Sides go from affordable to too big exactly once. Search for that border.",
    steps: ["The side is between 0 and x.", "If mid × mid fits, remember it and try larger.", "If not, try smaller."],
    desc: "Return the square root of a non-negative integer, rounded down, without a built-in root function.",
    code: `def mySqrt(self, x):
    lo, hi = 0, x
    while lo < hi:
        mid = (lo + hi + 1) // 2
        if mid * mid <= x:
            lo = mid
        else:
            hi = mid - 1
    return lo`,
    time: "O(log x)", space: "O(1)",
  },
  {
    lc: 981, name: "Time Based Key-Value Store", topic: "Binary search", level: "Medium",
    title: "What did the sign say at noon?",
    story: "A shop sign changes now and then, and you log each new message with its time. People ask what it said at some moment in the past.",
    ask: "The log has no entry at exactly noon. Which entry answers the question?",
    tiles: "9:00 11:30 14:00", tail: "At noon: the 11:30 sign",
    hint: "Times are only ever added in rising order, so the log sorts itself.",
    key: "Binary search for the last entry at or before the time asked.",
    steps: ["For each key, keep a list of times and a matching list of values.", "Find how many times are at or before the one asked.", "Return the value just before that point, or an empty string."],
    desc: "Design a store that keeps several timestamped values per key and returns the latest one at or before a given time.",
    code: `from bisect import bisect_right
from collections import defaultdict

class TimeMap:
    def __init__(self):
        self.times = defaultdict(list)
        self.values = defaultdict(list)

    def set(self, key, value, timestamp):
        self.times[key].append(timestamp)
        self.values[key].append(value)

    def get(self, key, timestamp):
        i = bisect_right(self.times[key], timestamp)
        return self.values[key][i - 1] if i else ""`,
    time: "O(1) set, O(log n) get", space: "O(n)",
  },
  {
    lc: 410, name: "Split Array Largest Sum", topic: "Binary search", level: "Hard",
    title: "Sharing out the chapters",
    story: "A book's chapters must be split in order between k readers. You want the reader with the most pages to have as few as possible.",
    ask: "Suppose you promise that nobody reads more than 20 pages. How do you check that promise?",
    tiles: "7 2 5 10 8", tail: "2 readers: 18",
    hint: "Give each reader as much as the promise allows and count the readers.",
    key: "Guess the limit. A greedy pass tells you if it works, and guesses can be halved.",
    steps: ["The limit is between the longest chapter and the whole book.", "Hand out chapters, starting a new reader when the limit would break.", "If k readers are enough, try a lower limit. Otherwise raise it."],
    desc: "Split an array into k contiguous parts so that the largest part sum is as small as possible.",
    code: `def splitArray(self, nums, k):
    lo, hi = max(nums), sum(nums)
    while lo < hi:
        mid = (lo + hi) // 2
        parts, load = 1, 0
        for n in nums:
            if load + n > mid:
                parts, load = parts + 1, 0
            load += n
        if parts <= k:
            hi = mid
        else:
            lo = mid + 1
    return lo`,
    time: "O(n log s), s = total sum", space: "O(1)",
  },
  // ---------- Trees ----------
  {
    lc: 617, name: "Merge Two Binary Trees", topic: "Trees", level: "Easy",
    title: "Two tracings on one window",
    story: "You hold two drawings of trees against a window, one on top of the other. Where branches overlap, their numbers add up. Elsewhere you see just the one.",
    ask: "What do you do where only one drawing has a branch?",
    tiles: "1 3 2 | 2 1 3", tail: "3 4 5",
    hint: "Everything below that point comes from one drawing only.",
    key: "Add where both exist. Where one is missing, take the other branch whole.",
    steps: ["If either node is missing, return the other.", "Add the second value to the first.", "Merge the left sides and the right sides the same way."],
    desc: "Overlay two binary trees, adding the values where nodes overlap.",
    code: `def mergeTrees(self, root1, root2):
    if not root1 or not root2:
        return root1 or root2
    root1.val += root2.val
    root1.left = self.mergeTrees(root1.left, root2.left)
    root1.right = self.mergeTrees(root1.right, root2.right)
    return root1`,
    time: "O(overlapping nodes)", space: "O(h), tree height",
  },
  {
    lc: 108, name: "Convert Sorted Array to Binary Search Tree", topic: "Trees", level: "Easy",
    title: "The fairest knockout",
    story: "Players are lined up by strength. You want a tree with weaker players on the left and stronger on the right, and as few levels as possible.",
    ask: "Who should be at the top, so that neither side gets more than the other?",
    tiles: "-10 -3 0 5 9", tail: "0 on top",
    hint: "Then ask the same question about each half.",
    key: "The middle becomes the root, and each half builds its own tree.",
    steps: ["Pick the middle of the range.", "Build the left child from the smaller half.", "Build the right child from the larger half. An empty range gives nothing."],
    desc: "Turn a sorted array into a height-balanced binary search tree.",
    code: `def sortedArrayToBST(self, nums):
    def build(lo, hi):
        if lo > hi:
            return None
        mid = (lo + hi) // 2
        return TreeNode(nums[mid], build(lo, mid - 1), build(mid + 1, hi))

    return build(0, len(nums) - 1)`,
    time: "O(n)", space: "O(log n) beyond the tree",
  },
  {
    lc: 114, name: "Flatten Binary Tree to Linked List", topic: "Trees", level: "Medium",
    title: "Folding the family tree into a line",
    story: "A family tree must become a single line down the right-hand side: each person, then everyone in their left branch, then everyone in their right.",
    ask: "Who in the left branch is called last, just before the right branch begins?",
    tiles: "1 | 2 5 | 3 4 - 6", tail: "1 2 3 4 5 6",
    hint: "Keep going right inside the left branch.",
    key: "Hang the right branch under the last person of the left branch, then swing the left one over.",
    steps: ["If there is a left branch, find its rightmost node.", "Attach the current right branch there.", "Move the left branch to the right, clear the left, and step down."],
    desc: "Rearrange a binary tree in place into a right-only chain, in preorder.",
    code: `def flatten(self, root):
    node = root
    while node:
        if node.left:
            last = node.left
            while last.right:
                last = last.right
            last.right = node.right
            node.right, node.left = node.left, None
        node = node.right`,
    time: "O(n)", space: "O(1)",
  },
  {
    lc: 437, name: "Path Sum III", topic: "Trees", level: "Medium",
    title: "The climber's running total",
    story: "You climb down a tree with an altimeter, adding each node's value. You want to count the downward stretches that add up to exactly k. They can start and end anywhere.",
    ask: "Keeping a list of earlier totals helps you spot a stretch of k. What must you do to that list when you back out of a branch?",
    tiles: "10 | 5 -3 | 3 2 - 11", tail: "k = 8: 5 + 3 and -3 + 11",
    hint: "Totals from another branch aren't above you.",
    key: "Look up total - k among the totals above you, and remove your own total when you leave.",
    steps: ["Keep a count of the running totals on the current path, starting with one 0.", "At each node, add how often (total - k) appears.", "Record your total, visit the children, then take your total back out."],
    desc: "Count the downward paths in a binary tree whose values add up to a target.",
    code: `def pathSum(self, root, targetSum):
    seen = {0: 1}

    def walk(node, total):
        if not node:
            return 0
        total += node.val
        count = seen.get(total - targetSum, 0)
        seen[total] = seen.get(total, 0) + 1
        count += walk(node.left, total) + walk(node.right, total)
        seen[total] -= 1
        return count

    return walk(root, 0)`,
    time: "O(n)", space: "O(n)",
  },
  {
    lc: 1448, name: "Count Good Nodes in Binary Tree", topic: "Trees", level: "Medium",
    title: "A clear view of the sky",
    story: "People stand on the platforms of a tree. You can see the top only if nobody on the path above you is taller than you. You count those with a view.",
    ask: "What's the only thing you need to know about everyone above you?",
    tiles: "3 | 1 4 | 3 - 1 5", tail: "4 have a view",
    hint: "One tall person blocks as well as ten.",
    key: "Pass the tallest so far down the tree.",
    steps: ["At each node, compare with the tallest above.", "If you're at least as tall, count yourself.", "Pass the larger of the two to your children."],
    desc: "Count the nodes with no larger value on the path from the root to them.",
    code: `def goodNodes(self, root):
    def look(node, tallest):
        if not node:
            return 0
        tallest = max(tallest, node.val)
        return ((node.val == tallest)
                + look(node.left, tallest) + look(node.right, tallest))

    return look(root, root.val)`,
    time: "O(n)", space: "O(h), tree height",
  },
  {
    lc: 103, name: "Binary Tree Zigzag Level Order Traversal", topic: "Trees", level: "Medium",
    title: "The snaking roll call",
    story: "You call the roll one generation at a time. The first row goes left to right, the next right to left, and so on, like a snake.",
    ask: "Do you need to change how you walk, or only how you write it down?",
    tiles: "3 | 9 20 | 15 7", tail: "3 | 20 9 | 15 7",
    hint: "Collect each row the usual way.",
    key: "Go row by row as normal, and reverse every second row on paper.",
    steps: ["Collect the values of the current row.", "If it's an odd-numbered row, counting from 0, reverse the list.", "Gather the children, always left to right, for the next row."],
    desc: "Return a binary tree's values level by level, alternating direction each time.",
    code: `def zigzagLevelOrder(self, root):
    out, row = [], [root] if root else []
    while row:
        values = [node.val for node in row]
        out.append(values[::-1] if len(out) % 2 else values)
        row = [kid for node in row
               for kid in (node.left, node.right) if kid]
    return out`,
    time: "O(n)", space: "O(n)",
  },
  {
    lc: 297, name: "Serialize and Deserialize Binary Tree", topic: "Trees", level: "Hard",
    title: "The tree by telephone",
    story: "You must describe a tree over the phone so that a friend can draw exactly the same one. If you only read out the names, many different trees would fit.",
    ask: "What else do you have to say out loud?",
    tiles: "1 2 # # 3 # #", tail: "# means nobody here",
    hint: "Your friend also needs to know where branches stop.",
    key: "Say the empty places too. Then one reading order is enough.",
    steps: ["Read out each node, then its left side, then its right side, saying # for empty.", "Your friend takes the next word: # means no node.", "Otherwise they draw it and build its left side, then its right, from the following words."],
    desc: "Design functions that turn a binary tree into a string and back again.",
    code: `class Codec:
    def serialize(self, root):
        out = []

        def say(node):
            if not node:
                out.append("#")
                return
            out.append(str(node.val))
            say(node.left)
            say(node.right)

        say(root)
        return " ".join(out)

    def deserialize(self, data):
        words = iter(data.split())

        def draw():
            word = next(words)
            if word == "#":
                return None
            node = TreeNode(int(word))
            node.left = draw()
            node.right = draw()
            return node

        return draw()`,
    time: "O(n)", space: "O(n)",
  },
  // ---------- Graphs ----------
  {
    lc: 733, name: "Flood Fill", topic: "Graphs", level: "Easy",
    title: "The paint bucket",
    story: "You click one spot of a picture with the paint bucket. The colour spreads to touching spots of the same original colour.",
    ask: "What goes wrong if the new colour is the same as the old one?",
    tiles: "1 1 1 | 1 1 0 | 1 0 1", tail: "Click the centre with 2",
    hint: "Usually the new colour shows you where you've already been.",
    key: "Spread to neighbours of the old colour, repainting as you go. Do nothing if the colours match.",
    steps: ["Note the old colour. If it equals the new one, stop.", "Paint the starting spot.", "Visit the four neighbours and paint those that still have the old colour."],
    desc: "Recolour the connected area of equal pixels around a starting pixel.",
    code: `def floodFill(self, image, sr, sc, color):
    old = image[sr][sc]
    if old == color:
        return image
    image[sr][sc] = color
    stack = [(sr, sc)]
    while stack:
        r, c = stack.pop()
        for y, x in ((r+1, c), (r-1, c), (r, c+1), (r, c-1)):
            if 0 <= y < len(image) and 0 <= x < len(image[0]) and image[y][x] == old:
                image[y][x] = color
                stack.append((y, x))
    return image`,
    time: "O(rows · cols)", space: "O(rows · cols)",
  },
  {
    lc: 695, name: "Max Area of Island", topic: "Graphs", level: "Medium",
    title: "The island worth buying",
    story: "You fly over a map of land and sea, square by square. Land touching up, down, left or right is one island. You want the size of the biggest island.",
    ask: "You spot a new piece of land. How do you measure its whole island without counting any square twice?",
    tiles: "1 1 0 1 1 1", tail: "Biggest: 3",
    hint: "Each square you paint is one more square of that island.",
    key: "Flood each island once and count the squares as they're painted.",
    steps: ["Scan for unpainted land.", "Spread out from it, painting and counting each square.", "Keep the largest count."],
    desc: "Find the area of the largest island in a grid of land and water.",
    code: `def maxAreaOfIsland(self, grid):
    rows, cols, best = len(grid), len(grid[0]), 0
    for r in range(rows):
        for c in range(cols):
            if not grid[r][c]:
                continue
            grid[r][c], stack, area = 0, [(r, c)], 0
            while stack:
                y, x = stack.pop()
                area += 1
                for a, b in ((y+1, x), (y-1, x), (y, x+1), (y, x-1)):
                    if 0 <= a < rows and 0 <= b < cols and grid[a][b]:
                        grid[a][b] = 0
                        stack.append((a, b))
            best = max(best, area)
    return best`,
    time: "O(rows · cols)", space: "O(rows · cols)",
  },
  {
    lc: 210, name: "Course Schedule II", topic: "Graphs", level: "Medium",
    title: "Getting dressed in the right order",
    story: "Socks before shoes, shirt before jacket. You want one order that gets you fully dressed without breaking a rule, or to know that it can't be done.",
    ask: "Which item can you always safely put on next?",
    tiles: "0→1 0→2 1→3 2→3", tail: "One order: 0 2 1 3",
    hint: "Anything that isn't waiting for something else.",
    key: "Keep taking whatever has nothing left to wait for, and write it down.",
    steps: ["Count what each course is waiting for.", "Take any course waiting for nothing, add it to the order, and release those that needed it.", "If some are never released, there's a circle: return an empty list."],
    desc: "Return an order in which all courses can be taken given their prerequisites, or an empty list.",
    code: `def findOrder(self, numCourses, prerequisites):
    unlocks = [[] for _ in range(numCourses)]
    waiting = [0] * numCourses
    for course, before in prerequisites:
        unlocks[before].append(course)
        waiting[course] += 1
    ready = [c for c in range(numCourses) if waiting[c] == 0]
    order = []
    while ready:
        done = ready.pop()
        order.append(done)
        for course in unlocks[done]:
            waiting[course] -= 1
            if waiting[course] == 0:
                ready.append(course)
    return order if len(order) == numCourses else []`,
    time: "O(courses + pairs)", space: "O(courses + pairs)",
  },
  {
    lc: 785, name: "Is Graph Bipartite?", topic: "Graphs", level: "Medium",
    title: "Two tables at the wedding",
    story: "Some guests can't stand each other. You have only two tables, and enemies must never share one.",
    ask: "You seat one guest. How much of the rest is then decided for you?",
    tiles: "0-1 1-2 2-3 3-0", tail: "Two tables are enough",
    hint: "Their enemies must go to the other table, and their enemies' enemies come back to yours.",
    key: "Seat one guest and let the rule force the rest. A clash means it's impossible.",
    steps: ["Put any unseated guest at table 1.", "Seat every enemy at the opposite table, and follow their enemies in turn.", "If two enemies are already at the same table, the answer is no."],
    desc: "Decide whether a graph's nodes can be split into two groups with every edge going between them.",
    code: `def isBipartite(self, graph):
    table = {}
    for guest in range(len(graph)):
        if guest in table:
            continue
        table[guest], stack = 0, [guest]
        while stack:
            a = stack.pop()
            for b in graph[a]:
                if b not in table:
                    table[b] = 1 - table[a]
                    stack.append(b)
                elif table[b] == table[a]:
                    return False
    return True`,
    time: "O(nodes + edges)", space: "O(nodes)",
  },
  {
    lc: 1091, name: "Shortest Path in Binary Matrix", topic: "Graphs", level: "Medium",
    title: "The king crosses the ruins",
    story: "A chess king crosses a ruined board from one corner to the opposite one. He can step in all eight directions, but not on broken squares. He wants the shortest walk.",
    ask: "Why does the first arrival have to be the shortest?",
    tiles: "0 0 0 | 1 1 0 | 1 1 0", tail: "4 squares",
    hint: "Imagine a crowd of kings leaving together, one step per second.",
    key: "Spread out in rings, one step at a time. The first ring to touch the goal wins.",
    steps: ["If the first corner is broken, there's no way.", "From each ring, step to all unbroken, unvisited neighbours.", "Count the rings until one contains the far corner."],
    desc: "Find the number of cells on the shortest clear path between opposite corners of a grid, moving in eight directions, or -1.",
    code: `def shortestPathBinaryMatrix(self, grid):
    n = len(grid)
    if grid[0][0]:
        return -1
    grid[0][0], ring, steps = 1, [(0, 0)], 1
    while ring:
        if (n - 1, n - 1) in ring:
            return steps
        nxt = []
        for r, c in ring:
            for y in range(max(r - 1, 0), min(r + 2, n)):
                for x in range(max(c - 1, 0), min(c + 2, n)):
                    if grid[y][x] == 0:
                        grid[y][x] = 1
                        nxt.append((y, x))
        ring, steps = nxt, steps + 1
    return -1`,
    time: "O(n²), every cell once", space: "O(n²)",
  },
  {
    lc: 841, name: "Keys and Rooms", topic: "Graphs", level: "Medium",
    title: "The hotel of locked rooms",
    story: "Room 0 is open. Every room holds some keys to other rooms. You'd like to know if you can get into all of them.",
    ask: "What do you do with a key to a room you've already been in?",
    tiles: "1 | 2 | 3 | -", tail: "Keys in each room: all open",
    hint: "Keep a list of the rooms you've entered.",
    key: "Keep using keys to new rooms until none are left, then count the rooms you've seen.",
    steps: ["Start with room 0 on your list.", "Enter a room and look at its keys.", "Add only the rooms you haven't seen. In the end, compare the count with the total."],
    desc: "Each room holds keys to others and only room 0 is unlocked. Decide whether every room can be visited.",
    code: `def canVisitAllRooms(self, rooms):
    seen, stack = {0}, [0]
    while stack:
        for key in rooms[stack.pop()]:
            if key not in seen:
                seen.add(key)
                stack.append(key)
    return len(seen) == len(rooms)`,
    time: "O(rooms + keys)", space: "O(rooms)",
  },
  {
    lc: 787, name: "Cheapest Flights Within K Stops", topic: "Graphs", level: "Medium",
    title: "Cheap, but not too many changes",
    story: "You want the cheapest trip between two cities, with at most k stops. The cheapest route of all might have far too many changes.",
    ask: "If you know the cheapest prices using at most two flights, how do you get those for three?",
    tiles: "0→1:100 1→2:100 0→2:500", tail: "One stop: 200",
    hint: "Add one flight to last round's prices, and not to this round's.",
    key: "Work in rounds. Each round allows one more flight, built only on the round before.",
    steps: ["Start with price 0 at home and infinity elsewhere.", "For k + 1 rounds, copy the prices and try every flight from the old ones.", "Using the copy stops you from taking two flights in one round."],
    desc: "Find the cheapest price between two cities using at most k stops, or -1.",
    code: `def findCheapestPrice(self, n, flights, src, dst, k):
    price = [float("inf")] * n
    price[src] = 0
    for _ in range(k + 1):
        nxt = price[:]
        for a, b, cost in flights:
            nxt[b] = min(nxt[b], price[a] + cost)
        price = nxt
    return price[dst] if price[dst] < float("inf") else -1`,
    time: "O(k · flights)", space: "O(cities)",
  },
  // ---------- Heaps ----------
  {
    lc: 973, name: "K Closest Points to Origin", topic: "Heaps", level: "Medium",
    title: "The nearest pizzerias",
    story: "A map shows thousands of pizzerias, with your home in the centre. You want the k nearest, in any order. Ranking all of them is a waste.",
    ask: "You pick one at random and split the rest into nearer and farther. What next?",
    tiles: "1,3 -2,2", tail: "Nearest: -2,2",
    hint: "If the nearer group has more than k, you can forget all the others.",
    key: "Split around a random distance, and keep working only on the group that holds the k-th.",
    steps: ["Compare squared distances. No roots are needed.", "Split into nearer, equal and farther than a random pivot.", "Keep groups that fit entirely within k, and carry on in the one that doesn't. A heap of size k takes O(n log k)."],
    desc: "Return the k points nearest to the origin, in any order.",
    code: `import random

def kClosest(self, points, k):
    def dist(p):
        return p[0] * p[0] + p[1] * p[1]

    chosen = []
    while True:
        pivot = dist(random.choice(points))
        near = [p for p in points if dist(p) < pivot]
        same = [p for p in points if dist(p) == pivot]
        if k <= len(near):
            points = near
        elif k <= len(near) + len(same):
            return chosen + near + same[:k - len(near)]
        else:
            chosen += near + same
            k -= len(near) + len(same)
            points = [p for p in points if dist(p) > pivot]`,
    time: "O(n) average", space: "O(n)",
  },
  {
    lc: 1642, name: "Furthest Building You Can Reach", topic: "Heaps", level: "Medium",
    title: "Ladders for the worst climbs",
    story: "You hop across rooftops. Each climb costs bricks for its height, or one ladder for any height. You can't see the climbs that lie ahead.",
    ask: "You used a ladder on a small climb, and now comes a big one. What do you wish you'd done?",
    tiles: "4 2 7 6 9 14 12", tail: "5 bricks, 1 ladder: reach the fifth roof",
    hint: "You can change your mind about the past, as long as the bricks add up.",
    key: "Ladders belong on the largest climbs. Pay bricks for the smallest one whenever ladders run short.",
    steps: ["Give every climb a ladder, keeping them in a min-heap.", "If you've used more ladders than you have, take back the one on the smallest climb and pay bricks.", "When the bricks go below zero, you stop here."],
    desc: "Find how far you can get across buildings using a limited number of bricks and ladders.",
    code: `import heapq

def furthestBuilding(self, heights, bricks, ladders):
    climbs = []
    for i in range(len(heights) - 1):
        up = heights[i + 1] - heights[i]
        if up <= 0:
            continue
        heapq.heappush(climbs, up)
        if len(climbs) > ladders:
            bricks -= heapq.heappop(climbs)
        if bricks < 0:
            return i
    return len(heights) - 1`,
    time: "O(n log ladders)", space: "O(ladders)",
  },
  {
    lc: 502, name: "IPO", topic: "Heaps", level: "Hard",
    title: "The snowball investor",
    story: "Each project needs some starting money and pays a profit. You get the starting money back too. You have time for only k projects, and little cash to begin with.",
    ask: "Among the projects you can afford right now, which one is never a mistake?",
    tiles: "1 2 3 | 0 1 1", tail: "Profits | cash needed. 2 projects from 0: ends at 4",
    hint: "More money never closes a door.",
    key: "Always take the most profitable project you can afford. It opens the most doors.",
    steps: ["Sort the projects by the money they need.", "Move all that you can afford into a max-heap of profits.", "Take the top one, add its profit, and repeat up to k times."],
    desc: "Pick at most k projects, each needing some capital, to end with as much capital as possible.",
    code: `import heapq

def findMaximizedCapital(self, k, w, profits, capital):
    waiting = sorted(zip(capital, profits), reverse=True)
    open_now = []
    for _ in range(k):
        while waiting and waiting[-1][0] <= w:
            heapq.heappush(open_now, -waiting.pop()[1])
        if not open_now:
            break
        w -= heapq.heappop(open_now)
    return w`,
    time: "O(n log n + k log n)", space: "O(n)",
  },
  // ---------- Intervals ----------
  {
    lc: 986, name: "Interval List Intersections", topic: "Intervals", level: "Medium",
    title: "When are we both free?",
    story: "You and a friend each have a tidy list of free slots, in order. You want every stretch of time when you're both free.",
    ask: "After comparing one slot from each list, which of the two can you throw away?",
    tiles: "0-2 5-10 | 1-5 8-12", tail: "1-2 5-5 8-10",
    hint: "The slot that ends first can't overlap with anything later.",
    key: "The overlap runs from the later start to the earlier end. Then drop whichever ends first.",
    steps: ["Take one slot from each list.", "If max(starts) is at most min(ends), that's a shared stretch.", "Move on in the list whose slot ended first."],
    desc: "Return the overlaps between two sorted lists of non-overlapping intervals.",
    code: `def intervalIntersection(self, firstList, secondList):
    i = j = 0
    out = []
    while i < len(firstList) and j < len(secondList):
        a, b = firstList[i], secondList[j]
        start, end = max(a[0], b[0]), min(a[1], b[1])
        if start <= end:
            out.append([start, end])
        if a[1] < b[1]:
            i += 1
        else:
            j += 1
    return out`,
    time: "O(n + m)", space: "O(1) beyond the output",
  },
  {
    lc: 1288, name: "Remove Covered Intervals", topic: "Intervals", level: "Medium",
    title: "Posters under posters",
    story: "Posters of different widths are pasted on a long wall. Some are entirely behind a wider one. You count those that aren't.",
    ask: "In what order do you look, so that one number tells you whether a poster is hidden?",
    tiles: "1-4 3-6 2-8", tail: "2 remain",
    hint: "If two start at the same place, which should come first?",
    key: "Sort by start, with the wider first. A poster is hidden if it doesn't reach past the farthest end so far.",
    steps: ["Sort by start going up, then by end going down.", "Keep the farthest end seen.", "Count a poster only if it ends beyond that, and then update it."],
    desc: "Count the intervals left after removing any that lie entirely inside another.",
    code: `def removeCoveredIntervals(self, intervals):
    count = far = 0
    for start, end in sorted(intervals, key=lambda i: (i[0], -i[1])):
        if end > far:
            count += 1
            far = end
    return count`,
    time: "O(n log n)", space: "O(n)",
  },
  {
    lc: 1094, name: "Car Pooling", topic: "Intervals", level: "Medium",
    title: "The minibus along the coast",
    story: "A minibus drives one way along the coast. Each booking says how many people get on, where, and where they get off. You check whether it's ever too full.",
    ask: "Do you need to know who is on board, or only what changes at each stop?",
    tiles: "2:1-5 3:3-7", tail: "People:from-to. 4 seats: too full",
    hint: "At each stop, some get on and some get off.",
    key: "Note only the changes at each stop, then add them up along the way.",
    steps: ["Add the passengers at the pick-up stop and subtract them at the drop-off.", "Drive through the stops in order, keeping a running total.", "If the total ever goes over the capacity, the answer is no."],
    desc: "Decide whether a vehicle driving in one direction can serve every trip without exceeding its capacity.",
    code: `def carPooling(self, trips, capacity):
    change = [0] * 1001
    for people, start, end in trips:
        change[start] += people
        change[end] -= people
    aboard = 0
    for c in change:
        aboard += c
        if aboard > capacity:
            return False
    return True`,
    time: "O(n + stops)", space: "O(stops)",
  },
  // ---------- Greedy ----------
  {
    lc: 376, name: "Wiggle Subsequence", topic: "Greedy", level: "Medium",
    title: "The roller coaster fan",
    story: "From a list of heights, you keep some in order so that the ride goes up, down, up, down, with no two climbs in a row. You want the longest ride.",
    ask: "During one long climb, which points are worth keeping?",
    tiles: "1 17 5 10 13 15 10 5 16 8", tail: "Longest: 7",
    hint: "The points in the middle of a climb add nothing.",
    key: "Count the turning points. Each peak and valley is one more stop.",
    steps: ["Track the longest ride ending in an up, and the longest ending in a down.", "On a rise, up becomes down + 1.", "On a fall, down becomes up + 1. Equal heights change nothing."],
    desc: "Find the longest subsequence whose differences strictly alternate between positive and negative.",
    code: `def wiggleMaxLength(self, nums):
    up = down = 1
    for i in range(1, len(nums)):
        if nums[i] > nums[i - 1]:
            up = down + 1
        elif nums[i] < nums[i - 1]:
            down = up + 1
    return max(up, down)`,
    time: "O(n)", space: "O(1)",
  },
  {
    lc: 605, name: "Can Place Flowers", topic: "Greedy", level: "Easy",
    title: "Flowers that need space",
    story: "A long flower bed has some plants already. No two may stand side by side. You have n more to plant.",
    ask: "You reach a spot where planting is allowed. Is there ever a reason to wait?",
    tiles: "1 0 0 0 1", tail: "One more fits",
    hint: "Planting as early as possible leaves the most space behind it.",
    key: "Plant at the first chance you get, every time.",
    steps: ["Check each empty spot.", "If both neighbours are empty, or it's at the edge, plant there.", "Count the plants and compare with n."],
    desc: "Decide whether n more flowers can be planted with no two next to each other.",
    code: `def canPlaceFlowers(self, flowerbed, n):
    bed = [0] + flowerbed + [0]
    for i in range(1, len(bed) - 1):
        if bed[i - 1] == bed[i] == bed[i + 1] == 0:
            bed[i] = 1
            n -= 1
    return n <= 0`,
    time: "O(n)", space: "O(n) for the padded copy",
  },
  {
    lc: 678, name: "Valid Parenthesis String", topic: "Greedy", level: "Medium",
    title: "The joker bracket",
    story: "A log of doors opening and closing has smudges. Each smudge could be an opening, a closing or nothing at all. You want to know whether some reading makes sense.",
    ask: "Instead of choosing for each smudge, what range could you keep?",
    tiles: "( * ) )", tail: "Works: * is (",
    hint: "The number of open doors could be anything from a lowest to a highest value.",
    key: "Track the fewest and the most doors that could be open.",
    steps: ["“(” raises both, and “)” lowers both. A smudge lowers the lowest and raises the highest.", "If the highest drops below zero, no reading works.", "Never let the lowest go below zero. At the end it must be zero."],
    desc: "Decide whether a string of brackets is valid when each * may stand for (, ) or nothing.",
    code: `def checkValidString(self, s):
    low = high = 0
    for ch in s:
        low += 1 if ch == "(" else -1
        high += -1 if ch == ")" else 1
        if high < 0:
            return False
        low = max(low, 0)
    return low == 0`,
    time: "O(n)", space: "O(1)",
  },
  {
    lc: 1029, name: "Two City Scheduling", topic: "Greedy", level: "Medium",
    title: "Half to Rome, half to Oslo",
    story: "Half your team must fly to Rome and half to Oslo. Everyone has a different price for each. You want the lowest total.",
    ask: "Send everyone to Oslo first. Who do you then move to Rome?",
    tiles: "10/20 30/200 400/50 30/20", tail: "Rome/Oslo prices. Lowest: 110",
    hint: "What matters is how much each person saves by switching.",
    key: "Sort by the difference in price, not by the price.",
    steps: ["For each person, take cost A minus cost B.", "Sort by that difference.", "The first half goes to A and the rest to B."],
    desc: "Send exactly half of 2n people to each of two cities at the lowest total cost.",
    code: `def twoCitySchedCost(self, costs):
    costs.sort(key=lambda c: c[0] - c[1])
    half = len(costs) // 2
    return sum(c[0] for c in costs[:half]) + sum(c[1] for c in costs[half:])`,
    time: "O(n log n)", space: "O(n)",
  },
  // ---------- Backtracking ----------
  {
    lc: 90, name: "Subsets II", topic: "Backtracking", level: "Medium",
    title: "Sandwiches with two slices of cheese",
    story: "You're listing every sandwich you could make from your fillings, but two of them are identical slices of cheese. A sandwich with the first slice is the same as one with the second.",
    ask: "When the second slice arrives, which of your sandwiches should get it?",
    tiles: "1 2 2", tail: "6 sandwiches",
    hint: "Those without cheese already got their chance with the first slice.",
    key: "A repeated item only joins the groups that the last copy just created.",
    steps: ["Sort, so that copies are next to each other.", "A new value extends every group so far.", "A repeat extends only the groups added in the previous step."],
    desc: "Return every distinct subset of an array that may contain duplicates.",
    code: `def subsetsWithDup(self, nums):
    nums.sort()
    out, added = [[]], []
    for i, n in enumerate(nums):
        base = added if i and n == nums[i - 1] else out
        added = [group + [n] for group in base]
        out = out + added
    return out`,
    time: "O(n · 2ⁿ)", space: "O(1) beyond the output",
  },
  {
    lc: 40, name: "Combination Sum II", topic: "Backtracking", level: "Medium",
    title: "One wallet, exact change",
    story: "You must pay an exact amount using coins from your wallet, each at most once. You have several identical coins and want every different handful, listed once.",
    ask: "At one point in your choice, why should you never try two equal coins one after the other?",
    tiles: "10 1 2 7 6 1 5", tail: "Pay 8: 4 ways",
    hint: "Starting with the second 1 instead of the first gives nothing new.",
    key: "Each coin once, and at any one step try each value only once.",
    steps: ["Sort the coins.", "At each step, skip a coin equal to the one just tried at this step.", "Take a coin, continue from the next, and put it back afterwards."],
    desc: "Find all unique combinations that add up to a target, using each array element at most once.",
    code: `def combinationSum2(self, candidates, target):
    candidates.sort()
    out, hand = [], []

    def pay(start, left):
        if left == 0:
            out.append(hand[:])
            return
        for i in range(start, len(candidates)):
            if candidates[i] > left:
                break
            if i > start and candidates[i] == candidates[i - 1]:
                continue
            hand.append(candidates[i])
            pay(i + 1, left - candidates[i])
            hand.pop()

    pay(0, target)
    return out`,
    time: "O(n · 2ⁿ)", space: "O(n) beyond the output",
  },
  {
    lc: 77, name: "Combinations", topic: "Backtracking", level: "Medium",
    title: "Picking the team",
    story: "From n numbered players you must list every possible team of k. The order in which you pick them doesn't matter.",
    ask: "How do you make sure that team 1-2 never comes back as 2-1?",
    tiles: "1 2 3 4", tail: "Teams of 2: 6",
    hint: "Decide that players always join in rising order.",
    key: "Only pick players numbered higher than the last one.",
    steps: ["Choose the next player from those after the last pick.", "Stop early if too few players remain to fill the team.", "When you have k, save the team, then undo and try the next player."],
    desc: "Return every combination of k numbers from 1 to n.",
    code: `def combine(self, n, k):
    out, team = [], []

    def pick(start):
        need = k - len(team)
        if need == 0:
            out.append(team[:])
            return
        for player in range(start, n - need + 2):
            team.append(player)
            pick(player + 1)
            team.pop()

    pick(1)
    return out`,
    time: "O(k · C(n, k)), the output size", space: "O(k) beyond the output",
  },
  {
    lc: 131, name: "Palindrome Partitioning", topic: "Backtracking", level: "Medium",
    title: "Cutting the mirror ribbon",
    story: "You cut a ribbon of letters so that every single piece reads the same both ways. You want all the ways to cut it.",
    ask: "Where can the first cut go, and what's left once you've made it?",
    tiles: "a a b", tail: "a|a|b and aa|b",
    hint: "After the first piece, you have the same puzzle with a shorter ribbon.",
    key: "Try every mirror-like first piece, then cut the rest in the same way.",
    steps: ["From the current start, try each end.", "If that piece reads the same both ways, keep it and continue after it.", "When the ribbon is used up, save the cuts. Then undo and try a longer piece."],
    desc: "Return every way to split a string so that each part is a palindrome.",
    code: `def partition(self, s):
    out, pieces = [], []

    def cut(start):
        if start == len(s):
            out.append(pieces[:])
            return
        for end in range(start + 1, len(s) + 1):
            piece = s[start:end]
            if piece == piece[::-1]:
                pieces.append(piece)
                cut(end)
                pieces.pop()

    cut(0)
    return out`,
    time: "O(n · 2ⁿ)", space: "O(n) beyond the output",
  },
  {
    lc: 37, name: "Sudoku Solver", topic: "Backtracking", level: "Hard",
    title: "The sudoku in pencil",
    story: "You solve a sudoku by brute patience: pencil in a digit, carry on, and rub it out when you get stuck. You'd like to get stuck as rarely as possible.",
    ask: "Which empty square should you fill first?",
    tiles: "5 3 . . 7 . . . .", tail: "One solution",
    hint: "A square with only one possible digit can't be a wrong guess.",
    key: "Fill the square with the fewest options, and undo when a square has none.",
    steps: ["Keep the used digits of each row, column and box.", "Pick the empty square with the fewest digits left.", "Try each one, go on to the next square, and take it back if that fails."],
    desc: "Fill in a 9 by 9 sudoku that has exactly one solution.",
    code: `def solveSudoku(self, board):
    rows, cols, boxes = ([set() for _ in range(9)] for _ in range(3))
    empty = []
    for r in range(9):
        for c in range(9):
            d = board[r][c]
            if d == ".":
                empty.append((r, c))
            else:
                for group in (rows[r], cols[c], boxes[r // 3 * 3 + c // 3]):
                    group.add(d)

    def options(cell):
        r, c = cell
        return set("123456789") - rows[r] - cols[c] - boxes[r // 3 * 3 + c // 3]

    def fill():
        if not empty:
            return True
        cell = min(empty, key=lambda e: len(options(e)))
        empty.remove(cell)
        r, c = cell
        groups = (rows[r], cols[c], boxes[r // 3 * 3 + c // 3])
        for d in options(cell):
            board[r][c] = d
            for group in groups:
                group.add(d)
            if fill():
                return True
            for group in groups:
                group.remove(d)
        board[r][c] = "."
        empty.append(cell)
        return False

    fill()`,
    time: "Exponential at worst, fast in practice", space: "O(1), always 81 cells",
  },
  // ---------- Dynamic programming ----------
  {
    lc: 1137, name: "N-th Tribonacci Number", topic: "Dynamic programming", level: "Easy",
    title: "Three generations of rabbits",
    story: "In a strange field, each month's number of rabbits is the sum of the last three months. It started with 0, 1 and 1.",
    ask: "How many months do you have to remember?",
    tiles: "0 1 1 2 4 7 13", tail: "Month 4: 4",
    hint: "Older months never matter again.",
    key: "Keep only the last three numbers and roll them forward.",
    steps: ["Start with 0, 1, 1.", "Replace them with the second, the third and the sum of all three.", "After n rounds, the first is the answer."],
    desc: "Return the n-th number of the sequence in which each term is the sum of the previous three.",
    code: `def tribonacci(self, n):
    a, b, c = 0, 1, 1
    for _ in range(n):
        a, b, c = b, c, a + b + c
    return a`,
    time: "O(n)", space: "O(1)",
  },
  {
    lc: 64, name: "Minimum Path Sum", topic: "Dynamic programming", level: "Medium",
    title: "The cheapest toll road",
    story: "A taxi in a grid city drives only south or east, and pays a toll at every crossing. The driver wants the cheapest way from the top left to the bottom right.",
    ask: "The taxi is at some crossing. Which two prices decide the cheapest way it got there?",
    tiles: "1 3 1 | 1 5 1 | 4 2 1", tail: "Cheapest: 7",
    hint: "It came from above or from the left.",
    key: "Cheapest here = this toll + the cheaper of above and left.",
    steps: ["Keep one row of the cheapest prices so far.", "For each crossing, take the smaller of the one above and the one to the left.", "Add the toll. The last entry is the answer."],
    desc: "Find the smallest sum along a path from the top left to the bottom right of a grid, moving right or down.",
    code: `def minPathSum(self, grid):
    row = [0] + [float("inf")] * (len(grid[0]) - 1)
    for tolls in grid:
        row[0] += tolls[0]
        for c in range(1, len(tolls)):
            row[c] = min(row[c], row[c - 1]) + tolls[c]
    return row[-1]`,
    time: "O(rows · cols)", space: "O(cols)",
  },
  {
    lc: 120, name: "Triangle", topic: "Dynamic programming", level: "Medium",
    title: "Down the pinball pyramid",
    story: "A ball falls through a pyramid of pins, going down-left or down-right each time and collecting the number on each pin. You want the smallest total.",
    ask: "Starting at the top, the ending is unclear. What if you begin at the bottom?",
    tiles: "2 | 3 4 | 6 5 7 | 4 1 8 3", tail: "Smallest: 11",
    hint: "On the last row, each pin already knows its best total.",
    key: "Work upwards. Each pin adds the smaller of the two below it.",
    steps: ["Start with a copy of the last row.", "For each row above, add the smaller of the two totals below each pin.", "One number is left at the top."],
    desc: "Find the smallest path sum from the top to the bottom of a triangle, moving to a neighbouring number below.",
    code: `def minimumTotal(self, triangle):
    best = triangle[-1][:]
    for row in reversed(triangle[:-1]):
        for i, n in enumerate(row):
            best[i] = n + min(best[i], best[i + 1])
    return best[0]`,
    time: "O(n²), every number once", space: "O(n)",
  },
  {
    lc: 221, name: "Maximal Square", topic: "Dynamic programming", level: "Medium",
    title: "The biggest square picnic blanket",
    story: "A field is divided into squares, some of them muddy. You want the largest square blanket that covers only dry ground.",
    ask: "You stand on a dry square, which is the bottom-right corner of a blanket. Which three neighbours limit its size?",
    tiles: "1 1 1 | 1 1 1 | 0 1 1", tail: "Largest area: 4",
    hint: "Ask the ones above, to the left and diagonally behind you how big theirs are.",
    key: "The side here is 1 + the smallest of the three neighbouring sides.",
    steps: ["For each cell, find the largest square that ends there.", "If it's dry, take 1 + min(above, left, diagonal). If it's muddy, 0.", "Square the largest side."],
    desc: "Find the area of the largest square made only of 1s in a binary matrix.",
    code: `def maximalSquare(self, matrix):
    row, best = [0] * (len(matrix[0]) + 1), 0
    for cells in matrix:
        diagonal = 0
        for c, cell in enumerate(cells, 1):
            above = row[c]
            row[c] = 1 + min(above, row[c - 1], diagonal) if cell == "1" else 0
            best = max(best, row[c])
            diagonal = above
    return best * best`,
    time: "O(rows · cols)", space: "O(cols)",
  },
  {
    lc: 309, name: "Best Time to Buy and Sell Stock with Cooldown", topic: "Dynamic programming", level: "Medium",
    title: "The dealer needs a nap",
    story: "A car dealer can trade as often as they like, owning one car at a time. But the day after each sale, they sleep and can't buy.",
    ask: "At the end of any day, what three situations could the dealer be in?",
    tiles: "1 2 3 0 2", tail: "Best profit: 3",
    hint: "Owning a car, just sold one, or free to buy.",
    key: "Follow the best profit for each situation, and let the rules say who can become what.",
    steps: ["Holding: kept the car, or bought today after being free.", "Just sold: was holding, and sold today.", "Free: was free already, or sold yesterday and slept. The answer is the better of sold and free."],
    desc: "Find the largest profit from trading a stock when you must wait one day after selling before you buy again.",
    code: `def maxProfit(self, prices):
    holding, sold, free = float("-inf"), 0, 0
    for price in prices:
        holding, sold, free = (
            max(holding, free - price), holding + price, max(free, sold))
    return max(sold, free)`,
    time: "O(n)", space: "O(1)",
  },
  {
    lc: 494, name: "Target Sum", topic: "Dynamic programming", level: "Medium",
    title: "Plus or minus?",
    story: "You write a plus or a minus in front of every number and want the result to be exactly the target. You need to count the ways.",
    ask: "The numbers fall into a plus pile and a minus pile. How big must the plus pile be?",
    tiles: "1 1 1 1 1", tail: "Target 3: 5 ways",
    hint: "You know both plus + minus and plus - minus.",
    key: "The plus pile must add up to (total + target) / 2. Now just count ways to build that pile.",
    steps: ["If total + target is odd, or the target is out of reach, there are no ways.", "Start with one way to build 0.", "For each number, go from large sums down to small, adding the ways without it."],
    desc: "Count the ways to put + or - before each number so that they add up to a target.",
    code: `def findTargetSumWays(self, nums, target):
    total = sum(nums)
    if abs(target) > total or (total + target) % 2:
        return 0
    goal = (total + target) // 2
    ways = [1] + [0] * goal
    for n in nums:
        for s in range(goal, n - 1, -1):
            ways[s] += ways[s - n]
    return ways[goal]`,
    time: "O(n · sum)", space: "O(sum)",
  },
  {
    lc: 740, name: "Delete and Earn", topic: "Dynamic programming", level: "Medium",
    title: "The jealous numbers",
    story: "You collect number cards and earn their value. But when you take a 4, every 3 and every 5 on the table is thrown away.",
    ask: "Having taken one 4, what should you do with the other 4s? And which values can you no longer choose?",
    tiles: "2 2 3 3 3 4", tail: "Best: 9",
    hint: "Think of the values as houses on a street, 1, 2, 3, 4…",
    key: "Each value is a house worth all its copies, and neighbours can't both be robbed.",
    steps: ["Add up the points for each value.", "Walk the values from low to high.", "At each, take the better of skipping it, or adding it to the best from two values back."],
    desc: "Taking a number earns its value but removes all numbers one above and one below it. Find the most you can earn.",
    code: `def deleteAndEarn(self, nums):
    worth = [0] * (max(nums) + 1)
    for n in nums:
        worth[n] += n
    older = best = 0
    for points in worth:
        older, best = best, max(best, older + points)
    return best`,
    time: "O(n + m), m = largest number", space: "O(m)",
  },
  // ---------- Bits and math ----------
  {
    lc: 190, name: "Reverse Bits", topic: "Bits and math", level: "Easy",
    title: "The necklace turned around",
    story: "A necklace has 32 beads, black or white. You move them one at a time from the end of one string to another, and look at what you've made.",
    ask: "Why does simply moving them one by one reverse the order?",
    tiles: "0 0 1 0 1 1", tail: "Becomes 1 1 0 1 0 0",
    hint: "The first bead you take ends up being pushed the farthest.",
    key: "Take the last bit of one number and push it onto the end of another, 32 times.",
    steps: ["Shift the result left to make room.", "Copy in the last bit of n.", "Shift n right. Always do all 32, so zeroes at the front count too."],
    desc: "Reverse the 32 bits of an unsigned integer.",
    code: `def reverseBits(self, n):
    out = 0
    for _ in range(32):
        out = (out << 1) | (n & 1)
        n >>= 1
    return out`,
    time: "O(1), always 32 steps", space: "O(1)",
  },
  {
    lc: 137, name: "Single Number II", topic: "Bits and math", level: "Medium",
    title: "The loner among triplets",
    story: "In a drawer of numbered socks, every number appears three times, except one that appears once. You have no paper to keep a tally.",
    ask: "You need something that switches on, changes, and is back to “off” on the third sighting. How many states is that?",
    tiles: "2 2 3 2", tail: "Alone: 3",
    hint: "Seen once, seen twice, then forgotten. Two switches can show that.",
    key: "Count each bit in threes using two switches: ones and twos.",
    steps: ["“ones” holds the bits seen once, and “twos” the bits seen twice.", "XOR the number into ones, but not where twos is on.", "Then XOR it into twos, but not where ones is on. At the end, ones is the loner."],
    desc: "Every number appears three times except one. Find it in linear time and constant space.",
    code: `def singleNumber(self, nums):
    ones = twos = 0
    for n in nums:
        ones = (ones ^ n) & ~twos
        twos = (twos ^ n) & ~ones
    return ones`,
    time: "O(n)", space: "O(1)",
  },
  {
    lc: 172, name: "Factorial Trailing Zeroes", topic: "Bits and math", level: "Medium",
    title: "Zeroes at the end of a giant",
    story: "You multiply 1 × 2 × 3 and so on up to n. The result is enormous, and you only want to know how many zeroes it ends with.",
    ask: "What makes a zero, and which of its two ingredients is scarce?",
    tiles: "5 10 15 20 25", tail: "25! ends with 6",
    hint: "10 = 2 × 5, and there are always plenty of 2s. How many 5s are in 25?",
    key: "Count the 5s: every fifth number has one, every 25th has another, and so on.",
    steps: ["Divide n by 5 and add the result.", "Divide that by 5 again for the extra fives of 25, then 125.", "Stop at zero."],
    desc: "Count the zeroes at the end of n factorial.",
    code: `def trailingZeroes(self, n):
    count = 0
    while n:
        n //= 5
        count += n
    return count`,
    time: "O(log n)", space: "O(1)",
  },
  {
    lc: 204, name: "Count Primes", topic: "Bits and math", level: "Medium",
    title: "The sieve on the wall",
    story: "Numbers are written on a wall. You find the first one not crossed out, keep it, and cross out all its multiples. Then you go on to the next.",
    ask: "For 7, why can you begin crossing out at 49?",
    tiles: "2 3 5 7", tail: "4 primes below 10",
    hint: "Who already crossed out 14, 21, 28, 35 and 42?",
    key: "Each prime crosses out its multiples, starting from its square.",
    steps: ["Assume every number from 2 is prime.", "For each prime p up to the square root of n, cross out p², p² + p and so on.", "Count what's left."],
    desc: "Count the prime numbers less than n.",
    code: `def countPrimes(self, n):
    if n < 3:
        return 0
    prime = [False, False] + [True] * (n - 2)
    p = 2
    while p * p < n:
        if prime[p]:
            for multiple in range(p * p, n, p):
                prime[multiple] = False
        p += 1
    return sum(prime)`,
    time: "O(n log log n)", space: "O(n)",
  },
];
