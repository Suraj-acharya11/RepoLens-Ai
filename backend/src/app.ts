import cors from "cors";
import express from "express";
import { env } from "./config/env";
import healthRoutes from "./routes/healthRoutes";

const app = express();

app.use(
  cors({
    origin: env.CLIENT_URL,
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (_req, res) => {
  res.json({
    success: true,
    message: "Welcome to RepoLens AI API",
  });
});

app.use("/api/health", healthRoutes);

export default app;
