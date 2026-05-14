import mongoose from "mongoose";
import { config } from "./config.js";

export async function connectDatabase() {
  if (!config.mongoUri) {
    console.warn("MONGODB_URI missing; API will run with demo responses only.");
    return;
  }

  try {
    await mongoose.connect(config.mongoUri, { serverSelectionTimeoutMS: 1500 });
    console.log("MongoDB connected");
  } catch (error) {
    console.warn("MongoDB unavailable; continuing in demo mode.", error instanceof Error ? error.message : error);
  }
}
