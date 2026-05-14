import cors from "cors";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import { config } from "./config.js";
import { connectDatabase } from "./db.js";
import { optionalAuth } from "./middleware/auth.js";
import { apiRouter } from "./routes/index.js";

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json({ limit: "1mb" }));
app.use(morgan("dev"));
app.use(optionalAuth);
app.use("/api", apiRouter);

app.use((error: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  const message = error instanceof Error ? error.message : "Unexpected server error";
  res.status(400).json({ error: message });
});

await connectDatabase();

app.listen(config.port, () => {
  console.log(`EduMorph AI API listening on http://localhost:${config.port}/api`);
});
