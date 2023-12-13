import { relations } from "drizzle-orm";
import {
  pgTable,
  text,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import { z } from "zod";
import { gifts } from "@/db/models/gifts";

export const users = pgTable("users", {
  uuid: varchar("uuid", { length: 256 }).primaryKey(),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  createdAt: timestamp("createdAt").notNull().defaultNow(),
  updatedAt: timestamp("updatedAt").notNull().defaultNow(),
});

export const usersRelations = relations(users, ({ many }) => ({
  gifts: many(gifts),
}));

export const selectUserSchema = createSelectSchema(users);

export const insertUserSchema = createInsertSchema(users, {
  uuid: z.string().uuid().optional(),
  email: z.string().email(),
  password: z.string(),
});
