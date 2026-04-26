import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { instansi } from "./schema/instansi";
import { rplNeeds } from "./schema/rpl_needs";
import { pic } from "./schema/pic";
import { kementerianKordinat } from "./schema/kementerian_kordinat";

const schema = { instansi, rplNeeds, pic, kementerianKordinat };

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

pool.on("connect", (client) => {
  void client.query("SET search_path TO rpl").catch((error) => {
    console.error("Failed to set PostgreSQL search_path to rpl:", error);
  });
});

pool.on("error", (error) => {
  console.error("Unexpected PostgreSQL pool error:", error);
});

export const db = drizzle({ client: pool, schema });
