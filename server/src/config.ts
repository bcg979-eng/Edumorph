import dotenv from "dotenv";

dotenv.config();

export const config = {
  port: Number(process.env.PORT ?? 8080),
  mongoUri: process.env.MONGODB_URI ?? "mongodb://localhost:27017/edumorph-ai",
  jwtSecret: process.env.JWT_SECRET ?? "dev-secret",
  openAiKey: process.env.OPENAI_API_KEY,
  geminiKey: process.env.GEMINI_API_KEY
};
