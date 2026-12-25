import pg from "pg";
import "dotenv/config";
import { drizzle } from "drizzle-orm/node-postgres";

const { Pool } = pg;

const pool = new Pool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD || undefined,
});

pool.on("error", (error) => {
    console.error("Unexpected database error:", error);
});

const db = drizzle({ client: pool });

export default db;