/**
 * Runs a local MongoDB for development, with data kept in ./.data/db.
 * Usage: npm run db:local   (leave it running, then `npm run dev` in another terminal)
 * Set MONGODB_URI=mongodb://127.0.0.1:27018/portfolio in .env.local.
 */
import { mkdirSync } from "node:fs";
import { MongoMemoryServer } from "mongodb-memory-server";

const dbPath = ".data/db";
mkdirSync(dbPath, { recursive: true });

const server = await MongoMemoryServer.create({
  instance: { port: 27018, dbPath, storageEngine: "wiredTiger", launchTimeout: 90_000 },
});

console.log(`Local MongoDB running at ${server.getUri()}portfolio`);
console.log("Press Ctrl+C to stop.");

const stop = async () => {
  await server.stop({ doCleanup: false });
  process.exit(0);
};
process.on("SIGINT", stop);
process.on("SIGTERM", stop);
