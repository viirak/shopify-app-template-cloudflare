/*
 * To use Drizzle Kit CLI
 * The following configurations are required
 */
import dotenv from "dotenv"
import { defineConfig } from "drizzle-kit"

dotenv.config({ path: [".env", ".dev.vars"] })

const url = process.env.DATABASE_URL
if (!url) throw new Error("DATABASE_URL not found.")

export default defineConfig({
  schema: "./src/schema/**/*.ts",
  out: "./src/migrations",
  dialect: "postgresql",
  dbCredentials: { url }
})
