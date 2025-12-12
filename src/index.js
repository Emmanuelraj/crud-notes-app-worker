const { initRedis } = require("./redis-client");
const dotenv = require("dotenv");

dotenv.config();

async function startWorker() {
  try {
    // Initialize Redis client
    const client = await initRedis();

    console.log("👷 Worker started. Waiting for jobs...");

    while (true) {
      // BLPOP returns an object: { key: "...", element: "..." }
      const result = await client.blPop(process.env.REDIS_QUEUE, 0);

      if (result && result.element) {
        const job = JSON.parse(result.element);

        console.log("📩 Received Job :", job);

        // Simulate processing
        await new Promise(resolve => setTimeout(resolve, 1000));

        console.log(`✅ Processed job → ${job.action} Note ID: ${job.noteId}`);
      }
    }

  } catch (err) {
    console.error("Error starting worker:", err);
  }
}

startWorker();
