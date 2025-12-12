import client from "./redis-client.js";
import dotenv from "dotenv";

dotenv.config();

async function worker() {
  console.log("👷 Worker started. Waiting for jobs...");

  while (true) {
    // BLPOP returns an object: { key: "...", element: "..." }
    const result = await client.blPop(process.env.REDIS_QUEUE, 0);

    if (result && result.element) {
      const job = JSON.parse(result.element);

      console.log("📩 Received Job:", job);

      // Simulate processing
      await new Promise(resolve => setTimeout(resolve, 1000));

      console.log(`✅ Processed job → ${job.action} Note ID: ${job.noteId}`);
    }
  }
}

worker();
