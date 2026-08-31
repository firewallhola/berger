import { createClient } from "redis";

let globalWithRedis = globalThis;

export async function getRedis() {
  if (!process.env.REDIS_URL) {
    throw new Error("REDIS_URL is not defined in environment variables");
  }

  if (!globalWithRedis.redisClient) {
    const client = createClient({
      url: process.env.REDIS_URL,
    });

    client.on("error", (err) => {
      console.error("Redis Client Error:", err);
    });

    await client.connect();

    globalWithRedis.redisClient = client;
  }

  return globalWithRedis.redisClient;
}