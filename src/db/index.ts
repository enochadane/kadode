import { neon, neonConfig } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";

// neonConfig.fetchConnectionCache = true;

const sql = neon(process.env.DB_URL!);
const db = drizzle(sql);

export const dbConnection = {
  db,
};
