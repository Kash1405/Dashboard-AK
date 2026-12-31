import type { LogicCard } from "./types";

// Stacks, linked lists, binary search, trees.
export const structures: LogicCard[] = [
  // ---------- Stacks ----------
  {
    lc: 155, name: "Min Stack", topic: "Stacks", level: "Medium",
    title: "The pile that knows its lightest",
    story: "You stack parcels one on another and only ever take from the top. At any moment you may be asked for the lightest parcel in the pile, and you must answer at once.",
    ask: "What sticky note do you put on each parcel as it goes on?",
    tiles: "5 3 7 2", tail: "Lightest: 2, then 3",
    hint: "The parcels below a given one never change while it is there.",
    key: "Each parcel carries a note with the lightest weight from itself down.",
    steps: ["On push, store the value and the smaller of it and the previous minimum.", "The minimum is the note on the top parcel.", "On pop, the note leaves with it, and the old minimum is back."],
    desc: "Design a stack that supports push, pop, top and getting the minimum, all in constant time.",
    code: `class MinStack:
    def __init__(self):
        self.pile = []  # (value, lowest so far)

    def push(self, val):
        low = min(val, self.pile[-1][1]) if self.pile else val
        self.pile.append((val, low))

    def pop(self):
        self.pile.pop()

    def top(self):
        return self.pile[-1][0]

    def getMin(self):
        return self.pile[-1][1]`,
    time: "O(1) per call", space: "O(n)",
  },
  {
    lc: 150, name: "Evaluate Reverse Polish Notation", topic: "Stacks", level: "Medium",
    title: "The chef who shouts backwards",
    story: "A chef names the ingredients first and only then what to do with them: “2, 1, add, 3, multiply.” There are never any brackets.",
    ask: "When an action is shouted, which two items does it apply to?",
    tiles: "2 1 + 3 *", tail: "Result: 9",
    hint: "They are the two you put on the counter most recently.",
    key: "Numbers wait on a stack. An operator takes the top two and puts back one.",
    steps: ["Push every number.", "On an operator, pop b, then a, and push a operator b. The order matters.", "One value remains at the end. Division cuts towards zero."],
    desc: "Work out the value of an arithmetic expression written in postfix order.",
    code: `def evalRPN(self, tokens):
    ops = {
        "+": lambda a, b: a + b,
        "-": lambda a, b: a - b,
        "*": lambda a, b: a * b,
        "/": lambda a, b: int(a / b),
    }
    stack = []
    for token in tokens:
        if token in ops:
            b, a = stack.pop(), stack.pop()
            stack.append(ops[token](a, b))
        else:
            stack.append(int(token))
    return stack[0]`,
    time: "O(n)", space: "O(n)",
  },
  {
    lc: 84, name: "Largest Rectangle in Histogram", topic: "Stacks", level: "Hard",
    title: "The biggest billboard",
    story: "Buildings of different heights stand wall to wall. You want to paint the largest rectangular billboard across their fronts. Each building dreams of a billboard at its own full height.",
    ask: "What finally stops a building's billboard from stretching any further right?",
    tiles: "2 1 5 6 2 3", tail: "Largest: 10",
    hint: "The first shorter building on each side is the limit.",
    key: "Keep buildings in rising order. A shorter one arriving settles all the taller ones behind it.",
    steps: ["Keep a stack of start positions and heights, always rising.", "When a shorter building arrives, pop taller ones and measure each up to here.", "The new building inherits the earliest start it popped. A final height of 0 clears the stack."],
    desc: "Given bar heights of width 1, find the area of the largest rectangle that fits in the histogram.",
    code: `def largestRectangleArea(self, heights):
    stack, best = [], 0  # (start, height), rising
    for i, h in enumerate(heights + [0]):
        start = i
        while stack and stack[-1][1] >= h:
            start, tall = stack.pop()
            best = max(best, tall * (i - start))
        stack.append((start, h))
    return best`,
    time: "O(n)", space: "O(n)",
  },
  {
    lc: 853, name: "Car Fleet", topic: "Stacks", level: "Medium",
    title: "No overtaking",
    story: "Cars drive to the same town on a single-lane road. A faster car that catches a slower one gets stuck behind it, and they arrive together. You watch from the town.",
    ask: "In which order should you look at the cars, and what single time do you remember?",
    tiles: "10@2 8@4 0@1 5@1 3@3", tail: "Place@speed. Town at 12: 3 groups",
    hint: "The car nearest the town is never held up by anyone.",
    key: "Go from the closest car back. A car makes a new group only if it would arrive later than the group ahead.",
    steps: ["Sort the cars by position, closest to town first.", "Work out each car's arrival time if the road were empty.", "If that is later than the slowest so far, it leads a new group. Otherwise it joins."],
    desc: "Cars with different positions and speeds drive to one target without passing. Count how many groups arrive.",
    code: `def carFleet(self, target, position, speed):
    fleets = slowest = 0
    for pos, spd in sorted(zip(position, speed), reverse=True):
        arrival = (target - pos) / spd
        if arrival > slowest:
            fleets += 1
            slowest = arrival
    return fleets`,
    time: "O(n log n)", space: "O(n)",
  },
  {
    lc: 735, name: "Asteroid Collision", topic: "Stacks", level: "Medium",
    title: "Rush hour in a narrow corridor",
    story: "People of different sizes walk a narrow corridor, some right and some left, all at the same pace. When two meet head on, the smaller one gives up and leaves. If they're equal, both leave.",
    ask: "When someone comes in walking left, who do they have to get past, and in what order?",
    tiles: "5 10 -5", tail: "Left standing: 5 10",
    hint: "The nearest person walking right is the last one you added.",
    key: "Survivors wait on a stack. A left-walker battles the top until someone wins.",
    steps: ["Right-walkers go straight on the stack.", "A left-walker removes smaller right-walkers from the top.", "It stops if the top is bigger, both vanish if equal, and it stays if nobody is in the way."],
    desc: "Numbers show asteroid size, and their sign shows direction. Return what remains after all the collisions.",
    code: `def asteroidCollision(self, asteroids):
    stack = []
    for a in asteroids:
        alive = True
        while alive and a < 0 and stack and stack[-1] > 0:
            alive = stack[-1] < -a
            if stack[-1] <= -a:
                stack.pop()
        if alive:
            stack.append(a)
    return stack`,
    time: "O(n)", space: "O(n)",
  },
  {
    lc: 232, name: "Implement Queue using Stacks", topic: "Stacks", level: "Easy",
    title: "First in, first out, with two piles",
    story: "A café serves whoever came first, but it can only stack order slips in piles and take from the top. It has two spikes to stack them on.",
    ask: "What happens to the order when you tip one pile onto the other?",
    tiles: "1 2 3", tail: "Serve 1 first",
    hint: "Reversing something twice puts it right.",
    key: "One pile collects, one pile serves. Tip only when the serving pile is empty.",
    steps: ["Put new slips on the collecting pile.", "To serve, take from the serving pile.", "If that is empty, tip the whole collecting pile over. Each slip is tipped only once."],
    desc: "Build a first-in, first-out queue using only two stacks.",
    code: `class MyQueue:
    def __init__(self):
        self.inbox, self.outbox = [], []

    def push(self, x):
        self.inbox.append(x)

    def pop(self):
        self.peek()
        return self.outbox.pop()

    def peek(self):
        if not self.outbox:
            while self.inbox:
                self.outbox.append(self.inbox.pop())
        return self.outbox[-1]

    def empty(self):
        return not self.inbox and not self.outbox`,
    time: "O(1) average per call", space: "O(n)",
  },
  {
    lc: 394, name: "Decode String", topic: "Stacks", level: "Medium",
    title: "The parrot's instructions",
    story: "A parrot gets notes like 3[a2[c]]: say the part in brackets three times, and there may be another instruction inside. It forgets what it was saying whenever a new bracket opens.",
    ask: "What should it write down before going into a bracket?",
    tiles: "3 [ a 2 [ c ] ]", tail: "accaccacc",
    hint: "When the bracket closes, it needs what came before and how many times.",
    key: "On “[”, save where you were. On “]”, go back and attach the repeated part.",
    steps: ["Build the current text and the current number as you read.", "At “[”, push both and start clean.", "At “]”, pop them: the new text is the old text plus the current text repeated."],
    desc: "Expand a string in which k[text] means the text repeated k times, possibly nested.",
    code: `def decodeString(self, s):
    stack, text, num = [], "", 0
    for ch in s:
        if ch.isdigit():
            num = num * 10 + int(ch)
        elif ch == "[":
            stack.append((text, num))
            text, num = "", 0
        elif ch == "]":
            before, times = stack.pop()
            text = before + text * times
        else:
            text += ch
    return text`,
    time: "O(length of the output)", space: "O(length of the output)",
  },
  // ---------- Linked lists ----------
  {
    lc: 21, name: "Merge Two Sorted Lists", topic: "Linked lists", level: "Easy",
    title: "Two queues, one door",
    story: "Two queues, each lined up from shortest to tallest, must become one queue through one door, still in order. You can only see the person at the front of each.",
    ask: "Who goes through next, and what happens when one queue runs out?",
    tiles: "1 2 4 | 1 3 4", tail: "1 1 2 3 4 4",
    hint: "The shortest person overall must be at the front of one of the queues.",
    key: "Let the smaller front person through each time. When one queue is empty, wave the rest in.",
    steps: ["Start with a placeholder so there's always a tail to attach to.", "Attach the smaller of the two front nodes and move that list on.", "When one list ends, attach what remains of the other."],
    desc: "Merge two sorted linked lists into one sorted list by relinking their nodes.",
    code: `def mergeTwoLists(self, list1, list2):
    start = tail = ListNode()
    while list1 and list2:
        if list1.val <= list2.val:
            tail.next, list1 = list1, list1.next
        else:
            tail.next, list2 = list2, list2.next
        tail = tail.next
    tail.next = list1 or list2
    return start.next`,
    time: "O(n + m)", space: "O(1)",
  },
  {
    lc: 19, name: "Remove Nth Node From End of List", topic: "Linked lists", level: "Medium",
    title: "Third from the end of the tunnel",
    story: "You walk through a dark tunnel of unknown length, one way only, and must remove the lamp that is n-th from the far end. You have a friend and a rope.",
    ask: "How long is the rope, and who goes first?",
    tiles: "1 2 3 4 5", tail: "n = 2: remove 4",
    hint: "When your friend walks out of the tunnel, where do you want to be?",
    key: "Keep a fixed gap of n. When the leader reaches the end, the follower is at the right spot.",
    steps: ["Send the leader n nodes ahead.", "Move both together until the leader falls off the end.", "The follower, starting one node before the head, now sits just before the target. Skip over it."],
    desc: "Remove the n-th node from the end of a linked list in one pass.",
    code: `def removeNthFromEnd(self, head, n):
    start = ListNode(0, head)
    lead, follow = head, start
    for _ in range(n):
        lead = lead.next
    while lead:
        lead, follow = lead.next, follow.next
    follow.next = follow.next.next
    return start.next`,
    time: "O(n)", space: "O(1)",
  },
  {
    lc: 143, name: "Reorder List", topic: "Linked lists", level: "Medium",
    title: "First, last, second, second last",
    story: "A teacher wants the class line rearranged: first child, last child, second child, second last, and so on. The children only know who is directly in front of them.",
    ask: "The second half is facing the wrong way. What do you do about it?",
    tiles: "1 2 3 4 5", tail: "1 5 2 4 3",
    hint: "You need three small tricks: find a middle, turn a line around, and zip two lines.",
    key: "Cut the line in half, reverse the back half, and zip the two together.",
    steps: ["Find the middle with a slow and a fast pointer.", "Cut there and reverse the second half.", "Take one node from each half in turn."],
    desc: "Rearrange a linked list so that it alternates between the start and the end, without changing the values.",
    code: `def reorderList(self, head):
    slow = fast = head
    while fast.next and fast.next.next:
        slow, fast = slow.next, fast.next.next
    node, slow.next = slow.next, None
    back = None
    while node:
        node.next, back, node = back, node, node.next
    front = head
    while back:
        front.next, front = back, front.next
        back.next, back = front, back.next`,
    time: "O(n)", space: "O(1)",
  },
  {
    lc: 2, name: "Add Two Numbers", topic: "Linked lists", level: "Medium",
    title: "Sums on a paper strip",
    story: "Two long numbers are written on paper strips with the ones digit first. You tear off one digit from each strip at a time and add them, as you did at school.",
    ask: "What do you carry between tears, and when are you really finished?",
    tiles: "2 4 3 | 5 6 4", tail: "7 0 8, which is 807",
    hint: "99 + 1 has more digits than either number.",
    key: "Add digit by digit with a carry. Keep going while either strip or the carry is left.",
    steps: ["Add the two current digits and the carry. A finished strip counts as 0.", "Write the last digit and carry the rest.", "Don't forget a final carry when both strips are done."],
    desc: "Add two numbers stored as linked lists of digits in reverse order, and return the sum the same way.",
    code: `def addTwoNumbers(self, l1, l2):
    start = tail = ListNode()
    carry = 0
    while l1 or l2 or carry:
        total = carry + (l1.val if l1 else 0) + (l2.val if l2 else 0)
        carry, digit = divmod(total, 10)
        tail.next = ListNode(digit)
        tail = tail.next
        l1 = l1 and l1.next
        l2 = l2 and l2.next
    return start.next`,
    time: "O(n)", space: "O(1) beyond the output",
  },
  {
    lc: 160, name: "Intersection of Two Linked Lists", topic: "Linked lists", level: "Easy",
    title: "Two paths, one river",
    story: "Two hiking trails of different lengths join and run together to the river. Two hikers at the same speed each start on their own trail. They want to meet where the trails join.",
    ask: "What should each hiker do on reaching the river?",
    tiles: "4 1 → 8 4 5", tail: "The other trail, 5 6 1, joins at 8",
    hint: "If both hikers walk both trails, how far has each one gone?",
    key: "When you finish your trail, start the other one. The head start cancels out.",
    steps: ["Walk one pointer down each list.", "When a pointer runs out, put it at the head of the other list.", "They meet at the junction, or both reach the end together if there isn't one."],
    desc: "Find the node where two linked lists join, or null if they never do.",
    code: `def getIntersectionNode(self, headA, headB):
    a, b = headA, headB
    while a is not b:
        a = a.next if a else headB
        b = b.next if b else headA
    return a`,
    time: "O(n + m)", space: "O(1)",
  },
  {
    lc: 876, name: "Middle of the Linked List", topic: "Linked lists", level: "Easy",
    title: "Halfway without counting",
    story: "You want to stop exactly halfway through a train, but nobody knows how many carriages it has. You can walk it only once. You have a friend who walks twice as fast.",
    ask: "When do you stop?",
    tiles: "1 2 3 4 5", tail: "Middle: 3",
    hint: "Where are you when your friend reaches the end?",
    key: "Someone at half the speed has covered half the distance.",
    steps: ["Start both at the head.", "Move one by one step and the other by two.", "When the fast one can't go on, the slow one is in the middle."],
    desc: "Return the middle node of a linked list. If there are two, return the second.",
    code: `def middleNode(self, head):
    slow = fast = head
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next
    return slow`,
    time: "O(n)", space: "O(1)",
  },
  {
    lc: 142, name: "Linked List Cycle II", topic: "Linked lists", level: "Medium",
    title: "Where the roundabout begins",
    story: "A straight road leads into a ring road. A fast and a slow car have just met somewhere on the ring. You want the exact junction where the straight road joins it.",
    ask: "Where do you send a third car from, and at what speed?",
    tiles: "3 2 0 -4", tail: "Loop starts at 2",
    hint: "From the meeting point and from the start, the distance to the junction matches, give or take full laps.",
    key: "A car from the start and one from the meeting point, at equal speed, meet at the junction.",
    steps: ["Run slow and fast until they meet. If fast runs out, there is no loop.", "Put a new pointer at the head.", "Move it and slow one step at a time. They meet at the start of the loop."],
    desc: "Return the node where a linked list's loop begins, or null if there isn't one, using constant space.",
    code: `def detectCycle(self, head):
    slow = fast = head
    while fast and fast.next:
        slow, fast = slow.next, fast.next.next
        if slow is fast:
            while head is not slow:
                head, slow = head.next, slow.next
            return head
    return None`,
    time: "O(n)", space: "O(1)",
  },
  {
    lc: 138, name: "Copy List with Random Pointer", topic: "Linked lists", level: "Medium",
    title: "Cloning the secret society",
    story: "Members stand in line. Each also points at one secret friend anywhere in the line. You must build a full copy, where the clones point at clones and never at the originals.",
    ask: "How does a clone find the clone of its friend, without a directory?",
    tiles: "A B C", tail: "A's friend is C",
    hint: "What if every clone stood right behind its original?",
    key: "Slot each clone in after its original. Then a friend's clone is always one step past the friend.",
    steps: ["Weave the copies in: A, A', B, B' and so on.", "Set each copy's random to original.random.next.", "Unpick the two lists, restoring the original."],
    desc: "Make a deep copy of a linked list whose nodes also have a pointer to any node or to null.",
    code: `def copyRandomList(self, head):
    node = head
    while node:
        node.next = Node(node.val, node.next)
        node = node.next.next
    node = head
    while node:
        if node.random:
            node.next.random = node.random.next
        node = node.next.next
    copy = head.next if head else None
    node = head
    while node:
        twin = node.next
        node.next = twin.next
        twin.next = twin.next.next if twin.next else None
        node = node.next
    return copy`,
    time: "O(n)", space: "O(1) beyond the copy",
  },
  // ---------- Binary search ----------
  {
    lc: 704, name: "Binary Search", topic: "Binary search", level: "Easy",
    title: "Guess the page",
    story: "A friend picks a word in a thick dictionary, and for each page you open, only says “earlier” or “later”.",
    ask: "Which page do you open first, and how much of the book does each answer save you?",
    tiles: "-1 0 3 5 9 12", tail: "Find 9: fifth in line",
    hint: "You want both answers to be equally useful.",
    key: "Open the middle. Every answer throws away half of what's left.",
    steps: ["Keep the range where the answer could be.", "Check the middle.", "Keep only the half that can still hold it, until you hit it or the range is empty."],
    desc: "Find the position of a target in a sorted array, or -1, in O(log n).",
    code: `def search(self, nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1`,
    time: "O(log n)", space: "O(1)",
  },
  {
    lc: 33, name: "Search in Rotated Sorted Array", topic: "Binary search", level: "Medium",
    title: "The bookshelf that was cut",
    story: "A sorted shelf of books was cut like a deck of cards, and the back part was put in front. You still want to find a book by looking at only a few.",
    ask: "You look at the middle. What is always true about at least one of the two halves?",
    tiles: "4 5 6 7 0 1 2", tail: "Find 0: fifth in line",
    hint: "There is only one cut, and it can't be in both halves.",
    key: "One half is always in order. Check whether your book belongs in that half.",
    steps: ["Compare the left end with the middle to see which half is in order.", "If the target lies within that half's range, go there.", "Otherwise go to the other half."],
    desc: "A sorted array of distinct numbers was rotated at an unknown point. Find a target's position, or -1, in O(log n).",
    code: `def search(self, nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if nums[mid] == target:
            return mid
        if nums[lo] <= nums[mid]:  # left half in order
            if nums[lo] <= target < nums[mid]:
                hi = mid - 1
            else:
                lo = mid + 1
        elif nums[mid] < target <= nums[hi]:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1`,
    time: "O(log n)", space: "O(1)",
  },
  {
    lc: 153, name: "Find Minimum in Rotated Sorted Array", topic: "Binary search", level: "Medium",
    title: "The lowest step",
    story: "A staircase goes up, drops suddenly once, and goes up again. You are blindfolded and can only ask how high a given step is. You want the lowest one.",
    ask: "Which step do you compare the middle with to know which side the drop is on?",
    tiles: "3 4 5 1 2", tail: "Lowest: 1",
    hint: "If the middle is higher than the last step, the drop is still ahead.",
    key: "Compare the middle with the right end. Higher means the lowest step is to the right.",
    steps: ["If middle > right end, the minimum lies after the middle.", "Otherwise the middle itself might be it, so keep it in range.", "When the range is one step wide, that's the minimum."],
    desc: "Find the smallest value in a rotated sorted array of distinct numbers in O(log n).",
    code: `def findMin(self, nums):
    lo, hi = 0, len(nums) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] > nums[hi]:
            lo = mid + 1
        else:
            hi = mid
    return nums[lo]`,
    time: "O(log n)", space: "O(1)",
  },
  {
    lc: 74, name: "Search a 2D Matrix", topic: "Binary search", level: "Medium",
    title: "The folded ruler",
    story: "A long sorted ruler was cut into equal pieces and stacked, so each row carries on from where the last one ended. Someone wants to search the rows first and then the columns.",
    ask: "What if you pretend it was never cut?",
    tiles: "1 3 5 7 | 10 11 16 20", tail: "Is 11 there? Yes",
    hint: "From a position on the long ruler, which row and column is it?",
    key: "Treat the grid as one long sorted list. Row and column come from dividing by the width.",
    steps: ["Search positions from 0 to rows × cols - 1.", "Turn a position into a cell: row = position // cols, column = position % cols.", "Do an ordinary binary search."],
    desc: "Search a matrix whose rows are sorted and follow on from each other, in O(log(rows · cols)).",
    code: `def searchMatrix(self, matrix, target):
    cols = len(matrix[0])
    lo, hi = 0, len(matrix) * cols - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        value = matrix[mid // cols][mid % cols]
        if value == target:
            return True
        if value < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return False`,
    time: "O(log(rows · cols))", space: "O(1)",
  },
  {
    lc: 34, name: "Find First and Last Position of Element in Sorted Array", topic: "Binary search", level: "Medium",
    title: "The block of twins",
    story: "In a sorted queue, a group of identical twins stands together. You want the first and the last of them. Once you find one twin, walking to the edges could take all day.",
    ask: "How can one search, used twice, find both edges?",
    tiles: "5 7 7 8 8 10", tail: "The 8s are fourth and fifth",
    hint: "The last 8 stands right before the first person who is at least 9.",
    key: "Search for where the value would start, and where the next value up would start.",
    steps: ["Write a search for the first position with a value of at least x.", "Run it for the target. If it isn't there, return -1, -1.", "Run it for target + 1 and step back one."],
    desc: "Find the first and last positions of a target in a sorted array, in O(log n).",
    code: `def searchRange(self, nums, target):
    def first_at_least(x):
        lo, hi = 0, len(nums)
        while lo < hi:
            mid = (lo + hi) // 2
            if nums[mid] < x:
                lo = mid + 1
            else:
                hi = mid
        return lo

    start = first_at_least(target)
    if start == len(nums) or nums[start] != target:
        return [-1, -1]
    return [start, first_at_least(target + 1) - 1]`,
    time: "O(log n)", space: "O(1)",
  },
  {
    lc: 278, name: "First Bad Version", topic: "Binary search", level: "Easy",
    title: "The day the milk turned",
    story: "A row of milk bottles, one for each day. From some day on, every bottle is sour. Each taste is unpleasant, so you want as few as possible.",
    ask: "You taste a sour one in the middle. What do you now know, and what don't you?",
    tiles: "ok ok ok bad bad", tail: "First bad: 4",
    hint: "A sour bottle might itself be the first one, so don't throw it out of your search.",
    key: "Look for the border. Sour means here or earlier, good means strictly later.",
    steps: ["Taste the middle bottle.", "If it's bad, keep it as the upper limit.", "If it's good, start after it. The range closes in on the first bad one."],
    desc: "Versions after a certain point are all bad. Find the first bad one with as few checks as possible.",
    code: `def firstBadVersion(self, n):
    lo, hi = 1, n
    while lo < hi:
        mid = (lo + hi) // 2
        if isBadVersion(mid):
            hi = mid
        else:
            lo = mid + 1
    return lo`,
    time: "O(log n)", space: "O(1)",
  },
  {
    lc: 162, name: "Find Peak Element", topic: "Binary search", level: "Medium",
    title: "Any hilltop will do",
    story: "You're dropped into thick fog on a hilly path and want to stand on any peak. You can feel only whether the ground beside you goes up. Beyond both ends, the path drops into the sea.",
    ask: "Why does walking uphill always work, even though you can't see?",
    tiles: "1 2 1 3 5 6 4", tail: "A peak: the 6",
    hint: "Uphill ground can't rise forever. It ends at the sea.",
    key: "The uphill side is sure to hold a peak. Jump to the middle of it.",
    steps: ["Compare the middle with its right neighbour.", "If the neighbour is higher, a peak lies to the right.", "Otherwise the middle or something to its left is a peak."],
    desc: "Find the position of any element larger than its neighbours in O(log n). The outside counts as minus infinity.",
    code: `def findPeakElement(self, nums):
    lo, hi = 0, len(nums) - 1
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] < nums[mid + 1]:
            lo = mid + 1
        else:
            hi = mid
    return lo`,
    time: "O(log n)", space: "O(1)",
  },
  {
    lc: 1011, name: "Capacity To Ship Packages Within D Days", topic: "Binary search", level: "Medium",
    title: "The smallest ferry",
    story: "Crates must cross a river in a fixed order, one trip a day, within d days. A bigger ferry costs more, so you want the smallest that makes the deadline.",
    ask: "Given one ferry size, how do you test it? And how do you pick which sizes to test?",
    tiles: "1 2 3 4 5 6 7 8 9 10", tail: "5 days: size 15",
    hint: "If a size works, every larger one does too.",
    key: "Don't build the answer, guess it. Testing a guess is easy, and guesses can be halved.",
    steps: ["The size is at least the heaviest crate and at most the total weight.", "Test a size by loading greedily and counting the days.", "If it fits in d days, try smaller. Otherwise try larger."],
    desc: "Find the least ship capacity that can carry packages, in order, within a given number of days.",
    code: `def shipWithinDays(self, weights, days):
    lo, hi = max(weights), sum(weights)
    while lo < hi:
        mid = (lo + hi) // 2
        used, load = 1, 0
        for w in weights:
            if load + w > mid:
                used, load = used + 1, 0
            load += w
        if used <= days:
            hi = mid
        else:
            lo = mid + 1
    return lo`,
    time: "O(n log s), s = total weight", space: "O(1)",
  },
  {
    lc: 4, name: "Median of Two Sorted Arrays", topic: "Binary search", level: "Hard",
    title: "One cut through two decks",
    story: "Two sorted decks of cards lie side by side. You want one cut through both, so that half of all the cards are on the left and nothing on the left is bigger than anything on the right.",
    ask: "Once you choose where to cut the first deck, how much choice is left in the second?",
    tiles: "1 3 8 | 2 7", tail: "Median: 3",
    hint: "The size of the left half is fixed.",
    key: "One cut decides the other. Binary search the cut in the shorter deck.",
    steps: ["Pick a cut in the shorter deck. The other cut follows from needing half the cards.", "It's right when each deck's left edge is no bigger than the other deck's right edge.", "If the first deck's left edge is too big, cut earlier. If not, cut later. The median sits at the cut."],
    desc: "Find the median of two sorted arrays together in logarithmic time.",
    code: `def findMedianSortedArrays(self, nums1, nums2):
    a, b = sorted((nums1, nums2), key=len)
    total = len(a) + len(b)
    half = (total + 1) // 2
    lo, hi, inf = 0, len(a), float("inf")
    while True:
        i = (lo + hi) // 2
        j = half - i
        a_left = a[i - 1] if i else -inf
        a_right = a[i] if i < len(a) else inf
        b_left = b[j - 1] if j else -inf
        b_right = b[j] if j < len(b) else inf
        if a_left > b_right:
            hi = i - 1
        elif b_left > a_right:
            lo = i + 1
        elif total % 2:
            return float(max(a_left, b_left))
        else:
            return (max(a_left, b_left) + min(a_right, b_right)) / 2`,
    time: "O(log min(n, m))", space: "O(1)",
  },
  // ---------- Trees ----------
  {
    lc: 226, name: "Invert Binary Tree", topic: "Trees", level: "Easy",
    title: "The mobile in the mirror",
    story: "A baby's mobile hangs from the ceiling, each bar holding two smaller ones. You want it to look exactly as it does in a mirror.",
    ask: "If each bar only looks after its own two strings, what should it do?",
    tiles: "4 | 2 7 | 1 3 6 9", tail: "4 | 7 2 | 9 6 3 1",
    hint: "The mirror treats every bar the same way.",
    key: "Swap the two sides at every node.",
    steps: ["An empty spot needs nothing.", "Swap the left and right children.", "Ask each child to do the same below."],
    desc: "Mirror a binary tree and return its root.",
    code: `def invertTree(self, root):
    if root:
        root.left, root.right = self.invertTree(root.right), self.invertTree(root.left)
    return root`,
    time: "O(n)", space: "O(h), tree height",
  },
  {
    lc: 100, name: "Same Tree", topic: "Trees", level: "Easy",
    title: "Spot the difference",
    story: "Two family trees look alike. Two inspectors walk them at the same time, always standing in the same place.",
    ask: "What three things must agree at every place they stand?",
    tiles: "1 2 3 | 1 2 3", tail: "Identical",
    hint: "Don't forget the places where only one inspector finds somebody.",
    key: "Same person here, same tree on the left, same tree on the right.",
    steps: ["If both spots are empty, they agree.", "If only one is empty, or the values differ, they don't.", "Otherwise compare left with left and right with right."],
    desc: "Decide whether two binary trees have the same shape and the same values.",
    code: `def isSameTree(self, p, q):
    if not p or not q:
        return p is q
    return (p.val == q.val
            and self.isSameTree(p.left, q.left)
            and self.isSameTree(p.right, q.right))`,
    time: "O(n)", space: "O(h), tree height",
  },
  {
    lc: 101, name: "Symmetric Tree", topic: "Trees", level: "Easy",
    title: "The butterfly test",
    story: "You fold a drawing of a tree down the middle to see if the two sides match, like a butterfly's wings.",
    ask: "When the left inspector goes left, which way must the right inspector go?",
    tiles: "1 | 2 2 | 3 4 4 3", tail: "Symmetric",
    hint: "The outsides touch each other, and so do the insides.",
    key: "Compare two branches as mirror images: outer with outer, inner with inner.",
    steps: ["Start with the root's two children.", "They match if both are empty, or their values are equal.", "Then check left's left with right's right, and left's right with right's left."],
    desc: "Decide whether a binary tree is a mirror image of itself.",
    code: `def isSymmetric(self, root):
    def mirror(a, b):
        if not a or not b:
            return a is b
        return (a.val == b.val
                and mirror(a.left, b.right)
                and mirror(a.right, b.left))

    return mirror(root.left, root.right)`,
    time: "O(n)", space: "O(h), tree height",
  },
  {
    lc: 543, name: "Diameter of Binary Tree", topic: "Trees", level: "Easy",
    title: "The two farthest cousins",
    story: "In a family tree, you want the two relatives with the most steps between them. Their path climbs up to some shared ancestor and comes down again. That ancestor might not be the oldest one.",
    ask: "What does each person tell their parent, and what do they quietly note down?",
    tiles: "1 | 2 3 | 4 5", tail: "Longest path: 3 steps",
    hint: "The longest path that bends at a person is their left depth plus their right depth.",
    key: "Report your depth upwards, and check the path that bends at you on the way.",
    steps: ["Ask both sides for their depth.", "Compare left + right with the best so far.", "Return 1 + the larger depth to the parent."],
    desc: "Find the number of edges on the longest path between any two nodes of a binary tree.",
    code: `def diameterOfBinaryTree(self, root):
    best = 0

    def depth(node):
        nonlocal best
        if not node:
            return 0
        l, r = depth(node.left), depth(node.right)
        best = max(best, l + r)
        return 1 + max(l, r)

    depth(root)
    return best`,
    time: "O(n)", space: "O(h), tree height",
  },
  {
    lc: 110, name: "Balanced Binary Tree", topic: "Trees", level: "Easy",
    title: "The nervous architect",
    story: "An architect accepts a tower only if, at every joint, the two sides differ in height by at most one floor. Measuring every joint from scratch means counting the same floors again and again.",
    ask: "How can one message from below say both “my height” and “something's wrong”?",
    tiles: "3 | 9 20 | - - 15 7", tail: "Balanced",
    hint: "No real height is ever negative.",
    key: "Measure from the bottom up, and send -1 as an alarm.",
    steps: ["Get the height of both sides.", "If either is -1, or they differ by more than 1, pass up -1.", "Otherwise pass up the real height. The tree is fine if the root isn't -1."],
    desc: "Decide whether the two sides of every node in a binary tree differ in height by at most 1.",
    code: `def isBalanced(self, root):
    def height(node):
        if not node:
            return 0
        l, r = height(node.left), height(node.right)
        if l < 0 or r < 0 or abs(l - r) > 1:
            return -1
        return 1 + max(l, r)

    return height(root) >= 0`,
    time: "O(n)", space: "O(h), tree height",
  },
  {
    lc: 112, name: "Path Sum", topic: "Trees", level: "Easy",
    title: "Spend it all by the exit",
    story: "You enter a branching cave with exactly 22 coins. Every room charges a fee, and you leave through dead ends. You win only if your purse is empty in the last room.",
    ask: "What do you tell a friend you send into the next room?",
    tiles: "5 4 11 2", tail: "Adds up to 22",
    hint: "They don't care what you spent, only what is left.",
    key: "Pass down what remains. At a leaf, check that it's exactly used up.",
    steps: ["Subtract the room's fee from the target.", "In a room with no way on, the remainder must be 0.", "Otherwise either branch may succeed."],
    desc: "Decide whether some path from the root to a leaf adds up to a target.",
    code: `def hasPathSum(self, root, targetSum):
    if not root:
        return False
    left = targetSum - root.val
    if not root.left and not root.right:
        return left == 0
    return self.hasPathSum(root.left, left) or self.hasPathSum(root.right, left)`,
    time: "O(n)", space: "O(h), tree height",
  },
  {
    lc: 102, name: "Binary Tree Level Order Traversal", topic: "Trees", level: "Medium",
    title: "The family photo, row by row",
    story: "For a family photo, each generation stands in its own row, left to right. You call people from a queue, and everyone you call sends their children to the back.",
    ask: "How do you know where one generation ends and the next begins?",
    tiles: "3 | 9 20 | 15 7", tail: "Three rows",
    hint: "Look at how long the queue is before you call anyone.",
    key: "At the start of a round, the queue holds exactly one generation.",
    steps: ["Put the root in the queue.", "Take out everyone who is there now: that's one row.", "Put in their children and repeat."],
    desc: "Return a binary tree's values level by level, each from left to right.",
    code: `def levelOrder(self, root):
    out, row = [], [root] if root else []
    while row:
        out.append([node.val for node in row])
        row = [kid for node in row
               for kid in (node.left, node.right) if kid]
    return out`,
    time: "O(n)", space: "O(n)",
  },
  {
    lc: 98, name: "Validate Binary Search Tree", topic: "Trees", level: "Medium",
    title: "The rule from grandfather",
    story: "In this family, everyone in the left branch must be younger than you and everyone in the right must be older. One child is fine with their parent but breaks a rule set by their grandfather.",
    ask: "What must you hand down, besides your own age?",
    tiles: "5 | 1 7 | - - 4 8", tail: "4 is right of 5: invalid",
    hint: "Checking parent and child is not enough. Rules pile up on the way down.",
    key: "Every node inherits an allowed range, and narrows it for its children.",
    steps: ["Start with no limits.", "Each value must be strictly inside its range.", "Going left, your value becomes the upper limit. Going right, the lower."],
    desc: "Decide whether a binary tree follows the search tree rule everywhere, not just between parents and children.",
    code: `def isValidBST(self, root):
    def ok(node, low, high):
        if not node:
            return True
        return (low < node.val < high
                and ok(node.left, low, node.val)
                and ok(node.right, node.val, high))

    return ok(root, float("-inf"), float("inf"))`,
    time: "O(n)", space: "O(h), tree height",
  },
  {
    lc: 235, name: "Lowest Common Ancestor of a Binary Search Tree", topic: "Trees", level: "Medium",
    title: "Where the travellers part",
    story: "Two travellers with numbered tickets walk through a town of forks. Lower numbers go left, higher go right. They walk together for as long as they can.",
    ask: "At which fork do they say goodbye?",
    tiles: "6 | 2 8 | 0 4 7 9", tail: "2 and 8 part at 6",
    hint: "While both tickets are lower, or both higher, they stay together.",
    key: "The answer is the first fork that lies between the two numbers, or equals one of them.",
    steps: ["Start at the root.", "If both values are smaller, go left. If both are larger, go right.", "Otherwise they split here, or one of them has arrived."],
    desc: "Find the lowest node in a binary search tree that has both given nodes below it. A node can be its own ancestor.",
    code: `def lowestCommonAncestor(self, root, p, q):
    while True:
        if p.val < root.val and q.val < root.val:
            root = root.left
        elif p.val > root.val and q.val > root.val:
            root = root.right
        else:
            return root`,
    time: "O(h), tree height", space: "O(1)",
  },
  {
    lc: 236, name: "Lowest Common Ancestor of a Binary Tree", topic: "Trees", level: "Medium",
    title: "The first shared boss",
    story: "Two employees are arguing, and you need the lowest manager above both. Nobody is numbered in any useful order. Each manager can only ask their two reports, “Is either of them in your team?”",
    ask: "What does it mean when both reports say yes?",
    tiles: "3 | 5 1 | 6 2 0 8", tail: "6 and 2 share 5",
    hint: "If only one side says yes, just pass the answer up.",
    key: "The first manager to hear yes from both sides is the one.",
    steps: ["If you're one of the two, or nobody, answer with yourself.", "Ask both sides.", "If both found someone, it's you. Otherwise pass up whichever answer you got."],
    desc: "Find the lowest node in a binary tree that has both given nodes below it. A node can be its own ancestor.",
    code: `def lowestCommonAncestor(self, root, p, q):
    if not root or root is p or root is q:
        return root
    left = self.lowestCommonAncestor(root.left, p, q)
    right = self.lowestCommonAncestor(root.right, p, q)
    if left and right:
        return root
    return left or right`,
    time: "O(n)", space: "O(h), tree height",
  },
  {
    lc: 199, name: "Binary Tree Right Side View", topic: "Trees", level: "Medium",
    title: "The view from the east window",
    story: "The family stands in rows by generation. You look at them from the far right, and in each row somebody blocks your view of everyone behind.",
    ask: "Why is it wrong to simply keep following right children?",
    tiles: "1 | 2 3 | - 5 - -", tail: "You see 1 3 5",
    hint: "The right branch may stop early, and then a left cousin comes into view.",
    key: "You see the last person in every row, whichever branch they come from.",
    steps: ["Go through the tree row by row.", "Note the last value in each row.", "Collect the children for the next row."],
    desc: "Return the values visible when a binary tree is viewed from its right side, from top to bottom.",
    code: `def rightSideView(self, root):
    out, row = [], [root] if root else []
    while row:
        out.append(row[-1].val)
        row = [kid for node in row
               for kid in (node.left, node.right) if kid]
    return out`,
    time: "O(n)", space: "O(n)",
  },
  {
    lc: 230, name: "Kth Smallest Element in a BST", topic: "Trees", level: "Medium",
    title: "Counting up from the youngest",
    story: "Everyone in the left branch is younger than you, and everyone in the right is older. You need the k-th youngest in the family without writing down the whole list.",
    ask: "In what order do you visit people so that they come out by age?",
    tiles: "3 | 1 4 | - 2", tail: "2nd youngest: 2",
    hint: "Everyone younger than you must be called before you.",
    key: "Left, then yourself, then right gives sorted order. Stop at the k-th.",
    steps: ["Go as far left as possible, stacking people on the way.", "Take the top person: that's the next youngest. Count down k.", "Then step into their right branch and repeat."],
    desc: "Return the k-th smallest value in a binary search tree.",
    code: `def kthSmallest(self, root, k):
    stack, node = [], root
    while True:
        while node:
            stack.append(node)
            node = node.left
        node = stack.pop()
        k -= 1
        if k == 0:
            return node.val
        node = node.right`,
    time: "O(h + k)", space: "O(h), tree height",
  },
  {
    lc: 105, name: "Construct Binary Tree from Preorder and Inorder Traversal", topic: "Trees", level: "Medium",
    title: "Two witnesses rebuild the tree",
    story: "A family tree burned down, but two witnesses remember it. One always names a person, then everyone in their left branch, then everyone in their right. The other names the left branch first, then the person, then the right.",
    ask: "Which witness tells you the root, and which tells you who goes on which side?",
    tiles: "3 9 20 15 7 | 9 3 15 20 7", tail: "Root is 3",
    hint: "The first name from the first witness splits the second witness's list in two.",
    key: "The first witness names the next root. The second says what lies left and right of it.",
    steps: ["Map each value to its place in the left-to-right list.", "Take the next root from the first list.", "Build the left part of the range, then the right part, in that order."],
    desc: "Rebuild a binary tree of distinct values from its preorder and inorder traversals.",
    code: `def buildTree(self, preorder, inorder):
    place = {v: i for i, v in enumerate(inorder)}
    roots = iter(preorder)

    def build(lo, hi):
        if lo > hi:
            return None
        node = TreeNode(next(roots))
        mid = place[node.val]
        node.left = build(lo, mid - 1)
        node.right = build(mid + 1, hi)
        return node

    return build(0, len(inorder) - 1)`,
    time: "O(n)", space: "O(n)",
  },
  {
    lc: 124, name: "Binary Tree Maximum Path Sum", topic: "Trees", level: "Hard",
    title: "The richest road trip",
    story: "Towns are joined like a tree, and each gives or takes money. You want the most profitable trip, which may start and end anywhere and may even be a single town. A trip can go up through a town and down the other side, but never visits one twice.",
    ask: "Why must a town report something different from what it scores for itself?",
    tiles: "-10 | 9 20 | - - 15 7", tail: "Best trip: 42",
    hint: "A trip that turns around at a town can't also continue up to its parent.",
    key: "Score the bend at yourself, but offer your parent only one straight arm.",
    steps: ["Get the best arm from each side, and treat negative ones as 0.", "Score this town plus both arms against the best trip so far.", "Report this town plus the better arm to the parent."],
    desc: "Find the largest sum of values on any path between nodes of a binary tree.",
    code: `def maxPathSum(self, root):
    best = float("-inf")

    def arm(node):
        nonlocal best
        if not node:
            return 0
        l, r = max(arm(node.left), 0), max(arm(node.right), 0)
        best = max(best, node.val + l + r)
        return node.val + max(l, r)

    arm(root)
    return best`,
    time: "O(n)", space: "O(h), tree height",
  },
  {
    lc: 208, name: "Implement Trie (Prefix Tree)", topic: "Trees", level: "Medium",
    title: "The corridor of letters",
    story: "In a strange library, every room has doors labelled with letters. To store “cat” you go through doors C, A and T, making them if needed. “Car” shares the first two rooms.",
    ask: "You reach the room for “ca”. How do you know whether that is a stored word or just a beginning?",
    tiles: "c a t r", tail: "cat and car share “ca”",
    hint: "Leave something in the room where a word ends.",
    key: "Words that start alike share a path. A flag marks where a real word ends.",
    steps: ["Each room is a map from letter to next room.", "To insert, walk the letters, making rooms, and put a flag in the last.", "A prefix only needs the path to exist. A word also needs the flag."],
    desc: "Design a structure that stores words and can check whether a word, or any word with a given prefix, is present.",
    code: `class Trie:
    def __init__(self):
        self.root = {}

    def insert(self, word):
        room = self.root
        for ch in word:
            room = room.setdefault(ch, {})
        room["end"] = True

    def _walk(self, text):
        room = self.root
        for ch in text:
            room = room.get(ch)
            if room is None:
                return None
        return room

    def search(self, word):
        room = self._walk(word)
        return room is not None and "end" in room

    def startsWith(self, prefix):
        return self._walk(prefix) is not None`,
    time: "O(word length) per call", space: "O(total letters)",
  },
];
