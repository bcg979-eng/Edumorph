import { Router } from "express";
import { z } from "zod";
import { demoCourse, demoProfile } from "../data/demo.js";
import { categorizeStudent, predictRetention } from "../services/adaptiveEngine.js";
import { runAgent, type AgentName } from "../services/aiAgents.js";
import { courseStreamRouter } from "./courseStream.js";

export const apiRouter = Router();

apiRouter.use("/course", courseStreamRouter);

apiRouter.get("/health", (_req, res) => {
  res.json({ ok: true, service: "EduMorph AI API", timestamp: new Date().toISOString() });
});

apiRouter.get("/profile", (_req, res) => {
  res.json(demoProfile);
});

apiRouter.get("/courses/dsa", (_req, res) => {
  res.json(demoCourse);
});

apiRouter.post("/diagnostic", (req, res) => {
  const input = z
    .object({
      accuracy: z.number().min(0).max(1),
      averageSpeedSeconds: z.number().positive(),
      confidence: z.number().min(0).max(100),
      repeatedMistakes: z.array(z.string()).default([])
    })
    .parse(req.body);

  res.json(categorizeStudent(input));
});

apiRouter.post("/agents/:agent", async (req, res) => {
  const agent = req.params.agent as AgentName;
  const result = await runAgent(agent, String(req.body.prompt ?? ""));
  res.json(result);
});

apiRouter.post("/revision/predict", (req, res) => {
  const input = z.object({ mastery: z.number().min(0).max(100), daysSinceReview: z.number().min(0) }).parse(req.body);
  const retention = predictRetention(input.mastery, input.daysSinceReview);
  res.json({
    retention,
    priority: retention < 45 ? "High" : retention < 70 ? "Medium" : "Low",
    recommendation: retention < 45 ? "Review today with short active recall." : "Keep in spaced queue."
  });
});
