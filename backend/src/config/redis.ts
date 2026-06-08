import Redis from "ioredis";
import { env } from "./env";

let redis: Redis | null = null;

let redisAvailable = false;

export function isRedisAvailable(): boolean {
  return redisAvailable;
}

export function getRedisClient(): Redis | null {
  if (!redisAvailable) {
    return null;
  }
  return redis;
}

export async function connectRedis(): Promise<void> {
  const client = new Redis(env.REDIS_URL, {
    maxRetriesPerRequest: 1,
    lazyConnect: true,
    retryStrategy: () => null,
    enableOfflineQueue: false,
  });

  client.on("error", () => {
    // Handled in connectRedis catch — prevents noisy unhandled error events.
  });

  try {
    await client.connect();
    redis = client;
    redisAvailable = true;
    console.log("Redis connected successfully");
  } catch (error) {
    await client.quit().catch(() => undefined);
    console.warn(
      "Redis unavailable — caching and rate limiting will be disabled.",
      error instanceof Error ? error.message : error
    );
  }
}
