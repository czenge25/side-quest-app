import "dotenv/config";
import { defineConfig } from "drizzle-kit";

export default defineConfig ({
    dialect: "postgresql",
    schema: "./database/schema/index.js",
    out: "./database/migrations",

    dbCredentials: {
        host: process.env.DB_HOST,
        port: Number(process.env.DB_PORT),
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD || undefined,
        database: process.env.DB_NAME,
        ssl: false,
    },
});