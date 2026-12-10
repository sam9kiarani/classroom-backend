import express from "express";
import { sql } from "drizzle-orm";
import { db } from "./db/index.js";

const app = express();
const PORT = 8000;

app.use(express.json());

app.get("/health/database", async (_request, response) => {
  await db.execute(sql`SELECT 1`);
  response.json({ database: "connected" });
});

app.get("/", (req, res) => {
  res.send("Classroom API is running.");
});

app.listen(PORT, () => {
  console.log(`Server listening at http://localhost:${PORT}`);
});