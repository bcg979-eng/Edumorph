import mongoose, { Schema } from "mongoose";

const LearningDnaSchema = new Schema(
  {
    style: String,
    strengths: [String],
    weaknesses: [String]
  },
  { _id: false }
);

const UserSchema = new Schema(
  {
    authProviderId: { type: String, index: true },
    email: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    role: { type: String, enum: ["student", "admin"], default: "student" },
    learningCategory: { type: String, enum: ["Beginner", "Intermediate", "Advanced"], default: "Beginner" },
    progress: { type: Number, default: 0 },
    weakTopics: [String],
    sustainabilityScore: { type: Number, default: 0 },
    revisionStreak: { type: Number, default: 0 },
    codingPerformance: { type: Number, default: 0 },
    aiLearningInsights: [String],
    learningDna: LearningDnaSchema
  },
  { timestamps: true }
);

export const User = mongoose.model("User", UserSchema);
