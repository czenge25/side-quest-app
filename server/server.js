import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import db from "./config/db.js";
import { users } from "./database/schema/index.js";
import { count } from "drizzle-orm";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors({
    origin: process.env.CLIENT_URL
}));

app.use(express.json());

app.get("/api/health", (req, res) => {
    res.json({
        message: "Server running"
    });
});

app.get("/api/db-test", async (req, res) => {
    try {
        const result = await db.select({ total: count() }).from(users);

        res.json({
            message: "Database connected successfully",
            userCount: result[0].total,
        });
    } catch (error) {
        console.error("Database error:", error);

        res.status(500).json({
            message: "Database connection failed",
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});