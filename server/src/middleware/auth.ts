import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { config } from "../config.js";

export interface AuthenticatedRequest extends Request {
  user?: { id: string; role: "student" | "admin" };
}

export function optionalAuth(req: AuthenticatedRequest, _res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  if (!header?.startsWith("Bearer ")) return next();

  try {
    req.user = jwt.verify(header.slice(7), config.jwtSecret) as { id: string; role: "student" | "admin" };
  } catch {
    req.user = undefined;
  }
  next();
}
