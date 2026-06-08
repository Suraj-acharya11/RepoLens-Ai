import app from "./app";
import { connectDatabase } from "./config/database";
import { env } from "./config/env";
import { connectRedis } from "./config/redis";

async function startServer(): Promise<void> {
  await connectDatabase();
  await connectRedis();

  app.listen(env.PORT, () => {
    console.log(`Server running on http://localhost:${env.PORT}`);
    console.log(`Environment: ${env.NODE_ENV}`);
  });
}

startServer().catch((error) => {
  console.error("Failed to start server:", error);
  process.exit(1);
});
