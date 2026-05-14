import mongoose, { Schema } from "mongoose";

const LessonSchema = new Schema(
  {
    title: String,
    type: { type: String, enum: ["video", "simulation", "notes", "quiz", "coding", "challenge"] },
    difficulty: { type: String, enum: ["Beginner", "Intermediate", "Advanced"] },
    estimatedMinutes: Number
  },
  { _id: false }
);

const CourseSchema = new Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    domain: { type: String, default: "DSA" },
    modules: [
      {
        title: String,
        masteryPrerequisites: [String],
        lessons: [LessonSchema]
      }
    ]
  },
  { timestamps: true }
);

export const Course = mongoose.model("Course", CourseSchema);
