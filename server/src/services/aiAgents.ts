export type AgentName =
  | "Beginner Tutor Agent"
  | "Coding Mentor Agent"
  | "Quiz Analyzer Agent"
  | "Revision Planner Agent"
  | "Motivation Agent"
  | "Learning Behavior Agent"
  | "SDG Impact Agent";

export async function runAgent(agent: AgentName, prompt: string) {
  // OpenAI/Gemini calls can be wired here. Demo fallback keeps local flows deterministic.
  const responses: Record<AgentName, string> = {
    "Beginner Tutor Agent": "Let us slow this down and draw the idea with a tiny example before solving the full problem.",
    "Coding Mentor Agent": "Your invariant is strong. Add edge-case tests and explain why the map lookup happens before insertion.",
    "Quiz Analyzer Agent": "The repeated mistake is confusing the stopping condition with the recursive transition.",
    "Revision Planner Agent": "Schedule a short recall drill today, then a mixed quiz in two days.",
    "Motivation Agent": "You kept the streak alive. Keep the next task small and finishable.",
    "Learning Behavior Agent": "Focus dips after long reading blocks. Switch to a simulation after 12 minutes.",
    "SDG Impact Agent": "Digital revision and accessible lesson completion increased the SDG 4 contribution score."
  };

  return {
    agent,
    prompt,
    insight: responses[agent],
    confidence: 0.91,
    generatedAt: new Date().toISOString()
  };
}
