import {
  Brain,
  ChartNoAxesCombined,
  Code2,
  Flame,
  GraduationCap,
  Leaf,
  Network,
  Repeat2,
  Sparkles,
  Target,
  Trophy,
  Users
} from "lucide-react";

export type Category = "Beginner" | "Intermediate" | "Advanced";

export const studentProfile = {
  name: "Aarav Mehta",
  category: "Intermediate" as Category,
  progress: 68,
  weakTopics: ["Recursion base cases", "Two pointers", "Heap invariants"],
  sustainabilityScore: 86,
  revisionStreak: 12,
  codingPerformance: 74,
  aiInsights: [
    "Accuracy improves 18% when practice starts with a visual trace.",
    "Best focus window is 7:30 PM to 8:20 PM.",
    "Revise recursion in the next 22 hours to protect retention."
  ],
  learningDna: {
    style: "Visual + practice-first",
    strengths: ["Pattern spotting", "Iterative debugging", "Quiz recall"],
    weaknesses: ["Recursive reasoning", "Time-boxed coding"]
  }
};

export const stats = [
  { label: "Adaptive paths generated", value: "42k+" },
  { label: "Average mastery lift", value: "31%" },
  { label: "Paper pages saved", value: "1.8M" },
  { label: "AI mentors active", value: "7" }
];

export const features = [
  { icon: Brain, title: "Learning DNA Profile", body: "Maps strengths, weak concepts, speed, confidence, and preferred explanations." },
  { icon: Network, title: "Multi-Agent Tutor Mesh", body: "Specialized agents coordinate tutoring, code review, revision, motivation, and SDG impact." },
  { icon: Repeat2, title: "Forgetting Curve Engine", body: "Predicts decay windows and schedules revision before knowledge fades." },
  { icon: Code2, title: "AI Coding Playground", body: "Monaco editor, test cases, complexity feedback, debugging hints, and optimization advice." }
];

export const agents = [
  { name: "Beginner Tutor", icon: GraduationCap, signal: 94, tone: "Simple, visual, analogy-led" },
  { name: "Coding Mentor", icon: Code2, signal: 88, tone: "Debugging, complexity, clean code" },
  { name: "Quiz Analyzer", icon: Target, signal: 91, tone: "Weak concept detection" },
  { name: "Revision Planner", icon: Repeat2, signal: 84, tone: "Spaced repetition scheduling" },
  { name: "Motivation Agent", icon: Flame, signal: 79, tone: "Consistency and momentum" },
  { name: "Behavior Agent", icon: ChartNoAxesCombined, signal: 87, tone: "Focus and learning patterns" },
  { name: "SDG Impact Agent", icon: Leaf, signal: 92, tone: "Quality education metrics" }
];

export const dsaModules = [
  {
    title: "Arrays and Pointers",
    mastery: 82,
    stage: "Weak concept re-explanation",
    beginnerFlow: ["Video Lessons", "Interactive Simulations", "Simple Notes", "Mini Quiz", "Coding Playground", "Final Quiz", "Weak Concept Detection", "Revision Recommendation"],
    intermediateFlow: ["Smart Notes", "Practice Problems", "Coding Playground", "Quiz", "Weak Concept Re-explanation"],
    advancedFlow: ["Direct Coding Challenges", "Timed Quizzes", "Competitive Problems", "Optimization Challenges", "AI Feedback"]
  },
  { title: "Recursion", mastery: 46, stage: "AI Concept Recovery", beginnerFlow: [], intermediateFlow: [], advancedFlow: [] },
  { title: "Stacks and Queues", mastery: 71, stage: "Practice Problems", beginnerFlow: [], intermediateFlow: [], advancedFlow: [] },
  { title: "Trees and Graphs", mastery: 39, stage: "Visual rebuild", beginnerFlow: [], intermediateFlow: [], advancedFlow: [] }
];

export const quizQuestions = [
  {
    prompt: "What does a base case do in recursion?",
    options: ["Stops recursive calls", "Sorts the input", "Allocates a queue", "Compiles code faster"],
    answer: 0
  },
  {
    prompt: "Which structure is best for LIFO behavior?",
    options: ["Queue", "Stack", "Graph", "Hash map"],
    answer: 1
  },
  {
    prompt: "Two-pointer techniques are often useful for:",
    options: ["Sorted arrays", "Binary heaps only", "Network sockets", "CSS layouts"],
    answer: 0
  },
  {
    prompt: "Typical time complexity of a single loop over n elements:",
    options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
    answer: 2
  },
  {
    prompt: "Binary search on an array requires which precondition?",
    options: ["Sorted order", "Maximum element known", "All values unique", "Even length"],
    answer: 0
  },
  {
    prompt: "Average-case lookup in a hash map is often considered:",
    options: ["O(n)", "O(log n)", "O(1)", "O(n log n)"],
    answer: 2
  },
  {
    prompt: "DFS on a graph commonly uses which auxiliary structure?",
    options: ["Queue", "Stack (or recursion)", "Min-heap only", "Trie"],
    answer: 1
  },
  {
    prompt: "For a sparse graph, which representation usually saves space vs a dense matrix?",
    options: ["Adjacency matrix", "Adjacency list", "Incidence matrix only", "Complete graph"],
    answer: 1
  },
  {
    prompt: "Dynamic programming is especially suited when subproblems are:",
    options: ["Independent with no overlap", "Overlapping and optimal substructure", "Always sorted", "Always constant size"],
    answer: 1
  },
  {
    prompt: "Retrieving the minimum from a min-heap is:",
    options: ["O(n)", "O(log n)", "O(1) at the root", "O(n²)"],
    answer: 2
  }
];

export const analyticsSeries = [
  { day: "Mon", focus: 72, quiz: 68, coding: 61, retention: 55 },
  { day: "Tue", focus: 78, quiz: 74, coding: 66, retention: 61 },
  { day: "Wed", focus: 63, quiz: 69, coding: 71, retention: 64 },
  { day: "Thu", focus: 84, quiz: 80, coding: 77, retention: 72 },
  { day: "Fri", focus: 88, quiz: 83, coding: 79, retention: 76 },
  { day: "Sat", focus: 75, quiz: 86, coding: 82, retention: 81 }
];

export const revisionSchedule = [
  { concept: "Recursion base cases", retention: 42, due: "Today", priority: "High" },
  { concept: "Two pointer windows", retention: 58, due: "Tomorrow", priority: "Medium" },
  { concept: "Heap invariants", retention: 63, due: "2 days", priority: "Medium" },
  { concept: "Graph BFS levels", retention: 74, due: "4 days", priority: "Low" }
];

export const sdgMetrics = [
  { label: "Paper saved", value: "1,240 pages", icon: Leaf },
  { label: "Accessible lessons", value: "96%", icon: Users },
  { label: "Efficiency gain", value: "28%", icon: Sparkles },
  { label: "Inclusive progress", value: "A-", icon: Trophy }
];
