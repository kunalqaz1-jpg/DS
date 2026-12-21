import { SessionStudyNotes } from '../types';

export const DSA_NOTES: Record<string, SessionStudyNotes> = {
  'dsa-01': {
    overview: 'Data Structures organize data in memory; Algorithms define step-by-step operations—picking the right pair turns slow quadratic scripts into instant linear/log pipelines.',
    topicNotes: [
      { topic: 'Why DSA Matters in DS/ML', explanation: 'Efficient lookups, deduplication, sliding aggregates, and graph traversal prevent bottlenecks on millions of rows during ETL and feature engineering.' },
    ],
    keyTakeaways: ['Always pair code solutions with time and auxiliary space complexity.'],
    commonMistake: 'Optimizing micro-syntax before switching from a slow O(n²) data structure to an O(1) hash map/set.',
  },
  'dsa-02': {
    overview: 'Big-O notation describes how runtime and extra memory scale as input size `n` grows, ignoring hardware constants.',
    topicNotes: [
      { topic: 'Common Growth Rates', explanation: 'O(1) constant (dict lookup), O(log n) logarithmic (binary search), O(n) linear (single pass), O(n log n) efficient sort, O(n²) nested loops.' },
      { topic: 'Auxiliary Space', explanation: 'Counts extra memory allocated by your algorithm (arrays, hash maps, recursion call stack) beyond input storage.' },
    ],
    keyTakeaways: ['Rough 1s caps: O(n²) <= 10⁴, O(n log n) <= 10⁵, O(n) <= 10⁶.'],
    commonMistake: 'Forgetting hidden O(n) costs inside loops (`x in list`, `list.pop(0)`, string `+=`).',
  },
  'dsa-03': {
    overview: 'Understanding how Python implements `list`, `dict`, and `set` under the hood makes complexity trade-offs intuitive.',
    topicNotes: [
      { topic: 'Dynamic Arrays & Hash Tables', explanation: 'Lists store contiguous object pointers that over-allocate geometrically when resizing (amortized O(1) append). Dicts and sets use open-addressed hash tables for average O(1) lookup.' },
    ],
    keyTakeaways: ['Only immutable, hashable objects (int, str, tuple of immutables) can be dict keys or set items.'],
    commonMistake: 'Assuming `list.insert(0, x)` is fast—it shifts all remaining pointers right in O(n).',
  },
  'dsa-04': {
    overview: 'Master in-place traversal, slicing, and pointer swaps on Python lists without wasting extra copies.',
    topicNotes: [
      { topic: 'In-Place Mutation vs Copies', explanation: '`a.sort()` / `a.reverse()` mutate in place returning `None`; `sorted(a)` and slices `a[:]` allocate new lists.' },
    ],
    keyTakeaways: ['Use two opposing indices `(l, r)` to reverse or partition in O(1) extra space.'],
    commonMistake: 'Writing `nums = nums.sort()`, which overwrites `nums` with `None`.',
  },
  'dsa-05': {
    overview: 'Recognize repeatable array patterns: running prefixes, frequency counting, and Kadane\'s maximum subarray algorithm.',
    topicNotes: [
      { topic: 'Kadane\'s Algorithm', explanation: 'At each element `x`, either extend the current subarray (`cur + x`) or restart fresh at `x`, tracking the global maximum in O(n) time / O(1) space.' },
    ],
    keyTakeaways: ['Initialize `cur = best = nums[0]` so all-negative arrays still return the largest single element.'],
    commonMistake: 'Initializing `best = 0` and returning `0` wrongly for `[-5, -2, -9]`.',
  },
  'dsa-06': {
    overview: 'Two Pointer eliminates nested loops by advancing two coordinated indices across a sorted sequence or in-place buffer.',
    topicNotes: [
      { topic: 'Opposite-End & Slow/Fast Pointers', explanation: 'Opposite-end closes inward from `0` and `n-1` on sorted data (e.g., Two Sum II, palindrome). Slow/fast compacts duplicates in place or detects cycles.' },
    ],
    keyTakeaways: ['Runs in O(n) time with O(1) auxiliary space.'],
    commonMistake: 'Applying opposite-end pointers to an unsorted array without sorting first.',
  },
  'dsa-07': {
    overview: 'Sliding Window maintains a live aggregate over a contiguous subarray `[l..r]`, updating incrementally in O(1) per shift.',
    topicNotes: [
      { topic: 'Fixed vs Variable Windows', explanation: 'Fixed adds the entering right item and subtracts the exiting left item. Variable expands `r` until violating a constraint, then shrinks `l`.' },
    ],
    keyTakeaways: ['Each index enters and leaves the window at most once -> guaranteed O(n).'],
    commonMistake: 'Recomputing `sum(nums[l:r+1])` from scratch inside the loop (degrades back to O(n*k)).',
  },
  'dsa-08': {
    overview: 'Because Python strings are immutable, repeated concatenation inside loops creates quadratic garbage copies.',
    topicNotes: [
      { topic: 'Immutability & `"".join()`', explanation: 'Collect pieces inside a list buffer and join once at the end in O(n) linear time.' },
    ],
    keyTakeaways: ['Use slicing (`s[::-1]`) sparingly on huge strings since it copies the string.'],
    commonMistake: 'Building long strings inside loops via `res += ch`.',
  },
  'dsa-09': {
    overview: 'Combine two pointers, sets, and `collections.Counter` to solve classic palindrome, anagram, and substring problems cleanly.',
    topicNotes: [
      { topic: 'Palindromes & Anagrams', explanation: 'Check palindromes with opposing pointers skipping non-alphanumerics; check anagrams via `Counter(a) == Counter(b)` in O(n).' },
    ],
    keyTakeaways: ['Always clarify case sensitivity, punctuation, and Unicode handling before coding.'],
    commonMistake: 'Sorting both strings for anagrams (O(n log n)) when a Counter/frequency map solves it in O(n).',
  },
  'dsa-10': {
    overview: 'Hash maps trade O(n) memory to eliminate O(n²) pair searches and group records cleanly in a single pass.',
    topicNotes: [
      { topic: '`dict`, `defaultdict` & `Counter`', explanation: 'Store previously seen values -> index (`Two Sum`), or count frequencies in one pass cleanly without key checks.' },
    ],
    keyTakeaways: ['Always check whether a key exists *before* inserting current item when duplicates cannot pair with themselves.'],
    commonMistake: 'Reusing the same index twice in `Two Sum` (e.g., `target = 6, nums = [3]`).',
  },
  'dsa-11': {
    overview: 'Sets turn repeated membership tests and deduplication into effortless O(1) average operations.',
    topicNotes: [
      { topic: 'Deduplication & Set Algebra', explanation: 'Compare `len(nums) != len(set(nums))` for duplicate checks; compute overlaps via `&`, unions via `|`, differences via `-`.' },
    ],
    keyTakeaways: ['Pre-convert constant lookup lists to `set` outside loops.'],
    commonMistake: 'Preserving insertion order expectation on plain `set`—use `dict.fromkeys(seq)` for order-preserving dedup.',
  },
  'dsa-12': {
    overview: 'Linear search scans unsorted data in O(n); Binary Search halves sorted search spaces in O(log n).',
    topicNotes: [
      { topic: 'Iterative Binary Search', explanation: 'Track `l, r`; inspect `m = (l + r) // 2`. Move `l = m + 1` or `r = m - 1` until `l > r`.' },
    ],
    keyTakeaways: ['Binary search also works on monotonic "answer spaces" (e.g., minimum feasible speed/capacity).'],
    commonMistake: 'Using `l < r` instead of `l <= r` (or failing to update past `m`), causing infinite loops or missed targets.',
  },
  'dsa-13': {
    overview: 'Bubble and Selection sort teach core swap mechanics, loop invariants, and sorting stability despite O(n²) worst-case time.',
    topicNotes: [
      { topic: 'Bubble vs Selection Sort', explanation: 'Bubble swaps adjacent inversions (stable; O(n) best case with early-exit flag). Selection picks minimum each pass (unstable; minimal swaps).' },
    ],
    keyTakeaways: ['Stability preserves original relative order of equal keys.'],
    commonMistake: 'Forgetting the `swapped` flag in Bubble Sort when asked for best-case complexity.',
  },
  'dsa-14': {
    overview: 'Insertion sort shines on tiny/nearly-sorted lists—which is why Python\'s built-in Timsort blends Merge Sort and Insertion Sort.',
    topicNotes: [
      { topic: 'Insertion Sort & Timsort', explanation: 'Timsort runs O(n log n) worst-case, O(n) on already-sorted runs, is stable, and accepts tuple `key=` lambdas like `lambda r: (-r[1], r[0])`.' },
    ],
    keyTakeaways: ['Use built-in `sorted()` / `.sort()` in real Python code and interviews unless asked to implement sorting.'],
    commonMistake: 'Writing custom comparator hacks instead of clean multi-tuple `key=` functions.',
  },
  'dsa-15': {
    overview: 'Stacks enforce Last-In First-Out (LIFO), matching nested structures, undo histories, DFS traversal, and monotonic next-greater queries.',
    topicNotes: [
      { topic: 'LIFO & Valid Parentheses', explanation: 'Use Python `list.append()` and `.pop()` (both O(1) at the end). Push opening brackets and match closing brackets against the top.' },
    ],
    keyTakeaways: ['Return `not stack` at the end so unclosed leftovers fail validation cleanly.'],
    commonMistake: 'Calling `stack.pop()` without first checking `if not stack:` on stray closing brackets.',
  },
  'dsa-16': {
    overview: 'Queues enforce First-In First-Out (FIFO) for BFS level traversal, rate limiters, and task scheduling—always use `collections.deque`.',
    topicNotes: [
      { topic: 'O(1) Ends with `deque`', explanation: '`deque.append()` and `.popleft()` both run in O(1) time, avoiding O(n) shifts of `list.pop(0)`.' },
    ],
    keyTakeaways: ['`deque(maxlen=k)` makes an instant bounded sliding buffer.'],
    commonMistake: 'Implementing BFS queues with plain Python lists and `pop(0)`.',
  },
  'dsa-17': {
    overview: 'Recursion breaks problems into smaller identical subproblems, using the call stack to store pending work.',
    topicNotes: [
      { topic: 'Base Case & Call Stack Space', explanation: 'Every recursive function requires a reachable base case plus progress shrinking the input. Call-stack depth counts toward space complexity.' },
    ],
    keyTakeaways: ['Sketch small recursion trees (`n = 3`) to verify branching and total work.'],
    commonMistake: 'Ignoring O(depth) stack memory when stating space complexity.',
  },
  'dsa-18': {
    overview: 'Practice recursive branching (Fibonacci, subsets) and eliminate redundant recomputation using memoization (`@lru_cache`).',
    topicNotes: [
      { topic: 'Memoization / Top-Down DP', explanation: 'Caching overlapping subproblem answers drops naive Fibonacci from O(2ⁿ) down to O(n).' },
    ],
    keyTakeaways: ['Backtracking follows Choose -> Explore -> Undo (pop).'],
    commonMistake: 'Appending a mutable path list directly to `results` without `.copy()`.',
  },
  'dsa-19': {
    overview: 'Linked lists chain heap-allocated `Node(val, next)` objects, trading O(n) indexing for O(1) head inserts/deletes.',
    topicNotes: [
      { topic: 'Array vs Linked List', explanation: 'Arrays offer O(1) random index access and cache locality. Linked lists allow O(1) pointer splices once you hold the predecessor node.' },
    ],
    keyTakeaways: ['Use a `dummy = ListNode(0, head)` sentinel node to eliminate special head-edge-case bugs.'],
    commonMistake: 'Losing access to the rest of the list by overwriting `node.next` before saving it.',
  },
  'dsa-20': {
    overview: 'Master pointer reversal, deletions, middle-node finding, and Floyd\'s cycle detection cleanly on linked lists.',
    topicNotes: [
      { topic: 'Three-Pointer Reversal & Slow/Fast', explanation: 'Save `nxt = cur.next`, redirect `cur.next = prev`, advance `prev, cur`. Slow/fast pointers find midpoints and detect cycles in O(1) space.' },
    ],
    keyTakeaways: ['Trace 0-node, 1-node, and 2-node inputs by hand before finalizing.'],
    commonMistake: 'Dereferencing `fast.next.next` without checking `while fast and fast.next:`.',
  },
  'dsa-21': {
    overview: 'Hierarchical binary trees model nested decisions, syntax, and sorted BST lookups.',
    topicNotes: [
      { topic: 'Height, Depth & BST Invariant', explanation: 'Height is longest path down to a leaf. BSTs keep all left descendants `< root <` all right descendants—yielding O(log n) lookup *only* when balanced.' },
    ],
    keyTakeaways: ['Degenerate skewed BSTs behave like linked lists (O(n) search).'],
    commonMistake: 'Validating a BST by checking only direct children instead of passing global `(low, high)` bounds.',
  },
  'dsa-22': {
    overview: 'Tree traversals visit nodes systematically in Inorder, Preorder, or Postorder depending on when you process the root.',
    topicNotes: [
      { topic: 'In / Pre / Post Orders', explanation: 'Inorder (L-Root-R) prints a BST sorted; Preorder (Root-L-R) copies/serializes structure; Postorder (L-R-Root) deletes or aggregates bottom-up.' },
    ],
    keyTakeaways: ['Level-order (BFS) traversal uses a `deque` queue instead of recursion.'],
    commonMistake: 'Forgetting `if not node: return` as the base case.',
  },
  'dsa-23': {
    overview: 'Represent sparse real-world graphs compactly using adjacency lists (`defaultdict(list)`) in O(V + E) memory.',
    topicNotes: [
      { topic: 'Adjacency List vs Matrix', explanation: 'Adjacency lists save massive memory on sparse graphs (social networks, roads). Matrices give O(1) edge checks but cost O(V²) space.' },
    ],
    keyTakeaways: ['Clarify directed vs undirected and weighted vs unweighted immediately.'],
    commonMistake: 'Adding only `g[u].append(v)` for an undirected edge and forgetting the reverse `g[v].append(u)`.',
  },
  'dsa-24': {
    overview: 'BFS explores graphs layer-by-layer (guaranteed shortest path in unweighted graphs); DFS dives deep via recursion or stack.',
    topicNotes: [
      { topic: 'BFS vs DFS', explanation: 'BFS uses a `deque` queue for shortest hops. DFS suits connected components, cycle checks, and topological sorting.' },
    ],
    keyTakeaways: ['Both run in O(V + E) time and O(V) space for the `visited` set.'],
    commonMistake: 'Marking nodes `visited` when *popping* instead of when *pushing* onto the BFS queue (causes duplicate enqueues).',
  },
  'dsa-25': {
    overview: 'Prefix sums precompute cumulative totals in O(n) so arbitrary subarray range sums answer in O(1).',
    topicNotes: [
      { topic: 'Leading-Zero Pattern', explanation: 'Start `pref = [0]` so `sum(nums[l:r]) == pref[r] - pref[l]` with zero boundary `if l == 0` checks.' },
    ],
    keyTakeaways: ['Combine prefix sum + hash map to solve "Subarray Sum Equals K" in O(n) even with negative numbers.'],
    commonMistake: 'Off-by-one indexing mistakes between `nums` and `pref`.',
  },
  'dsa-26': {
    overview: 'Greedy algorithms lock in the best local choice at each step—fast and simple when a provable exchange argument holds.',
    topicNotes: [
      { topic: 'Interval Scheduling', explanation: 'Sort meetings by *end time* to maximize non-overlapping events kept.' },
    ],
    keyTakeaways: ['Test a small counterexample early—greedy fails for problems like 0/1 Knapsack or arbitrary coin systems (use DP instead).'],
    commonMistake: 'Sorting intervals by start time or duration instead of end time.',
  },
  'dsa-27': {
    overview: 'Drill pattern recognition across mixed arrays, maps, windows, and stacks using a repeatable 4-step problem workflow.',
    topicNotes: [
      { topic: '4-Step Coding Habit', explanation: '1. Clarify constraints & edge cases -> 2. State brute force -> 3. Optimize with matching pattern -> 4. Dry-run one normal + one edge case.' },
    ],
    keyTakeaways: ['Explain trade-offs clearly aloud while writing clean helper names.'],
    commonMistake: 'Jumping straight into typing code silently without confirming problem constraints.',
  },
  'dsa-28': {
    overview: 'Simulate timed interview rounds and build an automatic edge-case audit before finishing every answer.',
    topicNotes: [
      { topic: 'Edge-Case Checklist', explanation: 'Test: empty input, single element, all duplicates, negative numbers, already-sorted input, and max `n` bounds.' },
    ],
    keyTakeaways: ['Reserve the last 3 minutes to trace lines manually like a debugger.'],
    commonMistake: 'Claiming "done!" immediately after typing the last line without dry-running an example.',
  },
  'dsa-29': {
    overview: 'Apply Python collections, sorting, and clean file persistence inside a working CLI mini-project (Library Management OR Expense Tracker).',
    topicNotes: [
      { topic: 'Choosing Matching Structures', explanation: 'Use dicts keyed by unique ID for O(1) lookups, `defaultdict(float)` for category rollups, and JSON/CSV files for persistence.' },
    ],
    keyTakeaways: ['Separate business logic functions from terminal `input()`/`print()` prompts.'],
    commonMistake: 'Scanning whole lists repeatedly on every command when a dict index gives O(1) lookup.',
  },
  'dsa-30': {
    overview: 'Consolidate high-yield DSA patterns into rapid trigger cues for technical interviews.',
    topicNotes: [
      { topic: 'Pattern Trigger Map', explanation: 'Sorted array -> Binary Search / Two Pointer. Contiguous subarray -> Sliding Window / Prefix Sum. Shortest unweighted path -> BFS. Nested matching -> Stack. Top-K -> Heap.' },
    ],
    keyTakeaways: ['Deep fluency in 10–12 reusable patterns beats memorizing 200 isolated solutions.'],
    commonMistake: 'Grinding new unseen problems endlessly without reviewing missed patterns and edge cases.',
  },
};
