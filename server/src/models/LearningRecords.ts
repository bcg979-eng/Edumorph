import mongoose, { Schema } from "mongoose";

export const ProgressRecord = mongoose.model(
  "ProgressRecord",
  new Schema(
    {
      userId: { type: Schema.Types.ObjectId, ref: "User", index: true },
      courseId: { type: Schema.Types.ObjectId, ref: "Course" },
      concept: String,
      mastery: Number,
      timeSpentMinutes: Number,
      focusScore: Number,
      lastActivityAt: Date
    },
    { timestamps: true }
  )
);

export const QuizAttempt = mongoose.model(
  "QuizAttempt",
  new Schema(
    {
      userId: { type: Schema.Types.ObjectId, ref: "User", index: true },
      quizId: String,
      accuracy: Number,
      averageSpeedSeconds: Number,
      confidence: Number,
      weakConcepts: [String],
      recommendedCategory: String
    },
    { timestamps: true }
  )
);

export const CodingSubmission = mongoose.model(
  "CodingSubmission",
  new Schema(
    {
      userId: { type: Schema.Types.ObjectId, ref: "User", index: true },
      problemSlug: String,
      language: String,
      code: String,
      testsPassed: Number,
      totalTests: Number,
      complexity: String,
      aiHints: [String],
      optimizationSuggestions: [String]
    },
    { timestamps: true }
  )
);

export const RevisionSchedule = mongoose.model(
  "RevisionSchedule",
  new Schema(
    {
      userId: { type: Schema.Types.ObjectId, ref: "User", index: true },
      concept: String,
      retentionScore: Number,
      dueAt: Date,
      priority: { type: String, enum: ["Low", "Medium", "High"] },
      completedAt: Date
    },
    { timestamps: true }
  )
);

export const SustainabilityMetric = mongoose.model(
  "SustainabilityMetric",
  new Schema(
    {
      userId: { type: Schema.Types.ObjectId, ref: "User", index: true },
      paperPagesSaved: Number,
      accessibleLessonsCompleted: Number,
      learningEfficiencyGain: Number,
      inclusiveEducationIndex: Number
    },
    { timestamps: true }
  )
);

export const AiInsight = mongoose.model(
  "AiInsight",
  new Schema(
    {
      userId: { type: Schema.Types.ObjectId, ref: "User", index: true },
      agent: String,
      insight: String,
      confidence: Number,
      action: String
    },
    { timestamps: true }
  )
);
