// ─── Types ────────────────────────────────────────────────────────────────────

export type CourseStepKind =
  | "video"
  | "simulation"
  | "notes"
  | "miniQuiz"
  | "coding"
  | "quiz"
  | "finalQuiz"
  | "weakReview";

export type SimulationVariant =
  | "twoPointer"
  | "stackQueue"
  | "recursionTree"
  | "bfsLayers";

export interface VideoLesson {
  id: string;
  title: string;
  channel: string;
  summary: string;
  duration: string;
  youtubeUrl: string;
}

export interface ConceptBlock {
  videos: VideoLesson[];
  simulation: {
    variant: SimulationVariant;
    title: string;
    graphCaption: string;
    steps: string[];
    narrative: string[];
  };
  notes: string[];
  coding: {
    challenge: string;
    testsHint: string;
    starter: string;
  };
  reexplain: string[];
}

// ─── Helper ───────────────────────────────────────────────────────────────────

export function toYouTubeEmbed(url: string): string {
  const match = url.match(/^.*(youtu\.be\/|v\/|watch\?v=)([^#&?]{11})/);
  const id = match?.[2];
  if (!id) return "";
  return `https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1`;
}

// ─── Step Pipelines ───────────────────────────────────────────────────────────

export const PIPELINE_BY_CATEGORY: Record<string, CourseStepKind[]> = {
  Beginner:     ["video", "simulation", "notes", "miniQuiz", "coding", "finalQuiz", "weakReview"],
  Intermediate: ["notes", "coding", "quiz", "weakReview"],
  Advanced:     ["coding", "quiz", "weakReview"],
};

export const STEP_HEADLINE: Record<CourseStepKind, string> = {
  video:      "Video lessons",
  simulation: "Simulation",
  notes:      "Smart notes",
  miniQuiz:   "Mini quiz",
  coding:     "Coding challenge",
  quiz:       "Quiz",
  finalQuiz:  "Final quiz",
  weakReview: "AI recovery",
};

// ─── Concept Blocks ───────────────────────────────────────────────────────────

const CONCEPT_BLOCKS: Record<string, ConceptBlock> = {

  // ── Arrays and Pointers ──────────────────────────────────────────────────
  "Arrays and Pointers": {
    videos: [
      {
        id: "ap-1",
        title: "Introduction to Pointers in C / C++",
        channel: "mycodeschool",
        summary: "How pointer variables store memory addresses, pointer arithmetic, and the deep link between arrays and pointers in C.",
        duration: "~15 min",
        youtubeUrl: "https://www.youtube.com/watch?v=h-HBipu_1P0",
      },
      {
        id: "ap-2",
        title: "Two-Pointer Algorithm — Visual Introduction",
        channel: "Coding Simply",
        summary: "Visual walkthrough of the two-pointer technique that solves sorted-array problems in O(n) instead of O(n²).",
        duration: "~12 min",
        youtubeUrl: "https://www.youtube.com/watch?v=On03HWe2tZM",
      },
      {
        id: "ap-3",
        title: "MIT 6.006 — Algorithmic Thinking & Peak Finding",
        channel: "MIT OpenCourseWare",
        summary: "MIT's opening lecture on algorithm design using 1-D and 2-D peak finding on arrays — establishes O(n) vs O(log n) intuition.",
        duration: "~50 min",
        youtubeUrl: "https://www.youtube.com/watch?v=HtSuA80QTyo",
      },
      {
        id: "ap-4",
        title: "Data Structures for Beginners — Full Course",
        channel: "freeCodeCamp",
        summary: "Complete beginner-friendly survey: arrays, linked lists, stacks, queues, trees, hash maps — with complexity analysis throughout.",
        duration: "~3 hr",
        youtubeUrl: "https://www.youtube.com/watch?v=zg9ih6SVACc",
      },
      {
        id: "ap-5",
        title: "Data Structures Easy to Advanced — Full Course",
        channel: "freeCodeCamp (William Fiset, Google)",
        summary: "Google engineer William Fiset covers arrays, dynamic arrays, and all major structures with clean Java examples and Big-O proof.",
        duration: "~8 hr",
        youtubeUrl: "https://www.youtube.com/watch?v=RBSGKlAvoiM",
      },
      {
        id: "ap-6",
        title: "Data Structures: Trees (Arrays Intro Context)",
        channel: "HackerRank",
        summary: "Gayle Laakmann McDowell's CTCI series opener — explains how contiguous storage in arrays underpins all other structures.",
        duration: "~5 min",
        youtubeUrl: "https://www.youtube.com/watch?v=oSWTXtMglKE",
      },
      {
        id: "ap-7",
        title: "What is an Array? — Beginner Explainer",
        channel: "The Coding Train",
        summary: "Friendly animated explanation of why arrays exist, how indexing works, and why they are the backbone of programming.",
        duration: "~10 min",
        youtubeUrl: "https://www.youtube.com/watch?v=NptnmWvkbTw",
      },
      {
        id: "ap-8",
        title: "Pointers in C / C++ — Full Course",
        channel: "freeCodeCamp (mycodeschool compilation)",
        summary: "Four-hour deep dive into pointers, pointer arithmetic, arrays-as-pointers, double pointers, and dynamic memory — the definitive reference.",
        duration: "~4 hr",
        youtubeUrl: "https://www.youtube.com/watch?v=zuegQmMdy8M",
      },
    ],
    simulation: {
      variant: "twoPointer",
      title: "Two-pointer walk on a sorted array",
      graphCaption: "L and R pointers converge until they find the target sum",
      steps: [
        "Place L at index 0, R at last index",
        "Compute arr[L] + arr[R]",
        "If sum > target → move R left",
        "If sum < target → move L right",
        "Repeat until L meets R or match found",
      ],
      narrative: [
        "Arrays are contiguous in memory — arr[i] is always at base + i × element_size.",
        "Two-pointer collapses an O(n²) brute force to O(n) by working from both ends.",
        "Pointer arithmetic: incrementing an int* advances exactly 4 bytes.",
      ],
    },
    notes: [
      "Arrays store elements in contiguous memory — random access is O(1).",
      "arr[i] is syntactic sugar for *(arr + i) in C/C++.",
      "Two-pointer requires a sorted array and eliminates nested loops.",
      "Pointer arithmetic is type-safe: int* + 1 moves 4 bytes, char* + 1 moves 1 byte.",
      "Sliding-window is a cousin of two-pointer — keeps a variable-size subarray in view.",
      "Dynamic arrays (vectors) double capacity on overflow — amortised O(1) push.",
    ],
    coding: {
      challenge: "Implement pairSum(arr, target) using two pointers",
      testsHint: "pairSum([1,2,4,6,8,9], 10) → [1,9] indices; [] if none. Array is sorted.",
      starter: `function pairSum(arr, target) {
  let left = 0;
  let right = arr.length - 1;
  while (left < right) {
    const sum = arr[left] + arr[right];
    if (sum === target) return [left, right];
    // TODO: move left or right pointer
  }
  return [];
}`,
    },
    reexplain: [
      "An array is a contiguous block — index n is always at base + n × size.",
      "Two-pointer: when sum > target shrink from the right; when sum < target grow from the left.",
      "Draw the array on paper, mark L and R, trace each step manually.",
      "If pointers cross without a match, the pair doesn't exist.",
    ],
  },

  // ── Recursion ────────────────────────────────────────────────────────────
  "Recursion": {
    videos: [
      {
        id: "rec-1",
        title: "Recursion in Programming — Full Course",
        channel: "freeCodeCamp",
        summary: "Complete course covering base cases, call stacks, recursion trees, memoisation, and tail recursion with visual diagrams.",
        duration: "~2 hr",
        youtubeUrl: "https://www.youtube.com/watch?v=IJDJ0kBx2LM",
      },
      {
        id: "rec-2",
        title: "5 Simple Steps for Solving Any Recursive Problem",
        channel: "Reducible",
        summary: "A repeatable five-step framework: identify base case, trust the recursive hypothesis, shrink the problem, combine results.",
        duration: "~18 min",
        youtubeUrl: "https://www.youtube.com/watch?v=ngCos392W4w",
      },
      {
        id: "rec-3",
        title: "Algorithms: Recursion (CTCI Series)",
        channel: "HackerRank",
        summary: "Gayle Laakmann McDowell explains recursion with the factorial and Fibonacci examples — crystal-clear call-stack walkthrough.",
        duration: "~6 min",
        youtubeUrl: "https://www.youtube.com/watch?v=KEEKn7Me-ms",
      },
      {
        id: "rec-4",
        title: "What Is Recursion — In Depth",
        channel: "Web Dev Simplified",
        summary: "Beginner-friendly deep dive explaining why functions call themselves, stack frames, and avoiding infinite loops.",
        duration: "~15 min",
        youtubeUrl: "https://www.youtube.com/watch?v=6oDQaB2one8",
      },
      {
        id: "rec-5",
        title: "Data Structures for Beginners — Full Course",
        channel: "freeCodeCamp",
        summary: "Covers recursion as a section within the broader data-structures course — great for seeing how recursion drives tree traversal.",
        duration: "~3 hr",
        youtubeUrl: "https://www.youtube.com/watch?v=zg9ih6SVACc",
      },
      {
        id: "rec-6",
        title: "Data Structures Easy to Advanced — Full Course",
        channel: "freeCodeCamp (William Fiset, Google)",
        summary: "William Fiset demonstrates recursive implementations of binary search, merge sort, and tree traversal with clean code.",
        duration: "~8 hr",
        youtubeUrl: "https://www.youtube.com/watch?v=RBSGKlAvoiM",
      },
      {
        id: "rec-7",
        title: "MIT 6.006 — Algorithmic Thinking",
        channel: "MIT OpenCourseWare",
        summary: "MIT lecture introducing divide-and-conquer — the recursive strategy behind merge sort, binary search, and peak finding.",
        duration: "~50 min",
        youtubeUrl: "https://www.youtube.com/watch?v=HtSuA80QTyo",
      },
    ],
    simulation: {
      variant: "recursionTree",
      title: "Recursion call-tree for factorial(4)",
      graphCaption: "Each bar is a stack frame — watch depth grow then collapse at the base case",
      steps: [
        "Call factorial(4) → pushes frame",
        "Calls factorial(3) → pushes frame",
        "Calls factorial(2) → pushes frame",
        "Calls factorial(1) → base case returns 1",
        "Results bubble up: 1→2→6→24",
      ],
      narrative: [
        "Every recursive call pushes a new frame on the call stack.",
        "Without a base case the stack grows until a StackOverflow error.",
        "Memoisation stores results — Fibonacci drops from O(2ⁿ) to O(n).",
      ],
    },
    notes: [
      "Every recursive function needs at least one base case to stop the chain.",
      "Call-stack depth equals recursion depth — deep stacks risk overflow.",
      "Memoisation: cache results so each unique argument is computed once.",
      "Tail recursion: the recursive call is the very last operation — some compilers optimise to a loop.",
      "Think: 'What is the smallest version of this problem I can solve directly?'",
      "Divide-and-conquer splits the problem, recurses on each half, then combines.",
    ],
    coding: {
      challenge: "Implement factorial(n) and memoised fibonacci(n)",
      testsHint: "factorial(5) → 120; fibonacci(10) → 55; fibonacci(0) → 0.",
      starter: `function factorial(n) {
  if (n <= 1) return 1;
  // TODO: recursive case
}

const memo = {};
function fibonacci(n) {
  if (n <= 1) return n;
  if (memo[n] !== undefined) return memo[n];
  // TODO: compute, store in memo, return
}`,
    },
    reexplain: [
      "Base case = the exit door; recursive case = the step that moves toward it.",
      "Draw the call tree on paper — spot where repeated sub-problems appear.",
      "Memoisation: before computing, check the cache; after computing, store in the cache.",
      "Trust the recursive hypothesis: assume fibonacci(n-1) already works, build on top.",
    ],
  },

  // ── Stacks and Queues ────────────────────────────────────────────────────
  "Stacks and Queues": {
    videos: [
      {
        id: "sq-1",
        title: "Data Structures: Stacks and Queues (CTCI Series)",
        channel: "HackerRank",
        summary: "Gayle Laakmann McDowell explains LIFO vs FIFO, push/pop/enqueue/dequeue, and classic interview use-cases in 5 minutes.",
        duration: "~5 min",
        youtubeUrl: "https://www.youtube.com/watch?v=wjI1WNcIntg",
      },
      {
        id: "sq-2",
        title: "Stack Data Structure — Illustrated",
        channel: "CS Dojo",
        summary: "Animated walkthrough of stack operations with real-world analogies (undo history, browser back button) and Big-O analysis.",
        duration: "~8 min",
        youtubeUrl: "https://www.youtube.com/watch?v=I5lq6sCuABE",
      },
      {
        id: "sq-3",
        title: "Stack Introduction",
        channel: "William Fiset (Google)",
        summary: "William Fiset covers the stack ADT, array and linked-list implementations, and when to choose a stack in algorithm design.",
        duration: "~10 min",
        youtubeUrl: "https://www.youtube.com/watch?v=L3ud3rXpIxA",
      },
      {
        id: "sq-4",
        title: "Array Implementation of Queue",
        channel: "mycodeschool",
        summary: "Harsha builds a queue step-by-step on top of a circular array, explaining front/rear pointers and capacity handling.",
        duration: "~12 min",
        youtubeUrl: "https://www.youtube.com/watch?v=okr-XE8yTO8",
      },
      {
        id: "sq-5",
        title: "Binary Tree: Level-Order Traversal (BFS via Queue)",
        channel: "mycodeschool",
        summary: "Shows how a queue naturally drives level-order (BFS) traversal — the best bridge between queue theory and graph algorithms.",
        duration: "~10 min",
        youtubeUrl: "https://www.youtube.com/watch?v=86g8jAQug04",
      },
      {
        id: "sq-6",
        title: "Data Structures for Beginners — Full Course",
        channel: "freeCodeCamp",
        summary: "Beginner-to-intermediate coverage of stacks and queues with implementation walkthroughs and complexity comparisons.",
        duration: "~3 hr",
        youtubeUrl: "https://www.youtube.com/watch?v=zg9ih6SVACc",
      },
      {
        id: "sq-7",
        title: "Data Structures Easy to Advanced — Full Course",
        channel: "freeCodeCamp (William Fiset, Google)",
        summary: "Deep-dive sections on stacks, queues, and deques — includes monotonic-stack patterns used in sliding-window maximum.",
        duration: "~8 hr",
        youtubeUrl: "https://www.youtube.com/watch?v=RBSGKlAvoiM",
      },
      {
        id: "sq-8",
        title: "Graph Search Algorithms — BFS & DFS in 100 Seconds",
        channel: "Fireship",
        summary: "Fast-paced visual demo of BFS (uses queue) and DFS (uses stack/recursion) — perfect for seeing the data structures in action.",
        duration: "~7 min",
        youtubeUrl: "https://www.youtube.com/watch?v=cWNEl4HE2OE",
      },
    ],
    simulation: {
      variant: "stackQueue",
      title: "Stack push / pop — balanced brackets trace",
      graphCaption: "Open brackets push; close brackets pop and compare — empty stack at end means balanced",
      steps: [
        "Push '(' → stack: ['(']",
        "Push '[' → stack: ['(', '[']",
        "Push '{' → stack: ['(', '[', '{']",
        "See '}' → pop '{' → match ✓",
        "See ']' → pop '[' → match ✓",
        "See ')' → pop '(' → match ✓ — stack empty → balanced",
      ],
      narrative: [
        "Stack = LIFO plate pile — add and remove only from the top.",
        "Queue = FIFO checkout line — add at rear, remove from front.",
        "Monotonic stack keeps elements in order — pops anything that breaks order on each push.",
      ],
    },
    notes: [
      "Stack: push (add top) and pop (remove top) — both O(1).",
      "Queue: enqueue (add rear) and dequeue (remove front) — O(1) with circular array or linked list.",
      "Balanced brackets: push opens, pop and compare on closes.",
      "Monotonic stack: maintain increasing/decreasing order — powers 'next greater element'.",
      "Deque (double-ended queue): O(1) at both ends — enables sliding-window maximum.",
      "BFS uses a queue; DFS uses a stack (explicit or recursion call-stack).",
    ],
    coding: {
      challenge: "isBalanced(s) — check bracket pairs using a stack",
      testsHint: 'isBalanced("({[]})") → true; isBalanced("([)]") → false; isBalanced("") → true.',
      starter: `function isBalanced(s) {
  const stack = [];
  const pairs = { ')': '(', ']': '[', '}': '{' };
  for (const ch of s) {
    if ('([{'.includes(ch)) {
      stack.push(ch);
    } else {
      // TODO: check top of stack matches expected open bracket
    }
  }
  return stack.length === 0;
}`,
    },
    reexplain: [
      "Stack = LIFO plate pile; Queue = FIFO checkout line — visualise before coding.",
      "For balanced brackets: push opens, pop and compare on closes.",
      "If the stack is non-empty at the end, there are unmatched opens.",
      "Deque is the general form — restrict one end to get a stack or queue.",
    ],
  },

  // ── Trees and Graphs ─────────────────────────────────────────────────────
  "Trees and Graphs": {
    videos: [
      {
        id: "tg-1",
        title: "Data Structures: Trees (CTCI Series)",
        channel: "HackerRank",
        summary: "Gayle Laakmann McDowell covers binary trees, BSTs, and tree properties in the iconic Cracking the Coding Interview style.",
        duration: "~5 min",
        youtubeUrl: "https://www.youtube.com/watch?v=oSWTXtMglKE",
      },
      {
        id: "tg-2",
        title: "Binary Tree Traversal: Pre-, In-, Post-order",
        channel: "mycodeschool",
        summary: "Harsha walks through all three DFS traversals with animations and code — explains why inorder on a BST gives sorted output.",
        duration: "~12 min",
        youtubeUrl: "https://www.youtube.com/watch?v=gm8DUJJhmY4",
      },
      {
        id: "tg-3",
        title: "Binary Tree: Level-Order Traversal (BFS)",
        channel: "mycodeschool",
        summary: "Implements BFS on a binary tree using a queue — essential pattern for shortest-path problems on unweighted graphs.",
        duration: "~10 min",
        youtubeUrl: "https://www.youtube.com/watch?v=86g8jAQug04",
      },
      {
        id: "tg-4",
        title: "Binary Tree Traversal — BFS & DFS Strategies",
        channel: "mycodeschool",
        summary: "High-level overview contrasting breadth-first and all depth-first strategies on the same tree — great mental model builder.",
        duration: "~9 min",
        youtubeUrl: "https://www.youtube.com/watch?v=9RHO6jUsmvA",
      },
      {
        id: "tg-5",
        title: "Graph Traversals — BFS & DFS",
        channel: "Abdul Bari",
        summary: "Abdul Bari's masterclass on BFS and DFS on general graphs — adjacency list representation, visited array, step-by-step trace.",
        duration: "~20 min",
        youtubeUrl: "https://www.youtube.com/watch?v=pcKY4hjDrxk",
      },
      {
        id: "tg-6",
        title: "Tree in Data Structure — Introduction",
        channel: "Jenny's Lectures CS IT",
        summary: "Jenny explains tree terminology (root, leaf, height, depth) and introduces BST insert/search with worked examples.",
        duration: "~15 min",
        youtubeUrl: "https://www.youtube.com/watch?v=YAdLFsTG70w",
      },
      {
        id: "tg-7",
        title: "Graph Search Algorithms — BFS & DFS in 100 Seconds",
        channel: "Fireship",
        summary: "Concise visual demo of BFS (queue) and DFS (stack) with JavaScript code — perfect final consolidation before coding practice.",
        duration: "~7 min",
        youtubeUrl: "https://www.youtube.com/watch?v=cWNEl4HE2OE",
      },
      {
        id: "tg-8",
        title: "Data Structures Easy to Advanced — Full Course",
        channel: "freeCodeCamp (William Fiset, Google)",
        summary: "William Fiset's full coverage of trees, BSTs, AVL trees, graph representation, BFS, DFS, and Dijkstra's algorithm.",
        duration: "~8 hr",
        youtubeUrl: "https://www.youtube.com/watch?v=RBSGKlAvoiM",
      },
    ],
    simulation: {
      variant: "bfsLayers",
      title: "BFS level-by-level expansion",
      graphCaption: "Nodes light up in discovery order — queue processes every level before going deeper",
      steps: [
        "Enqueue root, mark visited",
        "Dequeue root → enqueue unvisited neighbours (level 1)",
        "Dequeue level-1 nodes → enqueue their children (level 2)",
        "Continue until queue is empty",
      ],
      narrative: [
        "BFS guarantees shortest path in unweighted graphs — all depth-d nodes before depth-(d+1).",
        "DFS dives deep first, backtracks when stuck — uses call-stack or explicit stack.",
        "Visited set prevents revisiting nodes in cyclic graphs.",
      ],
    },
    notes: [
      "Binary tree: each node ≤ 2 children. BST: left < root < right.",
      "Inorder traversal of a BST yields sorted ascending output.",
      "BFS uses a queue — O(V + E) time, O(V) space for the frontier.",
      "DFS uses recursion (or stack) — naturally finds connected components and detects cycles.",
      "For disconnected graphs run BFS/DFS from every unvisited node.",
      "Tree height = longest root-to-leaf path; balanced trees keep height O(log n).",
    ],
    coding: {
      challenge: "inorderTraversal(root) — return sorted values from a BST",
      testsHint: "Tree [4,2,6,1,3,5,7] inorder → [1,2,3,4,5,6,7].",
      starter: `// Node: { val, left, right }
function inorderTraversal(root) {
  const result = [];
  function dfs(node) {
    if (!node) return;
    // TODO: visit left, push node.val, visit right
  }
  dfs(root);
  return result;
}`,
    },
    reexplain: [
      "Inorder = Left → Root → Right — this ordering is what makes BST traversal sorted.",
      "BFS: use a queue, process neighbours level by level.",
      "DFS: use recursion, trust it handles each subtree correctly.",
      "Cycle detection in directed graphs: track 'in-stack' nodes, not just 'visited'.",
    ],
  },
};

export function getConceptBlock(concept: string): ConceptBlock | null {
  return CONCEPT_BLOCKS[concept] ?? null;
}
