import { pgTable, text, timestamp, varchar } from "drizzle-orm/pg-core";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import { relations } from "drizzle-orm";
import { z } from "zod";
import { users } from "@/db/models/users";

export const gifts = pgTable("gifts", {
  uuid: varchar("uuid", { length: 256 }).primaryKey(),
  giverUserUUID: varchar("giverUserUUID", { length: 256 }).references(
    () => users.uuid
  ),
  receiverName: text("receiverName").notNull(),
  receiverEmail: text("receiverEmail").notNull(),
  occasion: text("occasion").notNull(),
  amount: text("amount").notNull(),
  message: text("message").notNull(),
  createdAt: timestamp("createdAt").notNull().defaultNow(),
  updatedAt: timestamp("updatedAt").notNull().defaultNow(),
});

export const postsRelations = relations(gifts, ({ one }) => ({
  author: one(users, {
    fields: [gifts.giverUserUUID],
    references: [users.uuid],
  }),
}));

export const insertGiftSchema = createInsertSchema(gifts, {
  uuid: z.string().uuid().optional(),
  giverUserUUID: z.string().uuid(),
  receiverName: z.string().min(1),
  receiverEmail: z.string().email(),
  occasion: z.string().min(1),
  amount: z.string(),
  message: z.string().min(1),
});

export const selectGiftSchema = createSelectSchema(gifts);
