import { db } from "../../db";
import { instansi } from "../../db/schema/instansi";

export default defineEventHandler(async (event) => {
  try {
    if (event.req.method === "GET") {
      const data = await db.select().from(instansi);

      return {
        data,
      };
    }

    if (event.req.method === "POST") {
      const body = await readBody(event);
      const inserted = await db.insert(instansi).values(body).returning();
      return { data: inserted };
    }

    return {
      error: "Method not allowed",
    };
  } catch (error: any) {
    console.error("Database error:", error);
    return {
      error: "Database query failed",
      message: error?.message || String(error),
      detail: error?.detail || null,
      code: error?.code || null,
    };
  }
});
