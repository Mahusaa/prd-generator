import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";

// Ensure dotenv is loaded
if (typeof window === "undefined" && !process.env.DATABASE_URL) {
  try {
    require("dotenv").config();
  } catch (_e) {
    // dotenv might not be available in all contexts
  }
}

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL environment variable is not set");
}

const sql = neon(process.env.DATABASE_URL);
export const db = drizzle(sql, { schema });
