type DiagnosticInput = {
  accuracy: number;
  averageSpeedSeconds: number;
  confidence: number;
  repeatedMistakes: string[];
};

export function categorizeStudent(input: DiagnosticInput) {
  const speedScore = input.averageSpeedSeconds < 45 ? 1 : input.averageSpeedSeconds < 80 ? 0.7 : 0.45;
  const confidenceScore = input.confidence / 100;
  const readiness = input.accuracy * 0.58 + speedScore * 0.22 + confidenceScore * 0.2;

  const category = readiness > 0.78 ? "Advanced" : readiness > 0.52 ? "Intermediate" : "Beginner";
  const weakConcepts = [...new Set(input.repeatedMistakes)];

  return {
    category,
    readiness: Math.round(readiness * 100),
    weakConcepts,
    recommendation:
      category === "Beginner"
        ? "Start with visual explanations and analogy-led notes."
        : category === "Intermediate"
          ? "Use smart notes, targeted practice, and weak concept re-explanation."
          : "Move directly into timed challenges and optimization feedback."
  };
}

export function predictRetention(lastMastery: number, daysSinceReview: number) {
  const decay = Math.exp(-daysSinceReview / 3.2);
  return Math.max(0, Math.round(lastMastery * decay));
}
