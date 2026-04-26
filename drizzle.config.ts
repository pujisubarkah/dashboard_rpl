import { defineConfig } from "drizzle-kit";

export default defineConfig({
  schema: "./app/server/db/schema/instansi.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL,
  },
});

