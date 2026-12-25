import {
    pgTable,
    serial,
    varchar,
    text,
    integer,
    timestamp,
} from "drizzle-orm/pg-core";

export const users = pgTable("users", {
    id: serial("id").primaryKey(),

    username: varchar("username", { length: 30 }).notNull().unique(),

    email: varchar("email", { length: 255 }).notNull().unique(),

    passwordHash: text("password_hash").notNull(),

    displayName: varchar("display_name", { length: 100 }).notNull(),

    bio: text("bio"),

    avatarPath: text("avatar_path"),

    major: varchar("major", { length: 100 }),

    graduationYear: integer("graduation_year"),

    createdAt: timestamp("created_at", { withTimezone: true, }).defaultNow().notNull(),
});