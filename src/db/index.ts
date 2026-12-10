import { config } from "dotenv";
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

config({ path: [".env.local", ".env"], quiet: true });

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error("DATABASE_URL is not set in .env.local or .env.");
}

export const pool = new Pool({ connectionString: databaseUrl });

pool.on("error", (error) => {
  console.error("Postgres pool error:", error.message);
});

export const db = drizzle(pool);
