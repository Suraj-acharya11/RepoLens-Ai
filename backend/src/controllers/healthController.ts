import { Request, Response } from "express";
import mongoose from "mongoose";
import { isRedisAvailable } from "../config/redis";

export function getHealth(_req: Request, res: Response): void {
  const mongoStatus =
    mongoose.connection.readyState === 1 ? "connected" : "disconnected";

  const redisStatus = isRedisAvailable() ? "connected" : "unavailable";

  res.json({
    success: true,
    message: "RepoLens AI API is running",
    data: {
      status: "ok",
      timestamp: new Date().toISOString(),
      services: {
        mongodb: mongoStatus,
        redis: redisStatus,
      },
    },
  });
}
